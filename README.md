# ResumeSage AI

This is a Next.js project bootstrapped with Firebase Studio, creating an AI-powered resume analyzer and job role recommender.

## Getting Started

First, install the dependencies:
```bash
npm install
```

Next, set up your environment variables. Create a `.env.local` file in the root of the project and add your Google Gemini API key:
```
GOOGLE_API_KEY="YOUR_API_KEY_HERE"
```

Finally, run the development server:

```bash
npm run dev
```

Open [http://localhost:9002](http://localhost:9002) with your browser to see the result.

## How it works

1.  **Upload Resume**: The user uploads a resume in PDF, DOCX, or TXT format.
2.  **Server Action**: A Next.js Server Action handles the file, extracts the text content using `pdf-parse` or `mammoth`.
3.  **AI Analysis**: The extracted text is sent to three parallel Genkit flows powered by the Google Gemini API to analyze content, check for ATS optimization, and recommend jobs.
4.  **Display Results**: The structured JSON response from the AI is displayed on the frontend in a clean, user-friendly interface built with shadcn/ui and Tailwind CSS.
