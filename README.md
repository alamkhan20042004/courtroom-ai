# Courtroom AI — Night Docket

An interactive trial game for practicing evidence analysis and defending a conclusion. The Last Login and The Midnight Ruby each contain seven scenes, two witnesses and four exhibits. The student plays the defense lawyer. The cases are fictional.

## Deploy without a local server

See START_HERE.txt for the GitHub and Vercel walkthrough. This edition needs the Vercel Node function and a server-side GEMINI_API_KEY. Opening index.html directly or publishing only the public folder will not enable cloud AI.

## How it works

1. The player inspects photographs and records, questions witnesses and selects two exhibits.
2. A typed question calls the witness role through POST /api/trial. The server supplies only that witness’s statements and asks for a short first-person reply. Suggested questions use the prepared record.
3. The prosecutor receives the defense argument, the most recent four exchanges, up to three testimony excerpts per witness and the filed exhibit IDs. The server adds the matching case facts and asks for a new counterargument.
4. After closing, the judge reviews the defense and suggests a stronger sentence. The judge’s feedback is separate from the reproducible game score. Observation earns 10 points, questioning both witnesses earns 20, selecting evidence earns 40 and the closing choice earns 30.
5. The game labels responses. Gemini API means a model response was received. Evidence engine and Topic match indicate local rules. If AI coaching is unavailable, the game still shows the score and offers a retry.

## Code map

- public/index.html, trial.css and game.js contain the interface, scenes, local rules, audio, transitions and API calls.
- api/trial.js validates the request and calls Gemini 3.1 Flash-Lite using the Google REST generateContent endpoint. It reads the key only on the server.
- lib/records.js contains the server case records. Keep them aligned with the browser case data when editing.
- public includes the WebP illustrations, MP3 tracks, fonts and font licenses.
- tests contains the case checks, endpoint tests and simulations for both missions.
- vercel.json specifies the public directory and function timeout.

## Testing and limitations

Run npm test using Node 22 or 24. No third-party packages are required. Tests mock Google responses and simulate UI elements. They do not certify a live model response. Confirm on the final deployment with Test Gemini, both custom question boxes, the transcript and the feedback card.

Only enter fictional text. Questions, selected evidence and recent dialogue may be sent to Google. Treat model output as a suggestion and check it against the exhibits. The API is public. The 15-requests-per-minute IP throttle is per warm server instance, not a global quota. Use a separate free-tier project without billing to avoid paid usage. Do not commit credentials. Recheck current quotas before the demonstration.

Developed with assistance from OpenAI Codex. This package contains a game, not legal advice.
