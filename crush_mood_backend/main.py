# Load the trained model
from transformers import DistilBertForSequenceClassification, AutoTokenizer
import pickle
import torch 
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel

# Initialize FastAPI app
app = FastAPI(title="Emotion Prediction API")

# Add CORS middleware to allow Next.js frontend to connect
app.add_middleware(
    CORSMiddleware,
    allow_origins=[
        "http://localhost:3000",
        "http://127.0.0.1:3000"
    ],  # Next.js frontend
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

# Load model and tokenizer
model = DistilBertForSequenceClassification.from_pretrained('results/emotion_model/')
tokenizer = AutoTokenizer.from_pretrained('results/emotion_model/')

# Load label encoder
with open('results/label_encoder.pkl', 'rb') as f:
    label_encoder = pickle.load(f)

# Set device
device = torch.device('cuda' if torch.cuda.is_available() else 'cpu')
model.to(device)

# Set model to evaluation mode
model.eval()

# Request model
class TextInput(BaseModel):
    text: str

def predict_emotion(text, model, tokenizer, label_encoder, device):
    """
    Predict emotion from text
    
    Args:
        text (str): Input text to classify
        model: Trained DistilBERT model
        tokenizer: DistilBERT tokenizer
        label_encoder: Label encoder for emotion classes
        device: torch device (cpu/cuda)
    
    Returns:
        dict: Prediction results with emotion, confidence, and all probabilities
    """
    # Set model to evaluation mode
    model.eval()
    
    # Tokenize input
    encoded = tokenizer(
        text,
        padding='max_length',
        truncation=True,
        max_length=128,
        return_tensors='pt'
    )
    
    # Move to device
    input_ids = encoded['input_ids'].to(device)
    attention_mask = encoded['attention_mask'].to(device)
    
    # Get predictions
    with torch.no_grad():
        outputs = model(input_ids=input_ids, attention_mask=attention_mask)
        logits = outputs.logits
        probabilities = torch.softmax(logits, dim=1)
    
    # Get predicted class
    predicted_idx = torch.argmax(probabilities, dim=1).item()
    predicted_emotion = label_encoder.inverse_transform([predicted_idx])[0]
    confidence = probabilities[0][predicted_idx].item()
    
    # Get all emotion probabilities
    all_probs = {
        label_encoder.inverse_transform([i])[0]: prob.item() 
        for i, prob in enumerate(probabilities[0])
    }
    
    return {
        'emotion': predicted_emotion,
        'confidence': confidence,
        'all_probabilities': all_probs
    }

# API Endpoints
@app.get("/")
async def root():
    """Health check endpoint"""
    return {
        "message": "Emotion Prediction API is running!",
        "status": "healthy",
        "model": "DistilBERT"
    }

@app.post("/predict")
async def predict(input_data: TextInput):
    """
    Predict emotion from text
    
    Args:
        input_data: TextInput containing the text to analyze
    
    Returns:
        Prediction results with emotion, confidence, and all probabilities
    """
    if not input_data.text.strip():
        return {
            "error": "Text cannot be empty",
            "emotion": None,
            "confidence": 0.0
        }
    
    try:
        result = predict_emotion(
            text=input_data.text,
            model=model,
            tokenizer=tokenizer,
            label_encoder=label_encoder,
            device=device
        )
        return result
    except Exception as e:
        return {
            "error": str(e),
            "emotion": None,
            "confidence": 0.0
        }

@app.get("/emotions")
async def get_emotions():
    """Get list of available emotions"""
    return {
        "emotions": label_encoder.classes_.tolist()
    }