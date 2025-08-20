from flask import Flask
from flask_sqlalchemy import SQLAlchemy
from flask_cors import CORS
from config import Config
from routes.piezas import piezas_bp
from routes.auth import auth_bp
from models import db

app = Flask(__name__)
app.config.from_object(Config)
db.init_app(app)
CORS(app)

# Registro de blueprints
app.register_blueprint(piezas_bp, url_prefix="/api/piezas")
app.register_blueprint(auth_bp, url_prefix="/api/auth")

if __name__ == "__main__":
    with app.app_context():
        db.create_all()
    app.run(debug=True)
