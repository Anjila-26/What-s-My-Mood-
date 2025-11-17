# Emotion Prediction API Backend

FastAPI backend for emotion prediction using DistilBERT model.

## Setup

1. **Install dependencies**:
```bash
pip install -r requirements.txt
```

2. **Run the server**:
```bash
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000`

## API Endpoints

### `GET /`
Health check endpoint
```json
{
  "message": "Emotion Prediction API is running!",
  "status": "healthy",
  "model": "DistilBERT"
}
```

### `POST /predict`
Predict emotion from text

**Request:**
```json
{
  "text": "I am so happy today!"
}
```

**Response:**
```json
{
  "emotion": "joy",
  "confidence": 0.95,
  "all_probabilities": {
    "joy": 0.95,
    "sadness": 0.02,
    "anger": 0.01,
    "fear": 0.01,
    "love": 0.01
  }
}
```

### `GET /emotions`
Get list of available emotions

**Response:**
```json
{
  "emotions": ["joy", "sadness", "anger", "fear", "love", "surprise"]
}
```

## CORS Configuration

The API is configured to accept requests from:
- `http://localhost:3000` (Next.js frontend)

## Testing

Test the API:
```bash
# Health check
curl http://localhost:8000/

# Predict emotion
curl -X POST http://localhost:8000/predict \
  -H "Content-Type: application/json" \
  -d '{"text":"I am feeling great today!"}'

# Get emotions list
curl http://localhost:8000/emotions
```
