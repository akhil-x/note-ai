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

    # Normalize PDF line breaks and whitespace.
    normalized_text = re.sub(r"\s+", " ", text).strip()

    extractor = yake.KeywordExtractor(
        lan="en",
        n=3,
        dedupLim=0.85,
        dedupFunc="seqm",
        windowsSize=2,
        top=100
    )

    candidates = extractor.extract_keywords(normalized_text)

    # Split only at sentence-ending punctuation.
    sentences = re.split(
        r"(?<=[.!?])\s+",
        normalized_text
    )

    questions = []
    seen_answers = set()
    used_sentences = set()

    for phrase, score in candidates:

        answer = phrase.strip()
        words = answer.split()

        if len(words) < 2 or len(answer) > 60:
            continue

        normalized_answer = answer.casefold()

        # Avoid duplicate and overlapping answer phrases.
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

        for sentence in sentences:

            sentence = sentence.strip()

            # Ignore incomplete or excessively long sentences.
            if len(sentence) < 60 or len(sentence) > 400:
                continue

            if not sentence.endswith((".", "!", "?")):
                continue

            normalized_sentence = sentence.casefold()

            # One question per source sentence.
            if normalized_sentence in used_sentences:
                continue

            match = pattern.search(sentence)

            if not match:
                continue

            actual_answer = match.group(0)

            question_text = (
                sentence[:match.start()]
                + "__________"
                + sentence[match.end():]
            )

            questions.append({
                "question": question_text,
                "questionType": "fill_in_the_blank",
                "answer": actual_answer,
                "sourceSentence": sentence,
                "relevanceScore": round(float(score), 6)
            })

            seen_answers.add(normalized_answer)
            used_sentences.add(normalized_sentence)

            break

        if len(questions) >= limit:
            break

    return questions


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