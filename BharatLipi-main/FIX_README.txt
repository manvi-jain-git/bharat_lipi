BharatLipi - focused runtime fix

ROOT CAUSE
The Upload page referenced an undeclared variable named `sourceLanguage` while rendering the list of translation languages. Opening the Upload page therefore threw a JavaScript ReferenceError and could leave the React app blank.

FIX
Both copies of src/pages/Upload.tsx now define SOURCE_LANGUAGE = 'san_Deva' and use it consistently for the language filter and the processing request.

WHICH FOLDER TO RUN
The GitHub Actions workflow at .github/workflows/deploy.yml runs npm ci and npm run build from the repository root. Run local commands from this same root folder (the folder containing package.json and vite.config.ts), not from the nested website folder.

COMMANDS
npm ci
npm run dev
npm run build

ENVIRONMENT
No .env.local files are included in this ZIP. Keep your existing local .env.local file; do not overwrite it. The UI can render without a backend URL, but upload/OCR/translation operations require a currently running backend and a valid VITE_API_BASE_URL.
