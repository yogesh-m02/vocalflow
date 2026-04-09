# VocalFlow

A lightweight macOS menu bar app that lets you dictate into any text field — anywhere on your Mac — using a hold-to-record hotkey.

Hold a key → speak → release → text appears at your cursor.

---

## 🆕 Windows Adaptation & Extra Features

This project has been extended with additional functionality to support development and testing in a Windows environment.

### ✅ Added Features

* Deepgram API connectivity check
* Grok (Groq) API connectivity check
* Node.js-based script for API validation (`checkBalances.js`)
* Config-based API key management (`config.js`)

> ⚠️ Note: Deepgram and Grok do not provide public balance APIs.
> Instead, project details (Deepgram) and API responses (Grok) are used to verify connectivity.

---

## How it works

1. Hold the configured hotkey (e.g. Right Option)
2. Speak
3. Release — the transcript is injected at your cursor via simulated paste

Audio is streamed in real-time to [Deepgram](https://deepgram.com) for transcription. Optionally, the raw transcript is passed through [Groq](https://groq.com) for spelling correction, grammar correction, code-mix transliteration, or translation before injection.

---

## Features

* **Hold-to-record hotkey** — configurable: Right Option, Left Option, Right/Left Command, or Fn
* **Real-time streaming ASR** — powered by Deepgram's WebSocket API
* **Post-processing via Groq LLM**

  * Spelling correction
  * Grammar correction
  * Code-mix transliteration
  * Translation
* **Works in any app** — text is injected via simulated Cmd+V
* **Menu bar app** — minimal footprint
* **Secure API key storage (macOS Keychain)**

---

## 🛠️ Windows Setup (Added)

Since the original app is macOS-specific, the following Node.js script is provided for Windows:

### 1. Create config file

```javascript
module.exports = {
  deepgramApiKey: "YOUR_DEEPGRAM_API_KEY",
  grokApiKey: "YOUR_GROK_API_KEY",
};
```

---

### 2. Install dependencies

```bash
npm init -y
npm install axios
```

---

### 3. Run API check

```bash
node checkBalances.js
```

---

### 📊 Sample Output

```
🚀 Script started...
➡️ Checking Deepgram...
✅ Deepgram API Connected

➡️ Checking Grok...
✅ Grok API Connected
Response: How can I assist you today?

🎉 Script finished
```

---

## Requirements

* macOS 13 Ventura or later (for original app)
* Node.js (for Windows adaptation)
* Deepgram API key
* Groq API key

---

## Installation (Pre-built)

Download the latest `VocalFlow.app.zip` from the Releases page, unzip it, and move it to `/Applications`.

Run:

```bash
xattr -dr com.apple.quarantine /Applications/VocalFlow.app
```

---

## Build & Run (macOS)

```bash
./build.sh
open VocalFlow.app
```

---

## Project Structure

```
Sources/VocalFlow/
├── main.swift
├── AppDelegate.swift
├── AppState.swift
├── HotkeyManager.swift
├── AudioEngine.swift
├── DeepgramService.swift
├── GroqService.swift
├── TextInjector.swift
├── MenuBarController.swift
├── SettingsView.swift
├── PermissionsManager.swift
└── KeychainService.swift
```

---

## 📂 Additional Files (Added)

```
vocalflow/
├── config.js
├── checkBalances.js
├── package.json
```

---

## 🎯 Purpose of Enhancement

* Demonstrate API integration skills
* Enable cross-platform testing
* Provide backend validation for Deepgram and Grok
* Improve project usability for non-macOS users

---

## Contributing

Pull requests are welcome. For significant changes, open an issue first.

---

## License

MIT
