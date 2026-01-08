
import pickle
import numpy as np
from flask import Flask, request, jsonify
from flask_cors import CORS
import sys

# --- Optimal Ranges Simulation (Used for Analysis) ---
OPTIMAL_RANGES = {
    'rice': {'N': [75, 95], 'P': [35, 60], 'K': [35, 45], 'Temp': [20, 30], 'pH': [5.5, 6.5]},
    'maize': {'N': [70, 90], 'P': [35, 60], 'K': [30, 50], 'Temp': [20, 35], 'pH': [6.0, 7.0]},
    'coffee': {'N': [100, 120], 'P': [25, 40], 'K': [20, 35], 'Temp': [15, 25], 'pH': [6.0, 7.5]},
    'wheat': {'N': [60, 90], 'P': [40, 60], 'K': [20, 40], 'Temp': [10, 25], 'pH': [6.0, 7.5]},
    # Fallback/General Ranges - ENSURE pH and NPK are always present
    'general': {'N': [40, 80], 'P': [40, 60], 'K': [30, 50], 'Temp': [20, 30], 'pH': [6.0, 7.0]}
}

def get_analysis(crop_name, input_data):
    """Provides detailed NPK and pH analysis, and contextual tips with solutions."""
    # Use .get() for safe fallback ranges
    ranges = OPTIMAL_RANGES.get(crop_name, OPTIMAL_RANGES['general'])
    
    fertility_level = []
    prescriptive_tips = []

    # 1. NPK and pH Analysis & Prescriptive Tips
    for nutrient in ['N', 'P', 'K', 'pH']:
        current_value = input_data.get(nutrient)
        
        # Safely get range, defaulting to a very wide range if key is missing
        min_val, max_val = ranges.get(nutrient, [0, 100])
        status = 'Optimal'
        tips_list = []
        
        if current_value is None: continue # Skip if data is missing (shouldn't happen with React validation)

        if nutrient in ['N', 'P', 'K']:
            if current_value < min_val:
                status = 'Low'
                tips_list.append(f"To raise {nutrient}: Apply organic fertilizers or specific supplements (e.g., Urea for N, DAP for P).")
            elif current_value > max_val:
                status = 'High'
                tips_list.append(f"To lower {nutrient}: Use {nutrient}-free fertilizers. Planting cover crops can help absorb excess {nutrient}.")
            else:
                tips_list.append(f"Your {nutrient} level is excellent for {crop_name}. Maintain current organic matter levels.")
        
        elif nutrient == 'pH':
            if current_value < min_val:
                status = 'Low' # Acidic
                tips_list.append(f"pH is Low ({current_value:.1f}): Apply lime (Calcium Carbonate) to raise the pH level towards the optimal range of {min_val}-{max_val}.")
            elif current_value > max_val:
                status = 'High' # Alkaline
                tips_list.append(f"pH is High ({current_value:.1f}): Apply sulfur or specific acidifying fertilizers (like Ammonium Sulfate) to gently lower the pH.")
            else:
                tips_list.append(f"Soil pH is perfect ({current_value:.1f}) for {crop_name}. Monitor regularly to maintain this balance.")
        
        fertility_level.append({
            'nutrient': nutrient,
            'status': status,
            'current': current_value,
            'optimal_min': min_val,
            'optimal_max': max_val,
            'prescriptive_tips': tips_list
        })
        
        if tips_list:
            prescriptive_tips.extend(tips_list)


    # 2. General Tips
    general_tips = [
        f"General Advice: Best recommended crop is {crop_name}. Ensure optimal planting times based on local climate.",
        "Water Management Tip: Check soil moisture regularly. Use drip irrigation if possible to maintain optimal humidity without waterlogging."
    ]
    
    final_tips = general_tips + prescriptive_tips

    return {
        'fertility_level': fertility_level,
        'tips': final_tips,
        'optimal_ranges': ranges
    }


app = Flask(__name__)
CORS(app) 

# --- Load ML Assets ---
try:
    with open('crop_recommender_rf_model.pkl', 'rb') as f:
        MODEL = pickle.load(f)
    with open('crop_recommender_scaler.pkl', 'rb') as f:
        SCALER = pickle.load(f)
    with open('crop_recommender_label_encoder.pkl', 'rb') as f:
        ENCODER = pickle.load(f)
    print("ML assets loaded successfully.")
except FileNotFoundError:
    print("ERROR: PKL files not found. Ensure they are in the 'backend' directory.")
    sys.exit(1)
except Exception as e:
    print(f"ERROR: Failed to load ML assets. Error: {e}")
    sys.exit(1)


@app.route('/predict_crop', methods=['POST'])
def predict():
    try:
        data = request.json
        required_keys = ['N', 'P', 'K', 'temperature', 'humidity', 'ph', 'rainfall']
        
        if not all(key in data for key in required_keys):
             return jsonify({'error': 'Missing one or more required input features.'}), 400

        # --- FIX: Explicitly cast all received data to float ---
        input_data = {key: float(data[key]) for key in required_keys}
        
        # 1. Gather features and scale
        features = np.array([[
            input_data['N'], input_data['P'], input_data['K'], input_data['temperature'], 
            input_data['humidity'], input_data['ph'], input_data['rainfall']
        ]])
        scaled_features = SCALER.transform(features)

      
        probabilities = MODEL.predict_proba(scaled_features)[0]

        # 3. Get the indices of the top 9 probabilities
        top_9_indices = np.argsort(probabilities)[-9:][::-1]
        best_crop_index = top_9_indices[0]
        best_crop_name = ENCODER.inverse_transform([best_crop_index])[0]

        # 4. Format top recommendations
        top_recommendations = []
        for index in top_9_indices:
            crop_name = ENCODER.inverse_transform([index])[0]
            confidence = probabilities[index]
            
            top_recommendations.append({
                'crop': crop_name,
                'confidence': f"{confidence * 100:.2f}%",
                'value': confidence * 100 
            })

       
        analysis = get_analysis(best_crop_name, input_data)

        # 6. Return the combined result
        return jsonify({
            'recommendations': top_recommendations,
            'analysis': analysis
        })

    except Exception as e:
      
        import traceback
        traceback.print_exc()
        return jsonify({'error': str(e), 'message': 'Internal Server Error during prediction. Check server console for details.'}), 500

if __name__ == '__main__':
    app.run(debug=True, port=5000)