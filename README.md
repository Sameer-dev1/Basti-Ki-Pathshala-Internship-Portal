
# 🌐 Intern/Volunteer Registration Web App

This is a simple full-stack web application for managing Intern/Volunteer registrations, built for **Basti Ki Pathshala Foundation**. It includes:

- A **Home Page**
- A **Registration Form** for Interns/Volunteers
- An **Admin View** to see all applicants

---

## 🔧 Tech Stack

- **Frontend**: React (Vite)
- **Backend**: Python (Flask)
- **Database**: SQLite
- **Communication**: REST API with JSON
- **Styling**: Basic custom CSS


## 📁 Project Structure

project/
├── backend/
│   ├── app.py              # Flask API
│   ├── requirements.txt    # Python dependencies
│   └── database.db         # SQLite database (auto-generated)
├── frontend/
│   ├── src/
│   │   ├── pages/          # Home, Register, Admin pages
│   │   ├── styles.css      # Basic styling
│   │   ├── App.jsx         # React router setup
│   │   └── main.jsx        # React entry point
│   └── package.json        # Frontend dependencies


## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/intern-volunteer-app.git
cd intern-volunteer-app
````

---

### 2. Backend Setup (Flask)

```bash
cd backend
python -m venv venv
source venv/bin/activate  # On Windows: venv\Scripts\activate
pip install -r requirements.txt
python app.py
```

> ✅ The Flask backend will run on `http://localhost:5000`


### 3. Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

> ✅ The React frontend will run on `http://localhost:5173`

## 🧪 Features

* ✅ Home page with welcome message
* ✅ Registration form (Name, Email, WhatsApp, Role)
* ✅ Admin panel showing a table of all applicants
* ✅ Data stored in SQLite DB
* ✅ Clean and responsive UI with basic CSS


## 📃 License

This project is for educational and non-commercial use by Basti Ki Pathshala Foundation.
Feel free to fork and adapt it for similar NGO or volunteer management projects.

## 🤝 Contributing

Pull requests are welcome. If you have suggestions or bug fixes, feel free to open an issue or PR.



## ✨ Author

Made with ❤️ by [Sameer Kumar Singh](mailto:sameerkumarsingh56@gmail.com)

```


