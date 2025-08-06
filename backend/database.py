from flask import Flask, request, jsonify
from flask_cors import CORS
import sqlite3

app = Flask(__name__)
CORS(app)

# Initialize DB
def init_db():
    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    c.execute('''CREATE TABLE IF NOT EXISTS applicants (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        name TEXT,
        email TEXT,
        whatsapp TEXT,
        role TEXT
    )''')
    conn.commit()
    conn.close()

init_db()

@app.route('/api/register', methods=['POST'])
def register():
    data = request.get_json()
    name = data.get('name')
    email = data.get('email')
    whatsapp = data.get('whatsapp')
    role = data.get('role')

    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    c.execute("INSERT INTO applicants (name, email, whatsapp, role) VALUES (?, ?, ?, ?)",
              (name, email, whatsapp, role))
    conn.commit()
    conn.close()

    return jsonify({"message": "Registration successful"}), 201

@app.route('/api/applicants', methods=['GET'])
def get_applicants():
    conn = sqlite3.connect('database.db')
    c = conn.cursor()
    c.execute("SELECT * FROM applicants")
    rows = c.fetchall()
    conn.close()

    applicants = [
        {"id": row[0], "name": row[1], "email": row[2], "whatsapp": row[3], "role": row[4]}
        for row in rows
    ]
    return jsonify(applicants)

if __name__ == '__main__':
    app.run(debug=True)
