from flask import Flask, request, jsonify
import joblib
import numpy as np
import os

# 1. Initialize App
app = Flask(__name__)

# 2. Load Model & Scaler from your specific folder
base_path = r"C:\Users\dnens\Desktop\MLLAB\Project\t3"
model_path = os.path.join(base_path, 'gradient_boosting_model.pkl')
scaler_path = os.path.join(base_path, 'scaler.pkl')

print(f"Loading files from: {base_path}...")
try:
    model = joblib.load(model_path)
    scaler = joblib.load(scaler_path)
    print("✅ Model and Scaler loaded successfully!")
except Exception as e:
    print(f"❌ Error loading files: {e}")

@app.route('/')
def home():
    return "Cardio Prediction API is Running!"

@app.route('/predict', methods=['POST'])
def predict():
    try:
        # Get data
        data = request.get_json()
        if 'features' not in data:
            return jsonify({'error': 'No features provided'}), 400
        
        # Preprocess
        features = np.array(data['features']).reshape(1, -1)
        features_scaled = scaler.transform(features)
        
        # Predict
        prediction = model.predict(features_scaled)[0]
        prob = model.predict_proba(features_scaled)[0][1]
        
        return jsonify({
            'prediction': int(prediction),
            'probability': float(prob),
            'status': 'Disease Detected' if prediction == 1 else 'Healthy'
        })

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    # Run on port 5000
    app.run(debug=True, port=5000)