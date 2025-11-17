# 🎮 Full Stack Emotion Prediction Game

## Setup Instructions

### Backend Setup (FastAPI)

1. **Navigate to backend folder**:
```bash
cd day18_backend
```

2. **Install dependencies**:
```bash
pip install -r requirements.txt
```

3. **Start the backend server**:
```bash
uvicorn main:app --reload --port 8000
```

Backend will run at: `http://localhost:8000`

### Frontend Setup (Next.js)

1. **Navigate to frontend folder** (in a new terminal):
```bash
cd day18
```

2. **Install dependencies** (if not already done):
```bash
npm install
```

3. **Start the development server**:
```bash
npm run dev
```

Frontend will run at: `http://localhost:3000`

## 🎮 How to Play

1. **Move Character**: Use A/D or ← → keys
2. **Jump**: Press SPACE
3. **Hit the START Button**: Jump and collide with the red START button in the center
4. **Enter Text**: Type your text in the input field
5. **Predict**: Click the PREDICT button to get emotion analysis!

## 🎯 Features

- ✅ Character walking animation
- ✅ Jump physics
- ✅ Mario-style button hit effect with sound
- ✅ Real-time emotion prediction using DistilBERT
- ✅ Beautiful pixel art UI
- ✅ FastAPI backend with CORS support
- ✅ Next.js frontend

## 📁 Project Structure

```
day18/                      # Frontend (Next.js)
├── app/
│   ├── page.tsx           # Main game component
│   ├── globals.css
│   └── layout.tsx
├── public/
│   ├── character/         # Character sprites
│   ├── env/              # Background & buttons
│   └── sound/            # Sound effects
└── package.json

day18_backend/             # Backend (FastAPI)
├── main.py               # API endpoints
├── requirements.txt
└── results/              # Model files
    ├── emotion_model/
    └── label_encoder.pkl
```

## 🔌 API Endpoints

- `GET /` - Health check
- `POST /predict` - Predict emotion from text
- `GET /emotions` - Get list of available emotions

## 🐛 Troubleshooting

### Backend not connecting?
- Make sure backend is running on port 8000
- Check if `results/emotion_model/` and `results/label_encoder.pkl` exist

### CORS errors?
- Ensure frontend is running on port 3000
- Check CORS settings in `main.py`

### Sound not playing?
- Add `jump-up.mp3` to `public/sound/`
- Check browser console for errors

---

**Enjoy the game! 🎮✨**
