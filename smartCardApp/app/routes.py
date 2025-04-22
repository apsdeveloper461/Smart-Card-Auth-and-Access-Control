from flask import Blueprint, jsonify, request, session
import binascii, os
from Crypto.PublicKey import RSA

import mysql.connector

api_routes = Blueprint("api", __name__)

def connect_to_database():
    try:
        conn = mysql.connector.connect(
            host="localhost",  # Replace with your MySQL server host
            user="root",  # Replace with your MySQL username
            password="password",  # Replace with your MySQL password
            database="SmartCardApp"  # Replace with your database name
        )
        return conn
    except mysql.connector.Error as err:
        raise Exception(f"Error connecting to the database: {err}")
# Function to retrieve RSA keys from the database
def get_rsa_keys(username):
    conn = connect_to_database()
    cursor = conn.cursor()

    cursor.execute("SELECT rsa_public_key, rsa_private_key FROM user_cards WHERE username = %s", (username,))
    result = cursor.fetchone()
    public_key_data, private_key_data = result if result else (None, None)

    conn.close()

    if public_key_data and private_key_data:
        public_key = RSA.import_key(public_key_data)
        private_key = RSA.import_key(private_key_data)
        return public_key, private_key
    else:
        print("Error: Keys not found for the user.")
        return None, None

@api_routes.route("/api/hello", methods=["GET"])
def hello():
    return jsonify({"message": "Hello from Flask backend!"})

@api_routes.route('/api/authenticate', methods=['POST'])
def authenticate():
    try:
        data = request.json
        username = data['username']
        password = data['password']
        # print(username,password)  # Debugging line to check incoming data

        conn = connect_to_database()
        cursor = conn.cursor()
        cursor.execute(
            "SELECT COUNT(*) FROM user_cards WHERE username = %s AND password = %s", 
            (username, password)
        )
        result = cursor.fetchone()
        # print(type(result[0]),result[0]>=0)
        conn.close()

        if result and result[0] > 0:
            challenge = binascii.hexlify(os.urandom(16)).decode()
            session['challenge'] = challenge
            return jsonify({"status": "OK", "challenge": challenge})
        else:
            return jsonify({"status": "Unauthorized", "message": "Invalid username or password"}), 401

    except Exception as e:
        return jsonify({'status': 'Internal Server Error', 'message': str(e)}), 500

@api_routes.route('/api/encrypt', methods=['POST'])
def encrypt():
    try:
        data = request.json
        username = data['username']
        message = data['message']

        public_key, _ = get_rsa_keys(username)
        if not public_key:
            return jsonify({"status": "Error", "message": "Public key not found for the user"}), 404

        encrypted_message = public_key.encrypt(message.encode(), None)[0]
        encrypted_hex = binascii.hexlify(encrypted_message).decode()

        return jsonify({"status": "OK", "encrypted_message": encrypted_hex})

    except Exception as e:
        return jsonify({'status': 'Internal Server Error', 'message': str(e)}), 500

@api_routes.route('/api/decrypt', methods=['POST'])
def decrypt():
    try:
        data = request.json
        username = data['username']
        encrypted_message_hex = data['encrypted_message']

        _, private_key = get_rsa_keys(username)
        if not private_key:
            return jsonify({"status": "Error", "message": "Private key not found for the user"}), 404

        encrypted_message = binascii.unhexlify(encrypted_message_hex)
        decrypted_message = private_key.decrypt(encrypted_message).decode()

        return jsonify({"status": "OK", "decrypted_message": decrypted_message})

    except Exception as e:
        return jsonify({'status': 'Internal Server Error', 'message': str(e)}), 500
