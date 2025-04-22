from flask import Blueprint, jsonify

api_routes = Blueprint("api", __name__)

@api_routes.route("/api/hello", methods=["GET"])
def hello():
    return jsonify({"message": "Hello from Flask backend!"})
