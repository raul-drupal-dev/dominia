from typing import List

def compute_dummy_embedding(texts: List[str]) -> List[bytes]:
    """Placeholder embedding: returns fixed-length bytes per text. Replace with real API calls."""
    results = []
    for t in texts:
        # deterministic placeholder: length + first/last bytes
        b = (str(len(t)) + ":" + (t[:16] + t[-16:])).encode("utf-8")
        results.append(b)
    return results
