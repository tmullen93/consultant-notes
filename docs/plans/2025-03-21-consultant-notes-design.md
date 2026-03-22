# ConsultantNotes — Design Document

**Date:** 2025-03-21
**Status:** Approved

## Overview

A browser extension that lets Salesforce consultants capture voice notes in under 60 seconds while working. Notes are saved as `.docx` files locally, synced to OneDrive, and become searchable via Microsoft Copilot 365.

## Problem Statement

Consultants lack time and energy to document integrations, client onboarding steps, and learned quirks. The result is repeated research, forgotten solutions, and inability to share knowledge efficiently with clients and colleagues.

## Solution

A floating toolbar extension that lets consultants narrate observations mid-work. No context switching, no formatting friction. Notes auto-organize and sync to the cloud.

## Use Cases

1. **Client onboarding documentation** — Document sandbox access, OAuth quirks, API keys, and first-time setup steps while doing the actual work
2. **Third-party integration notes** — Capture auth patterns, gotchas, and API quirks for tools like Workato, MuleSoft, or custom integrations
3. **Client GitHub onboarding** — Record context about a client's repo structure, branching conventions, and deployment process
4. **Knowledge sharing** — AI-assisted summaries that can be shared with colleagues or clients

## How It Works

### Capture Flow

1. User clicks extension icon or presses global shortcut
2. Small popup appears with microphone button and tag field
3. User taps mic and speaks observation/note
4. Chrome Web Speech API transcribes in real-time
5. User adds optional tag (e.g., `#acme-integration`, `#client-alpha`)
6. User hits save — note saved as `.docx` to local folder
7. OneDrive sync pushes file to cloud

### File Organization

```
~/ConsultantNotes/
  2025-03-21/
    sandbox-auth-acme.docx
    oauth-quirks-workato.docx
  clients/
    alpha-inc/
      github-onboarding.docx
      first-week-notes.docx
  integrations/
    acme-sandbox.docx
    workato-connector.docx
```

Tags become folder paths. Date provides temporal organization.

### Retrieval & Output

- **Search:** Microsoft Copilot 365 indexes OneDrive automatically — ask "what did I learn about Acme sandbox auth?" and get results
- **Generate summaries:** Select notes in the extension → click "Generate Summary" → AI writes clean bullet points for email or Confluence
- **Publish to Confluence:** Select notes → click "Publish to Confluence" → choose space and page → content lands as a formatted page

## Architecture

| Layer | Technology |
|---|---|
| Extension | Chrome Extension (Manifest V3) |
| Voice transcription | Chrome Web Speech API (built-in) |
| File storage | Local `.docx` files |
| Cloud sync | OneDrive desktop sync |
| Search | Microsoft Copilot 365 (OneDrive integration) |
| AI summarization | Phase 2 — Copilot 365 API or Azure OpenAI |
| Confluence publish | Phase 3 — Atlassian REST API |

## Phases

### Phase 1 — MVP (Capture)

- Extension popup with mic button and text input
- Chrome Web Speech API transcription
- Save as `.docx` to local folder (`~/ConsultantNotes/`)
- Tag field with hashtag-based folder organization
- Manual OneDrive sync via OneDrive desktop app

### Phase 2 — Search & Summarize

- Copilot 365 search via OneDrive index
- AI summarization button (generates bullet summary from selected notes)
- Tag autocomplete from existing tags

### Phase 3 — Confluence Publish

- OneDrive-to-Confluence sync via Atlassian REST API
- Page template support (client onboarding, integration doc, etc.)
- Selective publish (choose which notes to include)

## Out of Scope

- Separate web app or database
- Real-time multi-user collaboration
- Salesforce-native integration
- Complex tagging or taxonomy system
- Pre-processing or formatting notes before save
- Mobile companion app

## Technical Notes

### Chrome Web Speech API

- Uses browser's built-in speech recognition
- No external service or API key required
- Supports punctuation and capitalization
- Works offline in most cases
- Privacy-friendly — audio stays on local machine

### Microsoft Graph (Future)

When ready for Phase 2-3, register an app in Azure AD with:
- `Files.ReadWrite` permission for OneDrive
- `CopilotRead` or search API access
- Atlassian API token for Confluence publish

### OneDrive Sync

- Install OneDrive desktop app
- Point sync to `~/ConsultantNotes/`
- All notes automatically appear in OneDrive
- Copilot 365 indexes them without additional setup

## Success Metrics

- Can capture a note in under 60 seconds from any window
- Notes are searchable via Copilot 365 within 24 hours of capture
- At least 3 notes captured per week during initial usage period
- Notes are used to answer at least 1 question from a colleague or client
