import httpx
import os
from dotenv import load_dotenv

load_dotenv()

OCR_API_KEY=os.getenv("OCR_API_KEY")
OCR_API_URL="https://api.ocr.space/parse/image"



async def extract_text(file_bytes: bytes, filename: str):

    files = {
        "file": (filename, file_bytes)
    }

    data = {
        "apikey": OCR_API_KEY,
        "language": "eng",
        "isOverlayRequired": "false",
        "OCREngine": "2",
    }

    async with httpx.AsyncClient(timeout=60) as client:

        response = await client.post(
            OCR_API_URL,
            files=files,
            data=data
        )

    print("OCR STATUS:", response.status_code)
    print("OCR RESPONSE:", response.text)

    result = response.json()

    if result.get("IsErroredOnProcessing"):
        return f"OCR Error: {result.get('ErrorMessage')}"

    parsed_results = result.get("ParsedResults", [])

    if not parsed_results:
        return "No text detected"

    return "\n".join(
        item.get("ParsedText", "")
        for item in parsed_results
    )