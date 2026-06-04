# ✨ Full Stack Realtime Chat App ✨

Highlights:

- 🌟 Tech stack: MERN + Socket.io + TailwindCSS + Daisy UI
- 🎃 Authentication && Authorization with JWT
- 👾 Real-time messaging with Socket.io
- 🚀 Online user status
- 👌 Global state management with Zustand
- 🐞 Error handling both on the server and on the client
- ⭐ At the end Deployment like a pro for FREE!
- ⏳ And much more!

### Setup .env file

```js
MONGODB_URI=...
PORT=8080
JWT_SECRET=...

CLOUDINARY_CLOUD_NAME=...
CLOUDINARY_API_KEY=...
CLOUDINARY_API_SECRET=...

NODE_ENV=development
```

## Run the app

### Install dependencies

From the repo root, install dependencies for both apps:

```bash
npm install --prefix backend
npm install --prefix frontend
```

### Development (two terminals)

Terminal 1 (backend):

```bash
cd backend
npm run dev
```

Terminal 2 (frontend):

```bash
cd frontend
npm run dev
```

Frontend runs at http://localhost:5173 and the API runs at http://localhost:8080 by default.

### Production build (frontend) + start backend

From the repo root:

```bash
npm run build
npm start
```

The backend serves the built frontend from `frontend/dist` when `NODE_ENV=production`.


