import re


def clean_text(text: str) -> str:
    """
    Normalizes prompt text while preserving important structural punctuation
    indicators? Wait: we convert to lowercase, strip extra spaces, and keep
    alphanumeric characters plus basic separators.
    """
    if not isinstance(text, str):
        return ""
    text = text.lower()
    # Replace newlines and tabs with spaces
    text = re.sub(r"[\r\n\t]+", " ", text)
    # Remove unwanted special symbols, keep letters, numbers, and basic spaces
    text = re.sub(r"[^a-z0-9\s]", " ", text)
    # Collapse multiple spaces
    text = re.sub(r"\s+", " ", text).strip()
    return text