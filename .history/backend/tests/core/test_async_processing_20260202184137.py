from app.workers.document_processor import process_document


def test_process_document_returns_report():
    report = process_document("/dev/null")
    assert isinstance(report, dict)
    assert "chunks" in report
