from typing import Optional


def summarize_text(text: str, max_chars: int = 1000) -> str:
    """Very small placeholder summarizer for documents.

    Replace with an LLM call; keep short to fit prompt templates.
    """
    if not text:
        return ""
    s = text.strip().replace('\n', ' ')
    if len(s) <= max_chars:
        return s
    return s[: max_chars - 3].rsplit(' ', 1)[0] + '...'


def merge_unit_description(existing: Optional[str], new_summary: str) -> str:
    """Merge existing unit description with a new summary.

    Simple concatenation with deduplication of exact sentences. LLM merging
    can replace this later.
    """
    if not existing:
        return new_summary or ""
    if not new_summary:
        return existing

    existing_sentences = {s.strip() for s in existing.split('.') if s.strip()}
    new_sentences = [s.strip() for s in new_summary.split('.') if s.strip()]
    merged = [s for s in (existing.split('.') + new_summary.split('.')) if s.strip()]
    # Remove duplicates preserving order
    result = []
    seen = set()
    for s in merged:
        t = s.strip()
        if not t or t in seen:
            continue
        seen.add(t)
        result.append(t)
    return '. '.join(result).strip() + ('.' if result else '')
