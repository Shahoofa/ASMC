# cPanel Deployment Guide — ASMC Website

## What You Have
- ✅ `asmc-deploy.zip` — ready to upload (396KB, contains built app)
- ✅ `app.cjs` — Node.js startup file  
- ✅ `package.prod.json` — production dependencies only

---

## Step-by-Step cPanel Deployment

### STEP 1 — Upload the ZIP

1. Log in to **cPanel**
2. Go to **File Manager**
3. Navigate to your Node app folder (e.g., `new.asmc-bmq.ae` or `public_html`)
4. Click **Upload** → upload `asmc-deploy.zip`
5. After upload, right-click the ZIP → **Extract** → extract into the same folder
6. You should now see: `dist/`, `app.cjs`, `package.prod.json` in that folder

### STEP 2 — Rename package.prod.json

In File Manager, rename `package.prod.json` → `package.json`  
(This replaces any old package.json — it has only what's needed to run)

### STEP 3 — Set Up the Node.js App in cPanel

1. Go to **cPanel → Setup Node.js App** (or "Node.js Selector")
2. If you have an existing app, click **Edit** — otherwise click **Create Application**
3. Set these values:

| Field | Value |
|-------|-------|
| Node.js version | **19** (or 20 if available) |
| Application mode | **Production** |
| Application root | `/home/YOUR_USERNAME/new.asmc-bmq.ae` (your app folder) |
| Application URL | `new.asmc-bmq.ae` or your domain |
| Application startup file | `app.cjs` |

4. Click **Save**

### STEP 4 — Install Dependencies

1. Still in the Node.js App settings, look for button **"Run NPM Install"** or **"NPM Install"**
2. Click it — this installs `node_modules/` on the server
3. Wait for it to finish (may take 1–2 minutes)

> ⚠️ If there is no NPM Install button, use the cPanel Terminal:
> ```
> cd ~/new.asmc-bmq.ae && npm install --omit=dev
> ```

### STEP 5 — Restart the App

1. Click **Restart** in the Node.js App settings
2. Wait 10–15 seconds

### STEP 6 — Test

Open your browser and go to: `https://new.asmc-bmq.ae`  
You should see the ASMC website loading.

---

## If It Still Shows 503 / Error

### Check the App Logs

In cPanel Terminal (or SSH):
```bash
cd ~/new.asmc-bmq.ae
node app.cjs
```
This will print any error directly. Common issues:

| Error | Fix |
|-------|-----|
| `Cannot find module './dist/server/server.js'` | The `dist/` folder wasn't extracted properly. Re-extract ZIP. |
| `Cannot find module 'srvx'` | Run `npm install` again |
| `address already in use` | App is already running. Click Stop then Start in cPanel. |
| `SyntaxError` or `ERR_REQUIRE_ESM` | Make sure startup file is `app.cjs` (not `app.js`) |

### Check PORT

cPanel usually sets `PORT` environment variable automatically. Our `app.cjs` reads `process.env.PORT` so this is handled.

---

## Files Uploaded Summary

```
your-app-folder/
├── dist/
│   ├── client/        ← browser JS/CSS
│   ├── server/        ← server-side renderer
│   └── tanstack_start_app/
├── app.cjs            ← startup file (set this in cPanel)
└── package.json       ← (renamed from package.prod.json)
```

After `npm install`, `node_modules/` will appear automatically.

---

## Environment Variables (Optional)

In cPanel Node.js App settings → Environment Variables, you can add:

| Key | Value |
|-----|-------|
| `NODE_ENV` | `production` |
| `HOST` | `0.0.0.0` |

---

## Re-deploying After Code Changes

1. Run `npm run build` locally
2. Delete old `dist/` in cPanel File Manager
3. ZIP and re-upload just the new `dist/` folder
4. Restart the Node.js app in cPanel

That's it — no need to re-upload `node_modules/` or `app.cjs` unless they changed.
