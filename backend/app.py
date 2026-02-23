from flask import Flask, jsonify, request
from flask_cors import CORS
import joblib
import numpy as np

app = Flask(__name__)
CORS(app)

# Load ML model
model = joblib.load("model.pkl")

@app.route("/predict", methods=["POST"])
def predict():
    data = request.json
    
    rainfall = data["rainfall"]
    river_level = data["river_level"]
    humidity = data["humidity"]

    features = np.array([[rainfall, river_level, humidity]])
    probability = model.predict_proba(features)[0][1]

    return jsonify({
        "flood_probability": round(probability * 100, 2),
        "risk": "HIGH" if probability > 0.7 else "MEDIUM" if probability > 0.4 else "LOW"
    })

@app.route("/health")
def health():
    return jsonify({"status": "System Active"})

if __name__ == "__main__":
    app.run(debug=True)


