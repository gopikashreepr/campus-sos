# 🚨 Campus SOS Alert System

A web-based emergency alert system designed to help students quickly notify authorities during unsafe situations on campus.

## 🎯 Project Objective

Campus SOS enables students to send emergency alerts and share their location instantly with administrators for rapid response and safety assurance.

## 👩‍💻 Features

✅ Student emergency alert trigger
✅ Real-time alert tracking
✅ Admin dashboard for monitoring alerts
✅ Secure data handling using Firebase
✅ Responsive web interface

## 🛠️ Tech Stack

**Frontend:**

* HTML
* CSS
* JavaScript

**Backend:**

* Python (Flask)

**Database & Services:**

* Firebase Realtime Database

## 📁 Project Structure

```
campus-sos/
│
├── app.py
├── requirements.txt
├── static/
│   ├── admin.js
│   ├── student.js
│   └── styles.css
├── templates/
│   ├── admin.html
│   ├── student.html
│   └── track.html
└── README.md
```

## ⚙️ Installation & Setup

### 1️⃣ Clone the repository

```bash
git clone https://github.com/gopikashreepr/campus-sos.git
cd campus-sos
```

### 2️⃣ Install dependencies

```bash
pip install -r requirements.txt
```

### 3️⃣ Add Firebase key

Place your Firebase service key file:

```
firebase_key.json
```

inside the project root.

⚠️ **Do NOT upload this file to GitHub.**

### 4️⃣ Run the application

```bash
python app.py
```

Open in browser:

```
http://127.0.0.1:5000
```

## 🔒 Security Note

Firebase credentials are excluded using `.gitignore` to protect sensitive data.

## 🚀 Future Enhancements

* Live GPS tracking integration
* SMS & email emergency notifications
* Mobile app version
* Panic button hardware integration
* AI-based threat detection

## 👩‍🎓 Author

**Gopikashree PR**
Final Year AI & Data Science Student

---

⭐ If you found this project useful, consider giving it a star!
