
## Portfolio AI chat
- `supabase/functions/portfolio-chat/knowledge.ts` is a generated snapshot of the resume PDF and case study pages; regenerate it when that content changes, since the assistant answers only from it.
- The chat edge function is public (verify_jwt=false) and streams Responses SSE from `openai/gpt-6.1-sol` and ends replies with a `<<<SUGGESTIONS>>>` block of 3 lines that the widget renders as buttons; the widget in `ChatWidget.tsx` parses `response.output_text.delta` events.
- Keep chat presentation in `ChatWidget.tsx`: a viewport-height right-side panel with a multiline composer, so layout changes do not alter answer generation.

## Legacy URLs
- Keep `public/Sandalow_Resume.pdf` byte-identical to `public/Resume_Sandalow.pdf` when the resume changes; PDF requests bypass SPA fallback, so the legacy address needs its own static file.
