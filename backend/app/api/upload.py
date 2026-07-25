from fastapi import APIRouter, UploadFile, File, HTTPException
import pdfplumber
from docx import Document

router = APIRouter()


@router.post("/upload")
async def upload_file(file: UploadFile = File(...)):

    text = ""

    # ---------- PDF ----------
    if file.filename.endswith(".pdf"):

        with pdfplumber.open(file.file) as pdf:

            for page in pdf.pages:
                page_text = page.extract_text()

                if page_text:
                    text += page_text + "\n"

    # ---------- DOCX ----------
    elif file.filename.endswith(".docx"):

        doc = Document(file.file)

        for para in doc.paragraphs:
            text += para.text + "\n"

    # ---------- TXT ----------
    elif file.filename.endswith(".txt"):

        text = (await file.read()).decode("utf-8")

    else:

        raise HTTPException(
            status_code=400,
            detail="Unsupported file format"
        )

    return {
        "text": text
    }