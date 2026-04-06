import base64
from app import create_app, db
from models import Medicines

def update_medicine_image(medicine_id, image_path):
    """
    Updates the image of a medicine in the database.
    :param medicine_id: The ID (mid) of the medicine to update.
    :param image_path: The local file path to the new image.
    """
    app = create_app()
    with app.app_context():
        # Find the medicine by ID
        medicine = Medicines.query.filter_by(mid=medicine_id).first()
        
        if not medicine:
            print(f"Error: Medicine with ID {medicine_id} not found.")
            return

        try:
            # Read the image file as binary
            with open(image_path, "rb") as image_file:
                binary_data = image_file.read()
                
            # Update the image field
            medicine.image = binary_data
            db.session.commit()
            print(f"Successfully updated image for: {medicine.name}")
            
        except FileNotFoundError:
            print(f"Error: File not found at {image_path}")
        except Exception as e:
            db.session.rollback()
            print(f"An error occurred: {e}")

if __name__ == "__main__":
    # update_medicine_image(5, r"C:\Users\Kushal\Desktop\Rednex\client\src\images\aceclo.avif")
    pass
