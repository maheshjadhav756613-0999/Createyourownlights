# Backend — createyourownlights

Simple Express + Mongoose API that exposes /api/experience. Provides seed script to populate MongoDB with the sample content.

Setup

1. Install dependencies from the `backend` folder:

```powershell
cd backend
npm install
```

2. Copy `.env.example` to `.env` and update `MONGO_URI` if needed.

3. Seed the database (optional — this will delete existing experiences):

```powershell
npm run seed
```

4. Start the server in dev mode:

```powershell
npm run dev
```

The API will start on port `4000` (unless you change PORT in `.env`) and expose:

- GET /api/experience — returns all experiences (front-end expects the first item or single object)
- GET /api/experience — returns all experiences (front-end expects the first item or single object)
- GET /api/secondpage — returns second page content (headerLabel, mainHeading, subHeading, painPoints). Both models now support optional textColor and backgroundColor which the frontend will use for page theming.
- GET /api/experience/:id
- POST /api/experience
- PUT /api/experience/:id
- DELETE /api/experience/:id
