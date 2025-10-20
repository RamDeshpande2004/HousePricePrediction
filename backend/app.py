from flask import Flask, request, jsonify
import pickle
import numpy as np
from flask_cors import CORS

app = Flask(__name__)
CORS(app)

model = pickle.load(open('model.pkl', 'rb'))

@app.route('/predict', methods=['POST'])
def predict():
    data = request.get_json()

    features = [
        data['area'], data['bedrooms'], data['bathrooms'], data['stories'],
        data['mainroad'], data['guestroom'], data['basement'],
        data['hotwaterheating'], data['airconditioning'], data['parking'],
        data['prefarea'], data['furnishing_semi'], data['furnishing_unfurnished']
    ]

    prediction = model.predict([np.array(features)])[0]
    return jsonify({'predicted_price': round(float(prediction), 2)})

if __name__ == '__main__':
    app.run(debug=True)
