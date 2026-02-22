from flask import jsonify
from flask_cors import CORS
# from flask_login import login_required

def add_routes(app):

    cors = CORS(app,origins="*")

    @app.route('/api')
    def api():
        return jsonify(
            {
                "products": [
                    {
                    "id": 1,
                    "name": 'Paracetamol 650mg',
                    "type": 'Tablet',
                    "use": 'Fever, mild pain',
                    "price": 25,
                    "stock": 120,
                    "inStock": True,
                    },
                    {
                    "id": 2,
                    "name": 'Vitamin D3 60k IU',
                    "type": 'Capsule',
                    "use": 'Bone health, deficiency',
                    "price": 40,
                    "stock": 18,
                    "inStock": True,
                    },
                    {
                    "id": 3,
                    "name": 'Cough syrup 100ml',
                    "type": 'Syrup',
                    "use": 'Dry / wet cough relief',
                    "price": 90,
                    "stock": 45,
                    "inStock": True,
                    },
                    {
                    "id": 4,
                    "name": 'Insulin pens',
                    "type": 'Injection',
                    "use": 'Diabetes management',
                    "price": 520,
                    "stock": 0,
                    "inStock": False,
                    },
                    ]
            }
        )