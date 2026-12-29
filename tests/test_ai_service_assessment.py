import sys
from pathlib import Path
from types import SimpleNamespace

import pytest
from fastapi.testclient import TestClient


# Add ai-service to the import path without changing production code.
AI_SERVICE_PATH = Path(__file__).resolve().parents[1] / "ai-service"
sys.path.insert(0, str(AI_SERVICE_PATH))

from app import main as ai_main


ENDPOINT = "/api/v1/evaluate-assessment"
SERVICE_HEADERS = {"X-AI-Service-Key": "test-service-key"}


def valid_request(**overrides):
    payload = {
        "question": "Explain the purpose of database normalization.",
        "answer": "Normalization reduces data redundancy and improves data integrity.",
        "reference_answer": "Normalization organizes data to reduce redundancy and improve integrity.",
        "rubric": "Award marks for explaining redundancy and integrity.",
        "max_marks": 10,
    }
    payload.update(overrides)
    return payload


def valid_evaluation(**overrides):
    payload = {
        "estimated_marks": 7.5,
        "max_marks": 10,
        "strengths": ["Explains the reduction of data redundancy."],
        "missing_concepts": ["Could explain update anomalies."],
        "inaccuracies": [],
        "criteria": [
            {
                "criterion": "Conceptual accuracy",
                "awarded_marks": 7.5,
                "max_marks": 10,
                "explanation": "The main concept is explained correctly.",
            }
        ],
        "feedback": "A good answer. Include update anomalies for greater completeness.",
    }
    payload.update(overrides)
    return ai_main.AssessmentEvaluationResponse(**payload)


@pytest.fixture
def client(monkeypatch):
    monkeypatch.setattr(
        ai_main,
        "AI_SERVICE_KEY",
        "test-service-key",
    )

    with TestClient(ai_main.app) as test_client:
        yield test_client


def install_gemini_mock(monkeypatch, parsed=None, error=None):
    calls = {}

    def fake_generate_content(**kwargs):
        calls["generation"] = kwargs

        if error is not None:
            raise error

        return SimpleNamespace(parsed=parsed)

    def fake_client(*, api_key):
        calls["api_key"] = api_key

        return SimpleNamespace(
            models=SimpleNamespace(
                generate_content=fake_generate_content
            )
        )

    monkeypatch.setattr(ai_main.genai, "Client", fake_client)
    monkeypatch.setenv("GEMINI_API_KEY", "test-gemini-key")
    monkeypatch.setenv("GEMINI_MODEL", "test-gemini-model")

    return calls


# ---------------------------------------------------------
# AUTHENTICATION
# ---------------------------------------------------------

def test_evaluation_rejects_invalid_service_key(client):
    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers={"X-AI-Service-Key": "incorrect-key"},
    )

    assert response.status_code == 401
    assert response.json()["detail"] == "Invalid AI service credentials."


def test_evaluation_rejects_request_when_service_key_is_unconfigured(
    client,
    monkeypatch,
):
    monkeypatch.setattr(ai_main, "AI_SERVICE_KEY", "")

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 503
    assert response.json()["detail"] == (
        "AI service authentication is not configured."
    )


# ---------------------------------------------------------
# REQUEST VALIDATION
# ---------------------------------------------------------

@pytest.mark.parametrize(
    ("field", "value"),
    [
        ("question", ""),
        ("answer", ""),
        ("reference_answer", ""),
        ("question", "q" * 5001),
        ("answer", "a" * 12001),
        ("reference_answer", "r" * 12001),
        ("rubric", "r" * 5001),
        ("max_marks", 0),
        ("max_marks", -1),
        ("max_marks", 1001),
    ],
)
def test_evaluation_rejects_invalid_request_fields(
    client,
    field,
    value,
):
    response = client.post(
        ENDPOINT,
        json=valid_request(**{field: value}),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 422


def test_evaluation_rejects_missing_required_fields(client):
    response = client.post(
        ENDPOINT,
        json={"question": "Explain normalization."},
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 422


# ---------------------------------------------------------
# SUCCESSFUL GEMINI EVALUATION
# ---------------------------------------------------------

def test_evaluation_returns_structured_gemini_result(
    client,
    monkeypatch,
):
    expected = valid_evaluation()
    calls = install_gemini_mock(monkeypatch, parsed=expected)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 200

    body = response.json()
    assert body["success"] is True

    data = body["data"]

    assert data["estimated_marks"] == 7.5
    assert data["max_marks"] == 10
    assert data["strengths"] == [
        "Explains the reduction of data redundancy."
    ]
    assert data["missing_concepts"] == [
        "Could explain update anomalies."
    ]
    assert data["inaccuracies"] == []
    assert len(data["criteria"]) == 1
    assert data["provider"] == "Google Gemini"
    assert data["model"] == "test-gemini-model"
    assert data["method"] == "Rubric-based semantic evaluation"
    assert "Teacher review" in data["evaluation_notice"]

    assert calls["api_key"] == "test-gemini-key"
    assert calls["generation"]["model"] == "test-gemini-model"
    assert calls["generation"]["config"]["temperature"] == 0.1
    assert (
        calls["generation"]["config"]["response_mime_type"]
        == "application/json"
    )


def test_evaluation_uses_default_model_when_not_configured(
    client,
    monkeypatch,
):
    expected = valid_evaluation()
    calls = install_gemini_mock(monkeypatch, parsed=expected)
    monkeypatch.delenv("GEMINI_MODEL", raising=False)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 200
    assert calls["generation"]["model"] == "gemini-3.5-flash-lite"
    assert response.json()["data"]["model"] == "gemini-3.5-flash-lite"


# ---------------------------------------------------------
# GEMINI CONFIGURATION AND RESPONSE VALIDATION
# ---------------------------------------------------------

def test_evaluation_returns_503_when_gemini_key_is_missing(
    client,
    monkeypatch,
):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 503
    assert response.json()["detail"] == "Gemini API is not configured."


def test_evaluation_rejects_empty_gemini_response(
    client,
    monkeypatch,
):
    install_gemini_mock(monkeypatch, parsed=None)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 502
    assert response.json()["detail"] == (
        "Gemini could not evaluate this submission. Please retry."
    )


@pytest.mark.parametrize("invalid_marks", [-0.5, 10.5, 100])
def test_evaluation_rejects_estimated_marks_outside_allowed_range(
    client,
    monkeypatch,
    invalid_marks,
):
    expected = valid_evaluation(estimated_marks=invalid_marks)
    install_gemini_mock(monkeypatch, parsed=expected)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 502


def test_evaluation_rejects_criterion_marks_above_criterion_maximum(
    client,
    monkeypatch,
):
    expected = valid_evaluation(
        estimated_marks=8,
        criteria=[
            {
                "criterion": "Conceptual accuracy",
                "awarded_marks": 8,
                "max_marks": 7,
                "explanation": "Invalid criterion score.",
            }
        ],
    )
    install_gemini_mock(monkeypatch, parsed=expected)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 502


def test_evaluation_rejects_criterion_total_mismatch(
    client,
    monkeypatch,
):
    expected = valid_evaluation(
        estimated_marks=8,
        criteria=[
            {
                "criterion": "Conceptual accuracy",
                "awarded_marks": 7,
                "max_marks": 10,
                "explanation": "Criterion total does not match.",
            }
        ],
    )
    install_gemini_mock(monkeypatch, parsed=expected)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 502


# ---------------------------------------------------------
# GEMINI PROVIDER FAILURE HANDLING
# ---------------------------------------------------------

@pytest.mark.parametrize(
    ("provider_error", "expected_status"),
    [
        ("RESOURCE_EXHAUSTED: quota exceeded", 429),
        ("429 quota exceeded", 429),
        ("deadline exceeded: timeout", 503),
        ("service unavailable", 503),
        ("unexpected provider failure", 502),
    ],
)
def test_evaluation_maps_gemini_provider_errors(
    client,
    monkeypatch,
    provider_error,
    expected_status,
):
    install_gemini_mock(
        monkeypatch,
        error=RuntimeError(provider_error),
    )

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == expected_status

    if expected_status == 429:
        assert "quota exceeded" in response.json()["detail"].lower()
    elif expected_status == 503:
        assert "temporarily unavailable" in response.json()["detail"].lower()
    else:
        assert "Please retry" in response.json()["detail"]


def test_evaluation_does_not_call_gemini_when_key_is_missing(
    client,
    monkeypatch,
):
    monkeypatch.delenv("GEMINI_API_KEY", raising=False)

    def unexpected_client_call(**kwargs):
        pytest.fail("Gemini client must not be initialized without an API key.")

    monkeypatch.setattr(ai_main.genai, "Client", unexpected_client_call)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 503

def test_evaluation_rounding_preserves_criterion_total(
    client,
    monkeypatch,
):
    expected = valid_evaluation(
        estimated_marks=7.4,
        criteria=[
            {
                "criterion": "Conceptual accuracy",
                "awarded_marks": 7.4,
                "max_marks": 10,
                "explanation": "The unrounded criterion score is 7.4.",
            }
        ],
    )
    install_gemini_mock(monkeypatch, parsed=expected)

    response = client.post(
        ENDPOINT,
        json=valid_request(),
        headers=SERVICE_HEADERS,
    )

    assert response.status_code == 200

    data = response.json()["data"]
    criterion_total = sum(
        item["awarded_marks"] for item in data["criteria"]
    )

    assert criterion_total == pytest.approx(data["estimated_marks"])
