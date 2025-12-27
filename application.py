import numpy as np
from flask import Flask, request, jsonify
from tensorflow.keras.models import load_model
from tensorflow.keras.preprocessing import image
from PIL import Image
import io
from flask_cors import CORS
import tensorflow as tf
import os

application = Flask(__name__)
CORS(application)

print("Loading model...")
MODEL_PATH = 'skin_disease_model_final.h5' 

custom_objects = {
    'RandomHeight': tf.keras.layers.RandomHeight,
    'RandomWidth': tf.keras.layers.RandomWidth
}

model = None
if os.path.exists(MODEL_PATH):
    with tf.keras.utils.custom_object_scope(custom_objects):
        model = load_model(MODEL_PATH)
    print("Model loaded successfully!")
else:
    print(f"Error: Model file not found at {MODEL_PATH}")

CLASS_NAMES = [
    'Ba Cellulitis', 
    'Ba Impetigo', 
    'Fu Athlete Foot', 
    'Fu Nail Fungus', 
    'Fu Ringworm', 
    'Unknown',         
    'Vi Chickenpox', 
    'Vi Shingles'
]

DISEASE_ADVICE = {
    'Ba Cellulitis': "Cellulitis is a bacterial infection. Keep the area clean and elevated. Consult a doctor immediately for antibiotics.",
    'Ba Impetigo': "Impetigo is highly contagious. Wash gently with soap and water. Apply prescribed antibiotic ointment.",
    'Fu Athlete Foot': "Keep feet dry and clean. Change socks daily. Use over-the-counter antifungal creams.",
    'Fu Nail Fungus': "Keep nails short and dry. Use antifungal nail lacquer or creams.",
    'Fu Ringworm': "Keep the affected area clean and dry. Apply over-the-counter antifungal cream. Wash bedding in hot water.",
    'Vi Chickenpox': "Highly contagious viral infection. Rest and stay hydrated. Use calamine lotion. Isolate to prevent spreading.",
    'Vi Shingles': "Caused by the varicella-zoster virus. Keep the rash covered. Consult a doctor within 72 hours.",
    'Unknown': "The uploaded image does not match the specific skin diseases in our database. It might be a healthy skin area, a non-medical object, or a condition not covered by this model. Please consult a dermatologist for a proper diagnosis."
}

def prepare_image(img_bytes):
    img = Image.open(io.BytesIO(img_bytes)).convert('RGB')
    img = img.resize((224, 224))
    img_array = image.img_to_array(img)
    img_array = img_array / 255.0
    img_array = np.expand_dims(img_array, axis=0)
    return img_array

@application.route('/', methods=['GET'])
def home():
    return jsonify({"message": "Skin Disease Prediction API is Running!"})

@application.route('/predict', methods=['POST'])
def predict():
    if 'file' not in request.files:
        return jsonify({'error': 'No file part'}), 400

    file = request.files['file']

    try:
        if model is None:
             return jsonify({'error': 'Model not loaded'}), 500

        processed_image = prepare_image(file.read())
        prediction = model.predict(processed_image)
        predicted_class_index = np.argmax(prediction[0])
        confidence_score = float(np.max(prediction[0]))
        
        predicted_class_name = CLASS_NAMES[predicted_class_index]

        if confidence_score < 0.60:
            final_class = "Unknown"
            advice = DISEASE_ADVICE['Unknown']
            confidence_msg = f"{confidence_score:.2f} (Low Confidence)"
        elif predicted_class_name == 'Unknown':
            final_class = "Unknown"
            advice = DISEASE_ADVICE['Unknown']
            confidence_msg = f"{confidence_score:.2f}"
            
        else:
            final_class = predicted_class_name
            advice = DISEASE_ADVICE.get(final_class, "Please consult a dermatologist.")
            confidence_msg = f"{confidence_score:.2f}"

        result = {
            'condition': final_class,
            'confidence': confidence_msg,
            'advice': advice,
            'raw_predictions': prediction[0].tolist()
        }
        return jsonify(result)

    except Exception as e:
        return jsonify({'error': str(e)}), 500

if __name__ == '__main__':
    application.run(host='0.0.0.0', port=8000, debug=True)