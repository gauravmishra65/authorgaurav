-- PREPARED ONLY. Do not execute until the author approves live data changes.
-- Backup: backups/phase-01-books-before.json
-- No release dates are changed. The public app computes status from release_date.
BEGIN;
DO $phase01$
DECLARE affected integer;
BEGIN
  UPDATE public.authorgaurav_books SET tagline = '“सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।”'
  WHERE id = '8f5d4f77-43fe-41fa-b810-5e00e99968ff' AND tagline = '"सच धीमी घड़ी पर चलता है। झूठ तेज़ रफ़्तार पर।")' AND updated_at = '2026-08-08 12:18:30.510861+00'::timestamptz;
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'Hindi quotation changed since checkpoint; review before applying'; END IF;
  UPDATE public.authorgaurav_books SET status = 'published'
  WHERE id = 'fae3614b-ba09-4b23-a636-e98f12eedcb5' AND status = 'upcoming' AND release_date = '2026-11-12' AND updated_at = '2026-07-16 13:41:02.457063+00'::timestamptz;
  GET DIAGNOSTICS affected = ROW_COUNT;
  IF affected <> 1 THEN RAISE EXCEPTION 'English Zero Account changed since checkpoint; review before applying'; END IF;
END $phase01$;
COMMIT;
