from flask import Flask
from .routes import api_routes
from flask_cors import CORS

def create_app():
    app = Flask(__name__)
    # Enable CORS for all routes
    CORS(app) 
    app.config.from_object("app.config.Config")

    # Register routes
    app.register_blueprint(api_routes)

    return app
