A full-stack **Google Drive–like web application** built using the **MERN stack**.
Users can **register, log in, upload files, view files, and delete files securely**.

This project was built as a **full-stack learning project / internship-ready application**.

---

## 🚀 Features

* 🔐 User Authentication (Register / Login / Logout)
* 📤 File Upload using **Multer**
* 📂 View uploaded files
* 🗑 Delete files
* 🔒 JWT-based protected routes
* ⏳ Upload loading indicator
* 🎨 Clean and responsive UI
* 🌐 REST API backend

---

## 🛠 Tech Stack

### Frontend

* React
* Axios
* React Router DOM
* CSS (custom styling)

### Backend

* Node.js
* Express.js
* MongoDB + Mongoose
* Multer (file upload)
* JSON Web Token (JWT)
* bcrypt
* dotenv

---

## 📂 Project Structure

```
google-drive-clone/
│
├── backend/
│   ├── config/
│   ├── controllers/
│   ├── middleware/
│   ├── models/
│   ├── routes/
│   ├── uploads/
│   ├── server.js
│   └── .env
│
├── frontend/
│   ├── src/
│   │   ├── api/
│   │   ├── pages/
│   │   ├── App.js
│   │   └── index.js
│   └── package.json
│
└── README.md
```

---

## ⚙️ Environment Variables

Create a `.env` file inside the **backend** folder:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

---

## ▶️ Running the Project Locally

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/google-drive-clone.git
cd google-drive-clone
```

---

### 2️⃣ Start Backend

```bash
cd backend
npm install
npm run dev
```

Backend runs at:
👉 **[http://localhost:5000](http://localhost:5000)**

---

### 3️⃣ Start Frontend

```bash
cd frontend
npm install
npm start
```

Frontend runs at:
👉 **[http://localhost:3000](http://localhost:3000)**

---

## 🔐 Authentication Flow

1. User registers
2. User logs in
3. Backend sends JWT token
4. Token stored in `localStorage`
5. Protected routes verify token
6. Logout clears token

---

## 📤 File Upload Flow

* User selects a file
* File is sent using `FormData`
* Multer stores the file in `/uploads`
* File metadata saved in MongoDB
* User can view or delete files

---

## 🖥 Pages

* Login Page
* Register Page
* Drive Dashboard
* File Upload Section
* File List (View / Delete)
* Logout Button

---

## 🚀 Deployment

* **Frontend:** Vercel
* **Backend:** Render
* **Database:** MongoDB Atlas

---

## 🔮 Future Improvements

* 📁 Folder support
* 🔍 File search
* 📊 File size & type display
* 🌙 Dark mode
* 👥 File sharing

---

## 👨‍💻 Author

**Your Name**
GitHub: [https://github.com/your-username](https://github.com/your-username)
LinkedIn: [https://linkedin.com/in/your-profile](https://linkedin.com/in/your-profile)

---

