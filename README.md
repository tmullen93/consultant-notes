# ConsultantNotes

Voice note capture browser extension for Salesforce consultants.

## Quick Start

1. Open Chrome and go to `chrome://extensions/`
2. Enable **Developer mode** (toggle in top right)
3. Click **Load unpacked**
4. Select the `consultant-notes` folder
5. Click the extension icon in your toolbar to use it

## How to Use

1. Click the ConsultantNotes icon in your browser toolbar
2. Type or speak your note
3. Add a tag like `#acme-integration` or `#client-alpha`
4. Click Save — the note downloads as a `.docx` file

## Set Up OneDrive Sync

1. Install the OneDrive desktop app
2. Move the default save location or configure OneDrive to sync `~/ConsultantNotes/`
3. Notes automatically appear in your OneDrive
4. Microsoft Copilot 365 will index them within 24 hours

## Project Structure

```
consultant-notes/
  manifest.json      # Chrome extension manifest
  popup.html         # Extension popup UI
  src/
    popup.js         # Popup logic (voice, save)
  docs/
    plans/           # Design documents
  assets/
    icon*.png        # Extension icons
```

## Limitations (Phase 1)

- Notes save as `.txt` files (renamed to `.docx`) — you can open them in Word
- No automatic Confluence publish yet
- No AI summarization yet

## What's Next (Phases 2-3)

- AI-powered search and summarization via Copilot 365
- Confluence publish button
- Real `.docx` generation with proper formatting
