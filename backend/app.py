from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import pandas as pd
import numpy as np
import os

app = Flask(__name__)
CORS(app) # Enable CORS for all routes

# Load the model and scaler
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
model_path = os.path.join(BASE_DIR, 'gradient_boosting_model.pkl')
scaler_path = os.path.join(BASE_DIR, 'scaler.pkl')

try:
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    print("Model and Scaler loaded successfully.")
except Exception as e:
    print(f"Error loading model or scaler: {e}")

@app.route('/predict', methods=['POST'])
def predict():
    try:
        data = request.get_json()
        
        # Expected features in correct order
        feature_names = [
            'age', 'gender', 'height', 'weight', 'ap_hi', 'ap_lo', 
            'cholesterol', 'gluc', 'smoke', 'alco', 'active'
        ]
        
        features = []
        for name in feature_names:
            if name not in data:
                return jsonify({'error': f'Missing feature: {name}'}), 400
            features.append(float(data[name]))
        
        # Age validation
        age = float(data['age'])
        if age < 1 or age > 100:
            return jsonify({'error': 'Age must be between 1 and 100.'}), 400
            
        # Convert to DataFrame for scaling
        features_df = pd.DataFrame([features], columns=feature_names)
        
        # Scale features
        scaled_features = scaler.transform(features_df)
        
        # Predict
        prediction = model.predict(scaled_features)
        probability = model.predict_proba(scaled_features)[0][1]
        
        result = "Presence of Disease" if int(prediction[0]) == 1 else "No Disease Detected"
        
        return jsonify({
            'prediction': result,
            'probability': round(float(probability) * 100, 2),
            'status': int(prediction[0])
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)
