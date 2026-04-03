# 🚀 Smart Job Portal System (AI-Based Job Matching)

## 🧠 Overview

Smart Job Portal is a full-stack web application that connects job seekers and recruiters with an **AI-based job matching system**.

It allows users to create profiles, upload resumes, and get personalized job recommendations based on skills and experience.

---

## 🎯 Features

### 👤 Job Seeker

* Register/Login (JWT Authentication)
* Create Profile (Skills, Education, Experience)
* Upload Resume (PDF)
* Apply for Jobs
* AI-based Job Recommendations

### 🏢 Recruiter

* Post Job Openings
* View Applicants
* Filter Candidates
* Accept/Reject Applications

### 🧠 Smart Matching System

* Skill Matching
* Experience Matching
* Keyword-based Filtering

### 📊 Admin Panel

* Manage Users & Recruiters
* View Analytics
* Remove Fake Jobs/Users

---

## 🛠️ Tech Stack

### Frontend

* React.js
* React Router
* Axios
* Tailwind CSS / Bootstrap

### Backend

* Spring Boot
* Spring Security (JWT)
* REST APIs
* Lombok

### Database

* MongoDB Atlas

---

## 📁 Project Structure

```
smart-job-portal/
├── frontend/
├── backend/
```

---

## ⚙️ Installation & Setup

### 🔹 Clone Repository

```bash
git clone https://github.com/your-username/smart-job-portal.git
cd smart-job-portal
```

---

### 🔹 Backend Setup (Spring Boot)

```bash
cd backend
```

Update `application.properties`:

```
spring.data.mongodb.uri=YOUR_MONGODB_ATLAS_URI
jwt.secret=YOUR_SECRET_KEY
```

Run:

```bash
mvn spring-boot:run
```

---

### 🔹 Frontend Setup (React)

```bash
cd frontend
npm install
npm run dev
```

---

## 🔐 Authentication

* JWT-based authentication
* Role-based access (Admin / Recruiter / User)

---

## 🧠 AI Matching Logic

* Matches jobs based on:

  * Skills similarity
  * Experience level
  * Keywords

---

## 📸 Screenshots (Optional)

Add screenshots in `/docs` folder.

---

## 🌐 Future Enhancements

* Resume Parsing (NLP)
* Real-time Notifications
* AI Resume Ranking
* Chat System

---

## 🤝 Contributing

Pull requests are welcome.

---

## 📜 License

This project is licensed under the MIT License.

---

## 👨‍💻 Author

Karan G
