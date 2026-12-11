# BharatLipi — OCR-integrated website

This project connects the existing React website to the Module 3 FastAPI backend with the Module 1+2 OCR workflow.

## Start the Colab backend first

1. Open `BharatLipi_Module3_OCR_Integrated.ipynb` in Google Colab.
2. Run all cells from top to bottom. Drive is mounted read/write and the notebook verifies the existing 1,199-record database; it does not re-import or overwrite those records.
3. The OCR setup installs Tesseract and its `san` (Sanskrit) and `Devanagari` script data, plus Python packages.
4. Copy the HTTPS URL printed by the ngrok cell.

## Configure this website

Open `.env.local` in the website root and set:

```env
VITE_API_BASE_URL=https://YOUR-CURRENT-NGROK-URL
```

Do not add a trailing slash. Restart the Vite server after changing this file.

## Run locally

```powershell
npm install
npm run dev
```

Open the exact Local URL printed by Vite (the configured project port is normally `8443`). Keep Colab and the ngrok tunnel running while using the website.

## Upload workflow

The Upload page accepts multiple image files, a multi-page PDF, or a ZIP bundle containing images/PDFs. Current limits: 50 MB per file, 100 MB per job, 100 pages per job. After upload, the Processing page polls the backend job status and shows real stages/progress. Every successful page is saved under `MyDrive/BharatLipi/Module3/uploads/` and registered in the existing SQLite database with a new `UPL-...` ID. Existing `BL-...` records are not overwritten.

## Exact OCR implementation source

The uploaded Module 1+2 notebook does not contain custom model training or a custom checkpoint. Its OCR cell invokes Tesseract with `lang="san+Devanagari"` and `config="--psm 6"`, after grayscale + Fast Non-Local Means denoising. This integration keeps those OCR settings and ports its `correct_sanskrit_ocr_text()` function. It also saves Module 1's enhanced grayscale and binary images using the dataset preprocessing parameters, for the website's viewer.

The current OCR profile is targeted to Sanskrit text in Devanagari script. It does not automatically identify arbitrary Indian scripts, and extracted text should be manually verified.
