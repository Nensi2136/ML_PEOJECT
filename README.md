# Cardiovascular Disease Prediction System

A machine learning application that predicts cardiovascular disease risk using patient health data.

## Overview

This project uses a gradient boosting model trained on cardiovascular health data to predict disease risk. The system consists of:

- **Backend**: Flask API serving ML predictions
- **Frontend**: React web interface for user interaction
- **ML Models**: Trained models for cardiovascular disease prediction

## Features

- Real-time disease risk prediction
- User-friendly web interface
- Data visualization and analytics
- RESTful API for predictions

## Project Structure

```
ML_PEOJECT/
├── backend/                 # Flask API and ML models
│   ├── app.py              # Main Flask application
│   ├── cardio_train.csv    # Training dataset
│   └── *.pkl              # Trained models and scalers
├── frontend/               # React web application
│   ├── src/               # React source code
│   └── package.json       # Frontend dependencies
└── *.ipynb               # Jupyter notebooks for ML development
```

## Getting Started

### Backend Setup
1. Navigate to `backend/` directory
2. Install Flask dependencies
3. Run the Flask application

### Frontend Setup
1. Navigate to `frontend/` directory
2. Install dependencies with `npm install`
3. Start development server with `npm run dev`

## Technologies Used

- **Backend**: Flask, scikit-learn, pandas
- **Frontend**: React, Vite, Recharts
- **Machine Learning**: Gradient Boosting, Logistic Regression
- **Data Visualization**: Matplotlib, Recharts

## Dataset

The project uses a cardiovascular disease dataset with features including:
- Age, gender, height, weight
- Blood pressure measurements
- Cholesterol and glucose levels
- Lifestyle factors

## Model Performance

The system uses trained gradient boosting models with preprocessing scalers for accurate predictions.
