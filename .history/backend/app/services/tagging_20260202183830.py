from typing import List


def extract_tags_from_text(text: str, max_tags: int = 20) -> List[str]:
    """Placeholder tag extraction.

    This function returns up to `max_tags` simple concept-like tokens
    extracted from `text`. Replace with LLM-based extraction later.
    """
    if not text:
        return []

    # Very simple heuristic: take unique words longer than 4 chars,
    # preserve order and limit by max_tags.
    seen = set()
    tags: List[str] = []
    for token in text.replace('\n', ' ').split():
        w = token.strip('.,;:()[]"\'"').lower()
        if len(w) < 5:
            continue
        if w in seen:
            continue
        seen.add(w)
        tags.append(w)
        if len(tags) >= max_tags:
            break
    return tags
