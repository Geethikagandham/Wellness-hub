# app.py
from flask import Flask, render_template, request, jsonify
import pickle
import random

app = Flask(__name__)

# Load trained models
with open("chatbot_model.pkl", "rb") as f:
    model = pickle.load(f)
with open("vectorizer.pkl", "rb") as f:
    vectorizer = pickle.load(f)
with open("responses.pkl", "rb") as f:
    responses = pickle.load(f)

@app.route("/")
def home():
    return render_template("index.html")

@app.route("/get", methods=["POST"])
def get_bot_response():
    msg = request.form.get("msg")
    try:
        X = vectorizer.transform([msg])
        tag = model.predict(X)[0]
        # If prediction confidence is low, send unknown
        prob = max(model.predict_proba(X)[0])
        if prob < 0.3:
            tag = "unknown"
        response = random.choice(responses[tag])
        return jsonify({"response": response})
    except Exception as e:
        return jsonify({"response": "Oops! Something went wrong. Try again."})

if __name__ == "__main__":
    app.run(debug=True)