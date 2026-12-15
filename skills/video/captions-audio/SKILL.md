---
name: captions-audio
description: Produce accurate multilingual subtitles and clear, rights-compliant audio mixes for video projects.
---

# Captions and Audio

## Inputs
Spoken languages/dialects, speakers, approved transcript or source audio, terminology, target audience, delivery format, rights, and platform requirements.

## Workflow
1. Identify language, dialect, speaker count, names, terminology, and whether verbatim transcription or translation is required.
2. Record the transcription path (human, local model, or cloud service) and its privacy, accuracy, and cost implications.
3. Preserve original wording unless translation or rewriting is requested; mark uncertain speech and overlapping speakers for review.
4. Review transcript against the source audio before timing. Do not treat ASR output as verified.
5. Create SRT/VTT with sequential indices, valid non-overlapping timestamps, readable line lengths, speaker labels where useful, and safe margins.
6. Check spelling, punctuation, terminology, line breaks, reading speed, gaps, overlaps, and synchronization against the actual audio.
7. Mix dialogue clearly above music/effects; measure peaks and loudness, check clipping, channel balance, mono compatibility, and noise.
8. Inspect captions and audio in the final rendered export on target devices and aspect ratios.
9. Require a human listening review for intelligibility, pronunciation, clipping, abrupt edits, and sync whenever the output is intended for real publication.
10. Record the reviewer, audio version, findings, corrections, and retest status; mark unlistened audio as NOT_VERIFIED.

## Output contract
SRT/VTT or caption plan, language notes, transcription provenance, audio mix settings, human-review notes, and final verification report.

## Quality and safety gate
ASR is a draft, not proof. Do not claim sync, intelligibility, or mix quality without listening to the source and rendered export. Use only authorized audio and preserve uncertainty where speech cannot be resolved.
