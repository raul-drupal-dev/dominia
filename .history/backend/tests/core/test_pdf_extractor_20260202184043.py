from app.services.extractors.pdfplumber_extractor import PDFPlumberExtractor


def test_pdfplumber_extractor_returns_list_or_error():
    ex = PDFPlumberExtractor()
    # If pdfplumber is not installed or file invalid, extractor returns a list with a message
    res = ex.extract("/dev/null")
    assert isinstance(res, list)
