# 3D Viewer API

## File storage (deploy)

All uploaded GLB/GLTF files are stored **inside this server package**:

```
server/uploads/           ← user uploads (dynamic)
server/uploads/library/   ← manifest (+ optional GLB copies for API)
```

- Served at: `GET /uploads/<filename>`
- MongoDB stores metadata only (`uploadedmodels`, `viewersettings`).

When deploying the backend alone (Render, Railway, VPS), deploy the `server/` folder and ensure `uploads/` is on a **persistent disk/volume** so uploads survive restarts.

Frontend demo catalog GLBs are bundled in `client/public/models/library/` (separate static deploy).

## Env

Copy `.env.example` → `.env`:

- `MONGODB_URI`
- `PORT` (default 5000)
- `CLIENT_URL` (frontend URL for CORS)
- `PUBLIC_API_URL` (optional, for absolute URLs in production)