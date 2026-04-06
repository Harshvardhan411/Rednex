from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
from flask_bcrypt import Bcrypt
from flask_login import LoginManager

db = SQLAlchemy()

def create_app():
    app = Flask(__name__)
    app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///rednex.db'

    db.init_app(app)

    migrate = Migrate(app, db)
    bcrypt = Bcrypt(app)

    login_manager = LoginManager()
    login_manager.login_view = 'auth.login'
    login_manager.init_app(app)

    from routes import add_routes
    from models import Users, Medicines, Orders, Addresses, Cart
    add_routes(app,db,bcrypt)
    
    return app 