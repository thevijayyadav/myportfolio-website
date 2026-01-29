from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)  # Allows your HTML website to talk to this Python script

# --- DATABASE SETUP ---
def init_db():
    try:
        conn = sqlite3.connect('portfolio.db')
        cursor = conn.cursor()
        # Create a table for contacts if it doesn't exist
        cursor.execute('''
            CREATE TABLE IF NOT EXISTS contacts (
                id INTEGER PRIMARY KEY AUTOINCREMENT,
                name TEXT NOT NULL,
                email TEXT NOT NULL,
                message TEXT NOT NULL
            )
        ''')
        conn.commit()
        conn.close()
        print("✅ Database initialized successfully.")
    except Exception as e:
        print(f"❌ Database Error: {e}")

# Run database setup immediately
init_db()

# --- ROUTES ---

@app.route('/')
def home():
    return "Python Backend is Running! You can now use the Contact Form."

@app.route('/submit_contact', methods=['POST'])
def submit_contact():
    try:
        # 1. Get data from the HTML form
        data = request.get_json()
        
        name = data.get('name')
        email = data.get('email')
        message = data.get('message')

        # 2. Validate data
        if not name or not email or not message:
            return jsonify({"status": "error", "message": "All fields are required"}), 400

        # 3. Save to SQLite Database
        conn = sqlite3.connect('portfolio.db')
        cursor = conn.cursor()
        cursor.execute("INSERT INTO contacts (name, email, message) VALUES (?, ?, ?)", (name, email, message))
        conn.commit()
        conn.close()

        print(f"📩 New Message from: {name}")
        return jsonify({"status": "success", "message": "Message saved to database!"}), 200

    except Exception as e:
        print(f"❌ Error: {e}")
        return jsonify({"status": "error", "message": str(e)}), 500

if __name__ == '__main__':
    print("🚀 Server starting... Open your HTML file now.")
    app.run(debug=True, port=5000)