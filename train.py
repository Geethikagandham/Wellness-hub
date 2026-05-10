# train.py
import json
import random
import nltk
import pickle
from sklearn.feature_extraction.text import CountVectorizer
from sklearn.naive_bayes import MultinomialNB

nltk.download('punkt')

# Load intents
with open("intents.json", "r") as f:
    data = json.load(f)

patterns = []
tags = []
responses = {}

for intent in data["intents"]:
    tag = intent["tag"]
    responses[tag] = intent["responses"]
    for pattern in intent["patterns"]:
        patterns.append(pattern)
        tags.append(tag)

# Vectorize patterns
vectorizer = CountVectorizer(tokenizer=nltk.word_tokenize)
X = vectorizer.fit_transform(patterns)
y = tags

# Train model
model = MultinomialNB()
model.fit(X, y)

# Save models
with open("chatbot_model.pkl", "wb") as f:
    pickle.dump(model, f)
with open("vectorizer.pkl", "wb") as f:
    pickle.dump(vectorizer, f)
with open("responses.pkl", "wb") as f:
    pickle.dump(responses, f)

print("Training completed. Models saved.")