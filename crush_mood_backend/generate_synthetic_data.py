from schema import EmotionDataset, EmotionText
from google import genai
from google.genai.types import GenerateContentConfig
import os
from dotenv import load_dotenv
import json
import time
import random

load_dotenv()

api_key = os.getenv("GOOGLE_API_KEY")

client = genai.Client(api_key=api_key)


def generate_emotion_batch(batch_size: int = 100) -> list[EmotionText]:
    """
    Generate one batch of emotion-labeled messages using Gemini.
    Each batch produces roughly `batch_size` samples distributed across labels.
    """
    prompt = f"""
    Generate {batch_size} short, realistic text messages between two people in a relationship.
    Each message should be labeled with one of these emotions:
    ["Upset", "Neutral", "Happy", "Flirty"]

    - Make the messages natural, with emotional cues, tone changes, and emojis sometimes.
    - Keep a balance between all 4 labels.
    - Output JSON format:
    Example:
    {{
        "messages": [
            {{"text": "I can’t believe you forgot again.", "label": "Upset"}},
            {{"text": "Hope you had lunch!", "label": "Neutral"}},
            {{"text": "You made my day 💛", "label": "Happy"}},
            {{"text": "You looked extra cute today 😳", "label": "Flirty"}}
        ]
    }}
    """

    config = GenerateContentConfig(
        response_mime_type="application/json",
        response_schema=EmotionDataset,
    )

    response = client.models.generate_content(
        model="gemini-2.0-flash",  # fast structured model
        contents=prompt,
        config=config,
    )

    data = response.parsed
    return data.messages


def generate_large_emotion_dataset(total_samples: int = 2500, batch_size: int = 100):
    """
    Generates a large emotion classification dataset in batches.
    """
    all_messages = []
    total_batches = (total_samples + batch_size - 1) // batch_size

    for i in range(total_batches):
        print(f"🌀 Generating batch {i+1}/{total_batches} ...")
        try:
            messages = generate_emotion_batch(batch_size)
            all_messages.extend(messages)
            print(f"✅ Batch {i+1} generated ({len(messages)} messages)")
        except Exception as e:
            print(f"❌ Error on batch {i+1}: {e}")
        
        # Be gentle to the API (avoid rate limits)
        time.sleep(random.uniform(1.5, 3.0))

    dataset = EmotionDataset(messages=all_messages)

    # Save combined dataset
    with open("synthetic_emotion_dataset_large.json", "w") as f:
        json.dump(dataset.dict(), f, indent=2)

    print(f"\n🎯 Total dataset size: {len(dataset.messages)} messages")
    print("💾 Saved to synthetic_emotion_dataset_large.json")

    return dataset


if __name__ == "__main__":
    dataset = generate_large_emotion_dataset(total_samples=3000, batch_size=150)
