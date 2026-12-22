import re
import os
import hmac
import logging
from pathlib import Path
from typing import Literal

import torch
import yake

from dotenv import load_dotenv
from fastapi import FastAPI, Header, HTTPException, Depends
from pydantic import BaseModel, Field
from transformers import AutoTokenizer, AutoModelForSeq2SeqLM


# --------------------------------------------------
# CONFIGURATION
# --------------------------------------------------

BASE_DIR = Path(__file__).resolve().parent.parent

load_dotenv(BASE_DIR / ".env")

HF_HOME = os.getenv(
    "HF_HOME",
    r"D:\AI-Model-Cache\huggingface"
)

MODEL_CACHE_DIR = Path(HF_HOME) / "hub"

os.environ["HF_HOME"] = HF_HOME
os.environ["HF_HUB_CACHE"] = str(MODEL_CACHE_DIR)

MODEL_NAME = os.getenv(
    "MODEL_NAME",
    "sshleifer/distilbart-cnn-12-6"
)

AI_SERVICE_KEY = os.getenv("AI_SERVICE_KEY", "")

MAX_INPUT_CHARACTERS = int(
    os.getenv("MAX_INPUT_CHARACTERS", "100000")
)

logging.basicConfig(level=logging.INFO)
logger = logging.getLogger("note-ai-service")


# --------------------------------------------------
# APPLICATION
# --------------------------------------------------

app = FastAPI(
    title="Note AI - AI Service",
    description="AI-powered learning assistance service.",
    version="1.0.0",
)


# --------------------------------------------------
# MODEL STATE
# --------------------------------------------------

tokenizer = None
model = None
model_device = "not_loaded"


def load_model():
    global tokenizer, model, model_device

    if model is not None:
        return

    logger.info("Loading summarization model: %s", MODEL_NAME)
    logger.info("Hugging Face cache: %s", MODEL_CACHE_DIR)

    MODEL_CACHE_DIR.mkdir(parents=True, exist_ok=True)

    try:
        tokenizer = AutoTokenizer.from_pretrained(
            MODEL_NAME,
            cache_dir=str(MODEL_CACHE_DIR)
        )

        model = AutoModelForSeq2SeqLM.from_pretrained(
            MODEL_NAME,
            cache_dir=str(MODEL_CACHE_DIR),
            use_safetensors=False
        )

        if torch.cuda.is_available():
            try:
                model = model.to("cuda").half()
                model_device = "cuda"

                logger.info(
                    "Model loaded on GPU: %s",
                    torch.cuda.get_device_name(0)
                )

            except torch.cuda.OutOfMemoryError:
                logger.warning(
                    "GPU memory insufficient. Falling back to CPU."
                )

                del model
                torch.cuda.empty_cache()

                model = AutoModelForSeq2SeqLM.from_pretrained(
                    MODEL_NAME,
                    cache_dir=str(MODEL_CACHE_DIR),
                    use_safetensors=False
                )

                model_device = "cpu"

        else:
            model_device = "cpu"

        model.eval()

        logger.info("Summarization model loaded successfully.")

    except Exception:
        tokenizer = None
        model = None
        model_device = "not_loaded"
        raise


# --------------------------------------------------
# AUTHENTICATION
# --------------------------------------------------

def verify_service_key(
    x_ai_service_key: str = Header(
        default="",
        alias="X-AI-Service-Key"
    )
):
    if not AI_SERVICE_KEY:
        raise HTTPException(
            status_code=503,
            detail="AI service authentication is not configured."
        )

    if not hmac.compare_digest(
        x_ai_service_key,
        AI_SERVICE_KEY
    ):
        raise HTTPException(
            status_code=401,
            detail="Invalid AI service credentials."
        )


# --------------------------------------------------
# REQUEST VALIDATION
# --------------------------------------------------

class SummaryRequest(BaseModel):
    text: str = Field(
        min_length=100,
        max_length=100000
    )

    summary_length: Literal[
        "short",
        "medium",
        "long"
    ] = "medium"


class KeywordRequest(BaseModel):
    text: str = Field(
        min_length=100,
        max_length=100000
    )

class QARequest(BaseModel):
    text: str = Field(
        min_length=100,
        max_length=100000
    )

    question: str = Field(
        min_length=5,
        max_length=1000
    )

    top_k: int = Field(
        default=3,
        ge=1,
        le=5
    )

# --------------------------------------------------
# DOCUMENT SUMMARIZATION
# --------------------------------------------------

SUMMARY_LENGTHS = {
    "short": 80,
    "medium": 130,
    "long": 180,
}


def generate_chunk_summary(
    text: str,
    max_new_tokens: int
) -> str:

    global model, model_device

    inputs = tokenizer(
        text,
        return_tensors="pt",
        truncation=True,
        max_length=900
    )

    inputs = {
        key: value.to(model_device)
        for key, value in inputs.items()
    }

    try:
        with torch.inference_mode():
            output = model.generate(
                **inputs,
                max_new_tokens=max_new_tokens,
                num_beams=1,
                do_sample=False,
                no_repeat_ngram_size=3
            )

    except torch.cuda.OutOfMemoryError:
        if model_device != "cuda":
            raise

        logger.warning(
            "GPU ran out of memory during generation. "
            "Switching model to CPU."
        )

        model = model.to("cpu").float()
        model_device = "cpu"

        torch.cuda.empty_cache()

        inputs = {
            key: value.cpu()
            for key, value in inputs.items()
        }

        with torch.inference_mode():
            output = model.generate(
                **inputs,
                max_new_tokens=max_new_tokens,
                num_beams=1,
                do_sample=False,
                no_repeat_ngram_size=3
            )

    return tokenizer.decode(
        output[0],
        skip_special_tokens=True
    ).strip()


def summarize_document(
    text: str,
    summary_length: str
):

    max_new_tokens = SUMMARY_LENGTHS[summary_length]

    token_ids = tokenizer.encode(
        text,
        add_special_tokens=False
    )

    chunk_size = 850

    chunks = [
        token_ids[i:i + chunk_size]
        for i in range(0, len(token_ids), chunk_size)
    ]

    summaries = []

    for index, chunk in enumerate(chunks, start=1):

        chunk_text = tokenizer.decode(
            chunk,
            skip_special_tokens=True
        )

        logger.info(
            "Summarizing chunk %s of %s",
            index,
            len(chunks)
        )

        summary = generate_chunk_summary(
            chunk_text,
            max_new_tokens
        )

        summaries.append(summary)

    combined = " ".join(summaries)

    for _ in range(3):

        combined_ids = tokenizer.encode(
            combined,
            add_special_tokens=False
        )

        if len(combined_ids) <= 850:
            break

        reduced_chunks = [
            combined_ids[i:i + chunk_size]
            for i in range(0, len(combined_ids), chunk_size)
        ]

        reduced_summaries = []

        for chunk in reduced_chunks:
            chunk_text = tokenizer.decode(
                chunk,
                skip_special_tokens=True
            )

            reduced_summaries.append(
                generate_chunk_summary(
                    chunk_text,
                    max_new_tokens
                )
            )

        combined = " ".join(reduced_summaries)

    return generate_chunk_summary(
        combined,
        max_new_tokens
    ) if len(summaries) > 1 else summaries[0]


# --------------------------------------------------
# KEYWORD AND CONCEPT EXTRACTION
# --------------------------------------------------

def extract_document_keywords(text: str):

    # Extract individual keywords.
    keyword_extractor = yake.KeywordExtractor(
        lan="en",
        n=1,
        dedupLim=0.9,
        dedupFunc="seqm",
        windowsSize=1,
        top=15
    )

    # Extract multi-word concepts and key phrases.
    concept_extractor = yake.KeywordExtractor(
        lan="en",
        n=3,
        dedupLim=0.9,
        dedupFunc="seqm",
        windowsSize=1,
        top=30
    )

    raw_keywords = keyword_extractor.extract_keywords(text)
    raw_concepts = concept_extractor.extract_keywords(text)

    keywords = [
        {
            "term": phrase.strip(),
            "score": round(float(score), 6)
        }
        for phrase, score in raw_keywords
        if phrase.strip()
    ]

    concepts = []
    seen_concepts = set()

    for phrase, score in raw_concepts:

        phrase = phrase.strip()
        normalized = phrase.casefold()

        if not phrase:
            continue

        # Concepts must contain at least two words.
        if len(phrase.split()) < 2:
            continue

        if normalized in seen_concepts:
            continue

        seen_concepts.add(normalized)

        concepts.append({
            "phrase": phrase,
            "score": round(float(score), 6)
        })

    return {
        "keywords": keywords,
        "concepts": concepts
    }

# --------------------------------------------------
# PRACTICE QUESTION GENERATION
# --------------------------------------------------


def generate_practice_questions(text: str, limit: int = 10):
    """
    Generate document-grounded fill-in-the-blank questions.

    Uses YAKE candidates but applies stricter phrase, position,
    sentence and heading validation to improve question quality.
    """

    if not text or not text.strip():
        return []

    excluded_terms = {
        "summary", "introduction", "conclusion", "chapter",
        "section", "unit", "module", "example", "following",
        "important", "understanding", "overview", "content",
        "document", "figure", "table", "page", "note", "notes",
        "commonly", "discussed", "represent", "represents",
        "connect", "connects", "includes", "include",
        "consists", "consist", "provides", "provide",
        "used", "using", "should", "would", "could",
        "is", "are", "was", "were", "be", "been",
        "has", "have", "had", "does", "do", "did"
    }

    weak_phrases = {
        "computer science",
        "science",
        "time",
        "problem solving",
        "important concepts",
        "for example",
        "in terms",
        "commonly used"
    }

    boundary_words = {
        "a", "an", "the", "and", "or", "but",
        "of", "to", "for", "from", "with", "by",
        "in", "on", "at", "as", "is", "are",
        "was", "were", "be", "been", "being",
        "that", "which", "who", "while"
    }

    # Remove headings that PDF extraction may join to paragraphs.
    # Preserve technical terms inside actual document sentences.
    # Standalone headings are filtered separately below.
    cleaned_text = text

    lines = []

    for raw_line in cleaned_text.splitlines():
        line = re.sub(r"\s+", " ", raw_line).strip()

        if not line:
            continue

        if re.fullmatch(
            r"(summary|introduction|conclusion|references|contents|"
            r"algorithms and problem solving|data structures)",
            line,
            re.IGNORECASE
        ):
            continue

        if re.match(
            r"^(chapter|section|unit|module)\s+[\w.-]+",
            line,
            re.IGNORECASE
        ):
            continue

        lines.append(line)

    cleaned_text = " ".join(lines)
    cleaned_text = re.sub(r"\s+", " ", cleaned_text).strip()

    if not cleaned_text:
        return []

    sentences = re.split(
        r"(?<=[.!?])\s+(?=[A-Z0-9])",
        cleaned_text
    )

    sentences = [
        sentence.strip()
        for sentence in sentences
        if 45 <= len(sentence.strip()) <= 400
        and sentence.strip().endswith((".", "!", "?"))
    ]

    # Remove section headings accidentally joined to paragraph sentences.
    heading_prefixes = [
        r"^Algorithms\s+and\s+Problem\s+Solving\s+(?=An?\s+algorithm\b)",
        r"^Data\s+Structures\s+(?=A\s+data\s+structure\b)",
        r"^Databases\s+(?=A\s+database\b)",
    ]

    cleaned_sentences = []

    for sentence in sentences:
        for pattern in heading_prefixes:
            sentence = re.sub(
                pattern,
                "",
                sentence,
                flags=re.IGNORECASE
            )

        sentence = sentence.strip()

        if len(sentence) >= 45 and sentence.endswith((".", "!", "?")):
            cleaned_sentences.append(sentence)

    sentences = cleaned_sentences

    if not sentences:
        return []

    # Randomize sentence selection for fresh practice sessions.
    randomizer = __import__("random").SystemRandom()
    randomizer.shuffle(sentences)

    extractor = yake.KeywordExtractor(
        lan="en",
        n=3,
        dedupLim=0.85,
        dedupFunc="seqm",
        windowsSize=2,
        top=100
    )

    global_candidates = extractor.extract_keywords(cleaned_text)

    questions = []
    seen_answers = set()
    used_sentences = set()

    def candidate_quality(answer, score):
        tokens = re.findall(
            r"[A-Za-z][A-Za-z'-]*",
            answer
        )

        normalized_tokens = [
            token.casefold() for token in tokens
        ]

        if not tokens or len(tokens) > 3:
            return None

        if len(answer) > 35:
            return None

        normalized = " ".join(normalized_tokens)

        if normalized in weak_phrases:
            return None

        if any(token in excluded_terms for token in normalized_tokens):
            return None

        if (
            normalized_tokens[0] in boundary_words
            or normalized_tokens[-1] in boundary_words
        ):
            return None

        if len(tokens) == 1 and len(tokens[0]) < 5:
            return None

        # Reject phrases that are likely fragments of a clause.
        if any(
            token.endswith(("ing", "ed"))
            and token in excluded_terms
            for token in normalized_tokens
        ):
            return None

        quality = float(score)

        # Prefer meaningful multiword concepts.
        if len(tokens) == 1:
            quality += 0.04
        elif len(tokens) == 2:
            quality -= 0.03
        else:
            quality += 0.02

        return quality

    for sentence in sentences:

        normalized_sentence = sentence.casefold()

        if normalized_sentence in used_sentences:
            continue

        candidates = list(global_candidates)

        # Sentence-specific candidates receive priority.
        candidates.extend(
            extractor.extract_keywords(sentence)
        )

        valid_candidates = []
        candidate_seen = set()

        for phrase, score in candidates:

            answer = re.sub(r"\s+", " ", phrase).strip()
            normalized_answer = answer.casefold()

            if not answer or normalized_answer in candidate_seen:
                continue

            candidate_seen.add(normalized_answer)

            quality = candidate_quality(answer, score)

            if quality is None:
                continue

            if normalized_answer in seen_answers:
                continue

            if any(
                normalized_answer in existing
                or existing in normalized_answer
                for existing in seen_answers
            ):
                continue

            pattern = re.compile(
                r"(?<!\w)" + re.escape(answer) + r"(?!\w)",
                re.IGNORECASE
            )

            match = pattern.search(sentence)

            if not match:
                continue

            before = sentence[:match.start()].strip()
            after = sentence[match.end():].strip()

            # Avoid blanks at sentence beginnings and endings.
            if len(before) < 8 or len(after) < 12:
                continue

            # Avoid selecting a phrase that leaves broken punctuation.
            if before.endswith((",", ":", ";")):
                continue

            if after.startswith((",", ":", ";")):
                continue

            valid_candidates.append(
                (quality, answer, match)
            )

        if not valid_candidates:
            continue

        # Prefer high-quality candidates while allowing variation.
        valid_candidates.sort(key=lambda item: item[0])

        candidate_pool = valid_candidates[:min(3, len(valid_candidates))]

        selected_score, selected_answer, selected_match = (
            randomizer.choice(candidate_pool)
        )

        question_text = (
            sentence[:selected_match.start()]
            + "__________"
            + sentence[selected_match.end():]
        )

        questions.append({
            "question": question_text,
            "questionType": "fill_in_the_blank",
            "answer": selected_match.group(0),
            "sourceSentence": sentence,
            "relevanceScore": round(selected_score, 6)
        })

        seen_answers.add(selected_answer.casefold())
        used_sentences.add(normalized_sentence)

        if len(questions) >= limit:
            break

    return questions
# DOCUMENT-GROUNDED QUESTION ANSWERING
# --------------------------------------------------

import math


QA_STOPWORDS = {
    "a", "an", "and", "are", "as", "at", "be", "been",
    "being", "but", "by", "can", "could", "did", "do",
    "does", "for", "from", "had", "has", "have", "he",
    "her", "hers", "him", "his", "how", "i", "if", "in",
    "into", "is", "it", "its", "may", "might", "more",
    "most", "must", "of", "on", "or", "our", "ours",
    "she", "should", "so", "such", "than", "that", "the",
    "their", "theirs", "them", "there", "these", "they",
    "this", "those", "to", "was", "we", "were", "what",
    "when", "where", "which", "who", "why", "will",
    "with", "would", "you", "your", "yours", "explain",
    "describe", "tell", "give", "please", "document"
    "stand",
    "stands",
    "mean",
    "means",
    "abbreviation",
    "acronym",
    "represent",
}


QA_QUERY_SYNONYMS = {
    "concept": ["concepts", "topic", "topics", "subject"],
    "concepts": ["concept", "topic", "topics", "subject"],
    "topic": ["topics", "concept", "concepts"],
    "topics": ["topic", "concept", "concepts"],
    "algorithm": ["algorithms", "procedure", "steps"],
    "algorithms": ["algorithm", "procedure", "steps"],
    "structure": ["structures", "organization"],
    "structures": ["structure", "organization"],
    "database": ["databases", "sql", "relational"],
    "databases": ["database", "sql", "relational"],
    "computer": ["computing"],
    "science": ["computing"],
    "efficient": ["efficiency", "complexity"],
    "efficiency": ["efficient", "complexity"],
    "search": ["binary", "lookup"],
    "stack": ["stacks", "lifo", "last in first out"],
    "stacks": ["stack", "lifo", "last in first out"],
    "queue": ["queues", "fifo", "first in first out"],
    "queues": ["queue", "fifo", "first in first out"],
    "lifo": ["last in first out", "stack"],
    "fifo": ["first in first out", "queue"],
}


QA_OVERVIEW_PHRASES = {
    "main concepts",
    "key concepts",
    "main topics",
    "key topics",
    "overview",
    "what is this document about",
    "what does this document cover",
    "topics covered",
    "summarize the document",
    "summarise the document",
}


QA_NO_ANSWER = (
    "The uploaded document does not contain enough relevant "
    "information to answer this question."
)


QA_QUESTION_INTENT_WORDS = {
    "stand", "stands", "mean", "means",
    "abbreviation", "acronym", "represent"
}


def tokenize_qa_text(text: str):
    tokens = re.findall(
        r"\b[a-zA-Z0-9]+\b",
        text.casefold()
    )

    normalized = []

    for token in tokens:
        if token in QA_STOPWORDS or token in QA_QUESTION_INTENT_WORDS or len(token) <= 1:
            continue

        normalized.append(token)

    return normalized


def expand_qa_query(question: str):
    """
    Expand query terms while preserving original terms.
    Multi-word synonyms are tokenized before BM25 scoring.
    """
    original_terms = tokenize_qa_text(question)

    expanded_terms = set(original_terms)

    for term in original_terms:
        for synonym in QA_QUERY_SYNONYMS.get(term, []):
            expanded_terms.update(
                tokenize_qa_text(synonym)
            )

    return original_terms, sorted(expanded_terms)


def qa_original_term_matches(term: str, passage_tokens):
    """
    Match original query terms directly or through synonyms.
    """
    passage_token_set = set(passage_tokens)

    if term in passage_token_set:
        return True

    for synonym in QA_QUERY_SYNONYMS.get(term, []):
        synonym_tokens = tokenize_qa_text(synonym)

        if not synonym_tokens:
            continue

        if len(synonym_tokens) == 1:
            if synonym_tokens[0] in passage_token_set:
                return True
            continue

        phrase_length = len(synonym_tokens)

        for index in range(
            len(passage_tokens) - phrase_length + 1
        ):
            if passage_tokens[
                index:index + phrase_length
            ] == synonym_tokens:
                return True

    return False


def is_overview_question(question: str) -> bool:
    normalized = re.sub(
        r"\s+",
        " ",
        question.casefold()
    ).strip(" ?.!")

    if any(
        phrase in normalized
        for phrase in QA_OVERVIEW_PHRASES
    ):
        return True

    overview_words = {
        "overview",
        "concepts",
        "topics",
        "covered",
        "contents",
        "outline",
    }

    tokens = set(tokenize_qa_text(question))

    return (
        len(tokens) <= 6
        and bool(tokens.intersection(overview_words))
        and any(
            word in normalized
            for word in (
                "main",
                "key",
                "important",
                "overall",
                "document",
                "chapter",
                "covered",
            )
        )
    )



def extract_qa_passages(text: str):
    normalized_text = re.sub(
        r"[ \t]+",
        " ",
        text
    )

    normalized_text = re.sub(
        r"\n+",
        "\n",
        normalized_text
    ).strip()

    masked_text = list(normalized_text)

    # Numbered headings can contain question marks or other punctuation.
    numbered_heading_pattern = re.compile(
        r"^\s*\d+(?:\.\d+)*[.)]?\s+.{2,100}$"
    )

    # Unnumbered headings are usually short, standalone lines.
    title_heading_pattern = re.compile(
        r"^[A-Z][A-Za-z0-9 &,'()/:-]{0,79}$"
    )

    for line_match in re.finditer(r"[^\n]+", normalized_text):
        line = line_match.group(0).strip()

        if not line:
            continue

        is_numbered_heading = bool(
            numbered_heading_pattern.fullmatch(line)
        )

        is_short_title = (
            len(line.split()) <= 6
            and bool(title_heading_pattern.fullmatch(line))
            and not re.search(r"[.!?]\s*$", line)
        )

        if is_numbered_heading or is_short_title:
            for position in range(
                line_match.start(),
                line_match.end()
            ):
                masked_text[position] = " "

    searchable_text = "".join(masked_text)

    sentence_matches = list(
        re.finditer(
            r"[^.!?]+(?:[.!?]+|$)",
            searchable_text
        )
    )

    passages = []

    for index, match in enumerate(sentence_matches):
        raw_text = match.group(0)

        leading_whitespace = len(raw_text) - len(raw_text.lstrip())
        trailing_whitespace = len(raw_text) - len(raw_text.rstrip())

        passage_text = re.sub(r"\s+", " ", raw_text).strip()

        if len(passage_text) < 20:
            continue

        tokens = tokenize_qa_text(passage_text)

        if not tokens:
            continue

        start = match.start() + leading_whitespace
        end = match.end() - trailing_whitespace

        passages.append({
            "sentenceIndex": index,
            "text": passage_text,
            "tokens": tokens,
            "start": start,
            "end": end,
        })

    return normalized_text, passages



def score_qa_passages(passages, query_terms):
    if not passages or not query_terms:
        return []

    document_frequency = {}

    passage_token_sets = [
        set(passage["tokens"])
        for passage in passages
    ]

    for term in query_terms:
        document_frequency[term] = sum(
            1
            for token_set in passage_token_sets
            if term in token_set
        )

    average_length = (
        sum(len(passage["tokens"]) for passage in passages)
        / len(passages)
    )

    total_passages = len(passages)

    k1 = 1.5
    b = 0.75

    scored = []

    for passage, token_set in zip(
        passages,
        passage_token_sets
    ):
        term_frequency = {}

        for token in passage["tokens"]:
            term_frequency[token] = (
                term_frequency.get(token, 0) + 1
            )

        score = 0.0

        matched_terms = []

        for term in query_terms:
            frequency = term_frequency.get(term, 0)

            if frequency == 0:
                continue

            matched_terms.append(term)

            df = document_frequency[term]

            inverse_document_frequency = math.log(
                1 + (
                    total_passages - df + 0.5
                ) / (df + 0.5)
            )

            denominator = frequency + k1 * (
                1 - b + b * (
                    len(passage["tokens"])
                    / max(average_length, 1)
                )
            )

            score += (
                inverse_document_frequency
                * frequency
                * (k1 + 1)
                / denominator
            )

        if score <= 0:
            continue

        coverage = (
            len(matched_terms) / len(query_terms)
        )

        scored.append({
            "sentenceIndex": passage["sentenceIndex"],
            "text": passage["text"],
            "start": passage["start"],
            "end": passage["end"],
            "relevanceScore": round(score, 6),
            "matchedTerms": matched_terms,
            "queryCoverage": round(coverage, 4),
        })

    scored.sort(
        key=lambda item: (
            item["queryCoverage"],
            item["relevanceScore"]
        ),
        reverse=True
    )

    return scored


def retrieve_relevant_passages(
    text: str,
    question: str,
    top_k: int = 3
):
    normalized_text, passages = extract_qa_passages(text)

    original_terms, expanded_terms = expand_qa_query(
        question
    )

    if not original_terms or not passages:
        return []

    # Preserve the original terms as the main relevance signal.
    scored = score_qa_passages(
        passages,
        expanded_terms
    )

    original_term_set = set(original_terms)

    filtered = []

    for passage in scored:
        passage_tokens = tokenize_qa_text(
            passage["text"]
        )

        matched_original = {
            term
            for term in original_term_set
            if qa_original_term_matches(
                term,
                passage_tokens
            )
        }

        original_coverage = (
            len(matched_original)
            / len(original_term_set)
        )

        minimum_matches = min(
            2,
            len(original_term_set)
        )

        if len(matched_original) < minimum_matches:
            continue

        if original_coverage < 0.5:
            continue

        passage["queryCoverage"] = round(
            original_coverage,
            4
        )

        filtered.append(passage)

    filtered.sort(
        key=lambda item: (
            item["queryCoverage"],
            item["relevanceScore"]
        ),
        reverse=True
    )

    return filtered[:top_k]



def retrieve_document_overview(
    text: str,
    top_k: int = 5
):
    normalized_text, passages = extract_qa_passages(text)

    if not passages:
        return []

    selected = []
    selected_indexes = set()

    def clean_passage(passage):
        cleaned = passage["text"].strip()

        # Remove known section headings merged into their content.
        heading_patterns = (
            r"^.*?\b(?=An algorithm\b)",
            r"^.*?\b(?=A data structure\b)",
            r"^.*?\b(?=A database\b)",
        )

        for pattern in heading_patterns:
            cleaned = re.sub(
                pattern,
                "",
                cleaned,
                count=1,
                flags=re.IGNORECASE
            )

        cleaned = re.sub(
            r"^Summary\s+",
            "",
            cleaned,
            count=1,
            flags=re.IGNORECASE
        )

        return cleaned.strip()

    def add_passage(passage):
        if not passage:
            return

        index = passage["sentenceIndex"]

        if index in selected_indexes:
            return

        cleaned = clean_passage(passage)

        if len(cleaned.split()) < 7:
            return

        result = dict(passage)
        result["text"] = cleaned

        selected.append(result)
        selected_indexes.add(index)

    # Opening explanation.
    add_passage(passages[0])

    # Main topic definitions.
    definition_patterns = (
        r"\bis the study of\b",
        r"\bis a finite sequence\b",
        r"\bis a way of organizing\b",
        r"\bis an organized collection\b",
        r"\bconsists of\b",
        r"\brefers to\b",
        r"\bis defined as\b",
    )

    for passage in passages:
        if any(
            re.search(pattern, passage["text"], re.IGNORECASE)
            for pattern in definition_patterns
        ):
            add_passage(passage)

    # Reserve the final meaningful passage for the conclusion
    # when the document contains a Summary heading.
    if re.search(r"\bsummary\b", normalized_text, re.IGNORECASE):
        summary_passage = next(
            (
                passage
                for passage in reversed(passages)
                if len(clean_passage(passage).split()) >= 7
            ),
            None
        )

        if summary_passage:
            add_passage(summary_passage)

    # Fill remaining slots with meaningful passages.
    for passage in passages:
        if len(selected) >= top_k:
            break

        add_passage(passage)

    selected.sort(
        key=lambda item: item["sentenceIndex"]
    )

    return selected[:top_k]


def build_qa_source_references(passages):
    return [
        {
            "sentenceIndex": passage["sentenceIndex"],
            "text": passage["text"],
            "relevanceScore": passage.get(
                "relevanceScore",
                0.0
            ),
            "startCharacter": passage["start"],
            "endCharacter": passage["end"],
        }
        for passage in passages
    ]


def extract_focused_qa_answer(question: str, passages):
    """
    Extract the relevant stack or queue clause.
    Preserve original passages for source references.
    """
    query_terms = set(tokenize_qa_text(question))

    asks_stack = bool(
        query_terms.intersection({"stack", "stacks", "lifo"})
    )

    asks_queue = bool(
        query_terms.intersection({"queue", "queues", "fifo"})
    )

    if asks_stack == asks_queue:
        return " ".join(
            passage["text"] for passage in passages
        )

    target_terms = (
        {"stack", "stacks", "lifo"}
        if asks_stack
        else {"queue", "queues", "fifo"}
    )

    selected_clauses = []

    for passage in passages:
        clauses = re.split(
            r",\s*while\s+",
            passage["text"],
            flags=re.IGNORECASE
        )

        for clause in clauses:
            clause = clause.strip()
            clause_tokens = set(tokenize_qa_text(clause))

            if clause_tokens.intersection(target_terms):
                selected_clauses.append(clause)

    if selected_clauses:
        return " ".join(selected_clauses)

    return " ".join(
        passage["text"] for passage in passages
    )

def answer_document_question(
    text: str,
    question: str,
    top_k: int = 3
):
    question = question.strip()

    # Broad document-overview questions use a dedicated
    # document-level retrieval strategy.
    if is_overview_question(question):
        passages = retrieve_document_overview(
            text,
            top_k=max(top_k, 5)
        )

        if not passages:
            return {
                "question": question,
                "answer": QA_NO_ANSWER,
                "answerable": False,
                "sourceReferences": [],
                "method": "Document overview retrieval",
            }

        answer = " ".join(
            passage["text"]
            for passage in passages
        )

        return {
            "question": question,
            "answer": answer,
            "answerable": True,
            "sourceReferences": build_qa_source_references(
                passages
            ),
            "method": "Document overview extractive retrieval",
        }

    passages = retrieve_relevant_passages(
        text,
        question,
        top_k
    )

    if not passages:
        return {
            "question": question,
            "answer": QA_NO_ANSWER,
            "answerable": False,
            "sourceReferences": [],
            "method": "BM25 extractive retrieval",
        }

    ordered_passages = sorted(
        passages,
        key=lambda item: item["sentenceIndex"]
    )

    answer = extract_focused_qa_answer(question, ordered_passages)

    return {
        "question": question,
        "answer": answer,
        "answerable": True,
        "sourceReferences": build_qa_source_references(
            passages
        ),
        "method": "BM25 extractive retrieval",
    }



# --------------------------------------------------
# HEALTH CHECK
# --------------------------------------------------

@app.get("/health")
def health_check():

    return {
        "success": True,
        "service": "Note AI Python Service",
        "status": "healthy",
        "model": MODEL_NAME,
        "model_loaded": model is not None,
        "device": model_device,
        "cache_directory": str(MODEL_CACHE_DIR)
    }


# --------------------------------------------------
# DOCUMENT SUMMARIZATION API
# --------------------------------------------------

@app.post("/api/v1/summarize")
def summarize(
    request: SummaryRequest,
    _: None = Depends(verify_service_key)
):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Document text cannot be empty."
        )

    if len(request.text) > MAX_INPUT_CHARACTERS:
        raise HTTPException(
            status_code=413,
            detail="Document text exceeds the allowed limit."
        )

    try:
        load_model()

        summary = summarize_document(
            request.text,
            request.summary_length
        )

        if not summary:
            raise HTTPException(
                status_code=500,
                detail="The model returned an empty summary."
            )

        return {
            "success": True,
            "message": "Document summarized successfully.",
            "data": {
                "summary": summary,
                "model": MODEL_NAME,
                "device": model_device,
                "summaryLength": request.summary_length,
                "inputCharacters": len(request.text)
            }
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception("Document summarization failed.")

        raise HTTPException(
            status_code=500,
            detail="Document summarization failed."
        )


# --------------------------------------------------
# KEYWORD AND CONCEPT EXTRACTION API
# --------------------------------------------------

@app.post("/api/v1/extract-keywords")
def extract_keywords(
    request: KeywordRequest,
    _: None = Depends(verify_service_key)
):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Document text cannot be empty."
        )

    if len(request.text) > MAX_INPUT_CHARACTERS:
        raise HTTPException(
            status_code=413,
            detail="Document text exceeds the allowed limit."
        )

    try:
        result = extract_document_keywords(request.text)

        if not result["keywords"] and not result["concepts"]:
            raise HTTPException(
                status_code=422,
                detail="Unable to extract keywords or concepts from the document."
            )

        return {
            "success": True,
            "message": "Keywords and concepts extracted successfully.",
            "data": {
                "keywords": result["keywords"],
                "concepts": result["concepts"],
                "provider": "YAKE",
                "device": "cpu",
                "inputCharacters": len(request.text),
                "keywordCount": len(result["keywords"]),
                "conceptCount": len(result["concepts"])
            }
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception(
            "Keyword and concept extraction failed."
        )

        raise HTTPException(
            status_code=500,
            detail="Keyword and concept extraction failed."
        )

# --------------------------------------------------
# PRACTICE QUESTION GENERATION API
# --------------------------------------------------

@app.post("/api/v1/generate-questions")
def generate_questions(
    request: KeywordRequest,
    _: None = Depends(verify_service_key)
):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Document text cannot be empty."
        )

    if len(request.text) > MAX_INPUT_CHARACTERS:
        raise HTTPException(
            status_code=413,
            detail="Document text exceeds the allowed limit."
        )

    try:
        questions = generate_practice_questions(
            request.text,
            limit=10
        )

        if not questions:
            raise HTTPException(
                status_code=422,
                detail=(
                    "Unable to generate practice questions "
                    "from the document."
                )
            )

        return {
            "success": True,
            "message": "Practice questions generated successfully.",
            "data": {
                "questions": questions,
                "provider": "YAKE",
                "method": "Extractive fill-in-the-blank",
                "inputCharacters": len(request.text),
                "questionCount": len(questions)
            }
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception(
            "Practice question generation failed."
        )

        raise HTTPException(
            status_code=500,
            detail="Practice question generation failed."
        )

# --------------------------------------------------
# DOCUMENT-GROUNDED QUESTION ANSWERING API
# --------------------------------------------------

@app.post("/api/v1/answer-question")
def answer_question(
    request: QARequest,
    _: None = Depends(verify_service_key)
):

    if not request.text.strip():
        raise HTTPException(
            status_code=400,
            detail="Document text cannot be empty."
        )

    if not request.question.strip():
        raise HTTPException(
            status_code=400,
            detail="Question cannot be empty."
        )

    if len(request.text) > MAX_INPUT_CHARACTERS:
        raise HTTPException(
            status_code=413,
            detail="Document text exceeds the allowed limit."
        )

    try:
        result = answer_document_question(
            text=request.text,
            question=request.question.strip(),
            top_k=request.top_k
        )

        return {
            "success": True,
            "message": (
                "Document question answered successfully."
                if result["answerable"]
                else "No relevant answer found in the document."
            ),
            "data": {
                **result,
                "provider": "BM25",
                "inputCharacters": len(request.text),
                "sourceCount": len(result["sourceReferences"])
            }
        }

    except HTTPException:
        raise

    except Exception:
        logger.exception(
            "Document question answering failed."
        )

        raise HTTPException(
            status_code=500,
            detail="Document question answering failed."
        )

# --------------------------------------------------
# GEMINI ASSESSMENT EVALUATION
# --------------------------------------------------

from google import genai
from pydantic import BaseModel, Field
import json


class AssessmentEvaluationRequest(BaseModel):
    question: str = Field(min_length=1, max_length=5000)
    answer: str = Field(min_length=1, max_length=12000)
    reference_answer: str = Field(min_length=1, max_length=12000)
    rubric: str = Field(default="", max_length=5000)
    max_marks: float = Field(gt=0, le=1000)


class AssessmentCriterion(BaseModel):
    criterion: str
    awarded_marks: float
    max_marks: float
    explanation: str


class AssessmentEvaluationResponse(BaseModel):
    estimated_marks: float
    max_marks: float
    strengths: list[str]
    missing_concepts: list[str]
    inaccuracies: list[str]
    criteria: list[AssessmentCriterion]
    feedback: str


@app.post("/api/v1/evaluate-assessment")
def evaluate_assessment(
    request: AssessmentEvaluationRequest,
    _: None = Depends(verify_service_key)
):
    api_key = os.getenv("GEMINI_API_KEY", "").strip()
    gemini_model = os.getenv(
        "GEMINI_MODEL",
        "gemini-3.5-flash-lite"
    ).strip()

    if not api_key:
        raise HTTPException(
            status_code=503,
            detail="Gemini API is not configured."
        )

    prompt = f"""
You are an educational assessment assistant.
Evaluate the student's answer against the question,
reference answer and marking rubric.

QUESTION:
{request.question}

REFERENCE ANSWER:
{request.reference_answer}

MARKING RUBRIC:
{request.rubric or "Use the reference answer to assess correctness, completeness and clarity."}

STUDENT ANSWER:
{request.answer}

MAXIMUM MARKS: {request.max_marks}

Rules:
1. Evaluate meaning and conceptual correctness, not exact wording.
2. Accept technically correct alternative explanations.
3. Do not award marks for concepts that are merely mentioned
   without a correct explanation when explanation is required.
4. Identify factual inaccuracies separately.
5. Identify important missing concepts.
6. Assess each rubric criterion and award marks within its limit.
7. The sum of criterion marks must equal estimated_marks.
8. Never exceed the maximum marks.
9. Do not invent rubric criteria or facts.
10. Feedback must be constructive and specific.
11. This is a provisional estimate. A teacher makes the final decision.
"""

    try:
        client = genai.Client(api_key=api_key)

        response = client.models.generate_content(
            model=gemini_model,
            contents=prompt,
            config={
                "response_mime_type": "application/json",
                "response_schema": AssessmentEvaluationResponse,
                "temperature": 0.1,
            },
        )

        if not response.parsed:
            raise ValueError("Gemini returned no structured evaluation.")

        result = response.parsed.model_dump()

        # Validate and normalize model-generated marks.
        maximum = float(request.max_marks)
        estimated = float(result["estimated_marks"])

        if not 0 <= estimated <= maximum:
            raise ValueError("Gemini returned marks outside the allowed range.")

        criteria = result.get("criteria", [])
        criterion_total = sum(
            float(item["awarded_marks"]) for item in criteria
        )

        if any(
            float(item["awarded_marks"]) < 0
            or float(item["awarded_marks"]) > float(item["max_marks"])
            for item in criteria
        ):
            raise ValueError("Gemini returned invalid criterion marks.")

        if criteria and abs(criterion_total - estimated) > 0.05:
            raise ValueError("Criterion marks do not match the estimated total.")

        result["estimated_marks"] = round(estimated * 2) / 2
        result["max_marks"] = maximum
        result["provider"] = "Google Gemini"
        result["model"] = gemini_model
        result["method"] = "Rubric-based semantic evaluation"
        result["evaluation_notice"] = (
            "AI-generated provisional estimate. Teacher review "
            "and approval are required."
        )

        return {
            "success": True,
            "data": result
        }

    except HTTPException:
        raise

    except Exception as error:
        logger.exception("Gemini assessment evaluation failed.")

        error_text = str(error).lower()

        if any(term in error_text for term in [
            "quota", "resource_exhausted", "429"
        ]):
            raise HTTPException(
                status_code=429,
                detail="Gemini API quota exceeded. Try again when quota is available."
            )

        if any(term in error_text for term in [
            "timeout", "deadline", "unavailable"
        ]):
            raise HTTPException(
                status_code=503,
                detail="Gemini evaluation service is temporarily unavailable."
            )

        raise HTTPException(
            status_code=502,
            detail="Gemini could not evaluate this submission. Please retry."
        )
