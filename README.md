# YouTube Thumbnail Maker 🎨📺

A full‑stack **YouTube Thumbnail Maker as PIXEL** built with the **MERN stack (MongoDB, Express, React, Node.js)**. This app lets users design eye‑catching YouTube thumbnails directly in the browser using images, text, colors, and layouts, then download or save them.

---

## ✨ Features

* 🖼️ Upload images or choose from templates
* ✏️ Add and customize text (font, size, color, position)
* 🎨 Background colors and overlays
* 🔄 Drag, resize, and layer elements
* 💾 Save thumbnails to database
* ⬇️ Download thumbnails as images (PNG/JPG)
* 🔐 User authentication (login/signup)
* ☁️ Cloud image storage (optional: Cloudinary)

---

## 🛠️ Tech Stack

### Frontend

* React
* React Hooks
* HTML5 Canvas / Fabric.js (or similar)
* Tailwind CSS / CSS / Bootstrap
* Axios

### Backend

* Node.js
* Express.js
* MongoDB
* Mongoose
* JWT Authentication

---

## 📂 Project Structure

```
youtube-thumbnail-maker/
│
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/
│   │   ├── pages/
│   │   ├── services/
│   │   └── App.js
│   └── package.json
│
├── server/                 # Node + Express backend
│   ├── models/
│   ├── routes/
│   ├── controllers/
│   ├── middleware/
│   └── server.js
│
├── .env
├── README.md
└── package.json
```

---

## ⚙️ Installation & Setup

### 1️⃣ Clone the Repository

```bash
git clone https://github.com/your-username/youtube-thumbnail-maker.git
cd youtube-thumbnail-maker
```

### 2️⃣ Backend Setup

```bash
cd server
npm install
```

Create a `.env` file inside `server/`:

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_secret_key
```

Run backend server:

```bash
npm start
```

---

### 3️⃣ Frontend Setup

```bash
cd client
npm install
npm start
```

Frontend runs on: `http://localhost:3000`
Backend runs on: `http://localhost:5000`

---

## 🚀 Usage

1. Register or login
2. Create a new thumbnail
3. Upload image or choose template
4. Add text and customize design
5. Save or download your thumbnail

---

## 🔐 API Endpoints (Sample)

| Method | Route               | Description         |
| ------ | ------------------- | ------------------- |
| POST   | /api/auth/register  | Register user       |
| POST   | /api/auth/login     | Login user          |
| POST   | /api/thumbnails     | Save thumbnail      |
| GET    | /api/thumbnails     | Get user thumbnails |
| DELETE | /api/thumbnails/:id | Delete thumbnail    |

---

## 📸 Screenshots

*Add screenshots of your app here*

---

## 🧠 Future Improvements

* AI‑based thumbnail suggestions
* Pre‑made YouTube niche templates
* Export in multiple resolutions
* Team collaboration
* Dark mode

---

## 🤝 Contributing

Contributions are welcome!

1. Fork the repository
2. Create a new branch
3. Commit your changes
4. Open a pull request

---

## 📄 License

This project is licensed under the **MIT License**.

---

## 🙌 Author

**strictlyManish**
Beginner MERN Developer 🚀

---

⭐ If you like this project, don’t forget to star the repository!
