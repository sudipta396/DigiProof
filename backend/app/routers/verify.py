from fastapi import APIRouter,File,UploadFile,Form


from app.services.ocr import extract_text

router=APIRouter(
    prefix="/document",
    tags=["verification"]
)



@router.post("/verify")
async def verify_document(
    card_name: str=Form(...),
    image: UploadFile = File(...)
):

    image_bytes = await image.read()



    image_text = await extract_text(
        image_bytes,
        image.filename
    )

    return {
        "card_name": card_name,
        "filename": image.filename,
        "image_text":image_text
    }