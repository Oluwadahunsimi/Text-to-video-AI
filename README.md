# Veo Studio Demo

A React application for generating videos using Google's Veo model, now with a custom Football Banter Animation generator!

## Features

### 🎬 Video Generation
- Generate sample videos from text prompts (no API key required)
- Multiple video formats and resolutions
- Retry and extend functionality

### ⚽ Football Banter Animation
- **Custom animated video generator** based on your script
- 5 scenes following your exact storyline:
  1. **Liverpool Fans Defeated** - David and John in red jerseys, sad expressions
  2. **John Switches Teams** - John reveals PSG jersey, David shocked
  3. **Nosa's Revenge** - Arsenal fan Nosa laughs and mocks them
  4. **Man U Celebration** - Ife and Terminator dance in Man U jerseys
  5. **Joseph's Smirk** - Barcelona fan Joseph watches with a smug expression

### 🎨 Animation Features
- **Cartoon-style characters** with team jerseys and expressions
- **Interactive controls** - Play, Pause, Reset
- **Audio effects** - Sad trombone, dramatic gasps, cheering, meme music
- **Video recording** - Export your animation as a WebM video file
- **Real-time progress** - Visual progress bar and scene indicators

## How to Use

1. **Start the app**: `npm run dev`
2. **Generate Football Animation**: Click the "⚽ Generate Football Banter Animation" button
3. **Control playback**: Use Play/Pause/Reset buttons
4. **Record video**: Click "Record Video" to start recording, "Stop Recording" to download
5. **Export**: The video will automatically download as `football-banter-animation.webm`

## Technical Details

- Built with React + TypeScript
- Canvas-based 2D animation system
- Web Audio API for sound effects
- MediaRecorder API for video export
- No external dependencies for animation

## Run Locally

**Prerequisites:** Node.js

1. Install dependencies: `npm install`
2. Run the app: `npm run dev`
3. Open http://localhost:3000 in your browser
