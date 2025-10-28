# TP3 - Express + MongoDB

Mini API REST avec Express et MongoDB (Mongoose).

Pré-requis
- Node.js (>=14)
- MongoDB local (ou configurer MONGO_URI vers un cluster)

Installer les dépendances

cd tp3-node-express-mongo
npm install

Démarrer en dev (avec nodemon)

npm run dev

Ouvrir ensuite http://localhost:3000

API endpoints
- GET /api/tasks
- POST /api/tasks { text }
- PUT /api/tasks/:id { text?, done? }
- DELETE /api/tasks/:id

Files
- `app.js` : serveur Express
- `models/Task.js` : modèle Mongoose
- `routes/tasks.js` : routes API
- `public/` : frontend (index.html, style.css, frontend.js)

