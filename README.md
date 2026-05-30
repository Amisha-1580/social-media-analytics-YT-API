# 📊 Social Media Analytics Platform (YouTube API)

A full-stack analytics platform that collects and analyzes YouTube channel and video data using the YouTube Data API.

Built with **FastAPI**, **React**, and **YouTube Data API v3**, this project provides insights into channel performance, video statistics, audience engagement, and content trends.

---

## 🚀 Features

### 📺 YouTube Data Analysis

* Fetch channel information
* Retrieve video statistics
* Analyze views, likes, comments, and engagement
* Display channel performance metrics

### 📈 Analytics Dashboard

* Interactive frontend dashboard
* Real-time data visualization
* Clean and responsive UI
* Fast API-powered backend

### 🔒 Secure API Management

* API keys stored using environment variables
* `.env` protected through `.gitignore`
* Production-ready project structure

---

## 🛠️ Tech Stack

### Frontend

* React.js
* Vite
* JavaScript
* CSS

### Backend

* FastAPI
* Python
* Uvicorn
* Python-dotenv

### APIs

* YouTube Data API v3

### Version Control

* Git
* GitHub

---

## 📂 Project Structure

```bash
social-media-analytics/
│
├── backend/
│   ├── main.py
│   ├── data.py
│   ├── .env
│   └── requirements.txt
│
├── frontend/
│   ├── src/
│   ├── public/
│   ├── package.json
│   └── vite.config.js
│
└── .gitignore
```

---

## ⚙️ Installation

### 1️⃣ Clone Repository

```bash
git clone https://github.com/Amisha-1580/social-media-analytics-YT-API.git
cd social-media-analytics
```

---

### 2️⃣ Backend Setup

```bash
cd backend

python -m venv venv

# Windows
venv\Scripts\activate

pip install -r requirements.txt
```

Create a `.env` file:

```env
YOUTUBE_API_KEY=YOUR_API_KEY_HERE
```

Run Backend:

```bash
python -m uvicorn main:app --reload
```

Backend URL:

```bash
http://127.0.0.1:8000
```

---

### 3️⃣ Frontend Setup

```bash
cd frontend

npm install
npm run dev
```

Frontend URL:

```bash
http://localhost:5173
```

---

## 🔑 Environment Variables

Required:

```env
YOUTUBE_API_KEY=YOUR_API_KEY
```

Never upload `.env` to GitHub.

---

## 📸 Screenshots

Add screenshots of:

* Dashboard
* Analytics Charts
* Video Statistics
* Channel Insights

---

## 🌟 Future Enhancements

* Sentiment Analysis
* Trending Video Detection
* AI-powered Insights
* Data Export (CSV/PDF)
* User Authentication
* Multi-platform Analytics (Instagram, X, LinkedIn)

---

## 👩‍💻 Author

**Amisha**

GitHub:
https://github.com/Amisha-1580

---

## 📜 License

This project is developed for learning, portfolio, and educational purposes.
