# House Price Prediction

This project predicts house prices based on different property features using a machine learning model built with XGBoost.  
The goal was to create a simple, accurate system that anyone can use through a clean web interface.

## Project Overview

The app has two parts:

1. A Flask backend that loads the trained model and predicts prices based on input features.
2. A frontend built with HTML, CSS, and JavaScript that provides a user-friendly form to enter property details.

## How It Works

- The model takes 13 input features such as area, bedrooms, bathrooms, stories, parking, and furnishing status.
- These values are sent from the frontend to the backend API.
- The backend uses the trained XGBoost model to calculate the estimated house price and sends it back to the frontend.
- The result is then displayed clearly on the screen.

## Folder Structure

```

HousePricePrediction/
│
├── backend/
│ ├── app.py
│ ├── model.pkl
│ ├── requirements.txt
│
├── frontend/
│ ├── index.html
│ ├── style.css
│ ├── script.js
│
├── Housing_Final.ipynb
├── README.md

```

## How to Run Locally

### Step 1. Clone the repository

```

git clone [https://github.com/](https://github.com/)<your-username>/HousePricePrediction.git
cd HousePricePrediction

```

### Step 2. Run the backend

```

cd backend
pip install -r requirements.txt
python app.py

```

This will start the Flask server on `http://127.0.0.1:5000`.

### Step 3. Open the frontend

Go to the `frontend` folder and open `index.html` in your browser.
Enter the property details and click **Predict Price** to get the estimated value.

## Technologies Used

- Python
- Flask
- XGBoost
- scikit-learn
- HTML, CSS, JavaScript

## About the Model

The XGBoost regression model was trained using the dataset processed in `Housing_Final.ipynb`.
It uses 13 features to predict the price of a house based on given inputs.

## Future Improvements

- Add data visualization for better insights.
- Include user authentication to save predictions.
- Deploy the backend online using Render or similar platforms.

## Author

Developed by Ram Deshpande
Student and Machine Learning Enthusiast

```

```
