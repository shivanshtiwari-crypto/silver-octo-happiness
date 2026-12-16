# NOVA AI 0.1

Android-first prototype built with HTML/CSS/JavaScript and Capacitor 8.

## What works in 0.1
- Native Android shell (built by GitHub Actions)
- Chat interface with a clearly labelled local demo responder
- Local chat history using browser storage
- Image/video/audio/vision workspace screens (UI only; generation providers are not connected yet)
- Offline app shell after the app has been opened once

## Important
This build does NOT yet contain a real large language model or image/video generation model.
The chat responder is a local demo, not a trained AI. Image/video screens do not fabricate generated files.
The next milestones connect real models through a secure backend or small on-device models.

## Build an APK on GitHub using an Android phone
1. Create a new PUBLIC GitHub repository named `nova-ai`.
2. Upload the contents of this folder to the repository root. Include the `.github` folder.
3. Open the repository's Actions tab.
4. If prompted, enable GitHub Actions.
5. Select `Build NOVA Android APK` and press `Run workflow`.
6. Wait for the workflow to finish successfully.
7. Open the completed workflow run, scroll to Artifacts, and download `NOVA-AI-debug-apk`.
8. Extract the ZIP and install `app-debug.apk` on your Android phone. Allow installation from your browser/file manager if Android asks.

GitHub Actions minutes are free for public repositories under GitHub's published plan terms. Do not upload passwords, API keys, private data, or signing keys to a public repository.

## Local development
This source can be edited in Acode. For local Capacitor builds, a computer with Node.js, Android Studio and Android SDK is normally required. See https://capacitorjs.com/docs/android.

## App identity
Application ID: `com.novaai.app`
Display name: `NOVA AI`
