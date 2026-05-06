# Deploy to Vercel — Step-by-Step (German + English)

> ⚠️ **Important:** Rename the folder so it has **no spaces, no special characters** before uploading.
> ✅ Good: `marthashof-website` &nbsp;&nbsp;❌ Bad: `Marthashof-BLUMEN · FLORISTIK`

---

## Method 1 — Drag-and-drop (the easiest, no GitHub)

1. Go to https://vercel.com/new
2. Click **"deploy a Template"** → scroll down → choose **"Other / Empty / No framework"**.
   *Or* click **"Import Project"** → **"Browse all templates"** → **"Static"**.
3. **Drag the `marthashof-website` folder** straight into the upload area.
   *(Make sure it contains `index.html` directly inside — not a folder within a folder.)*
4. On the next screen — **leave everything blank**:
   - Framework Preset: **Other**
   - Build Command: *(leave empty)* or `echo no-build`
   - Output Directory: *(leave empty)* or `./`
   - Install Command: *(leave empty)* or `echo no-install`
5. Click **Deploy**. Done.

---

## Method 2 — GitHub repo

1. Create a new GitHub repository, e.g. `marthashof-website`.
2. Upload **only the contents** of the `website/` folder (not the folder itself):
   ```
   index.html
   css/
   js/
   images/
   vercel.json
   package.json
   README.md
   ```
3. On https://vercel.com/new → import that repo.
4. **Override** the auto-detected settings (very important):
   - Framework Preset → **Other**
   - Build Command → **leave blank** (or click "Override" and set to: `echo no-build`)
   - Output Directory → **leave blank** (or set to: `.`)
   - Install Command → **leave blank** (or set to: `echo no-install`)
5. Deploy.

---

## Why does Vercel try `yarn build`?

Vercel auto-detects Node.js projects whenever it sees common patterns. Your account
also seems to have `yarn build` set as a default in Project Settings.

We added three files to neutralise that:

| File           | Purpose                                                              |
|----------------|----------------------------------------------------------------------|
| `vercel.json`  | Tells Vercel: no install, no build, just publish the folder          |
| `package.json` | Provides a harmless `build` script that just echoes & exits with 0  |
| `.vercelignore`| Excludes README, ZIP and other non-deployable files                  |

If Vercel **still** tries to build with yarn:

1. Open your Vercel project → **Settings** → **Build & Development Settings**
2. Click **Override** next to “Build Command” and set it to: `echo done`
3. Click **Override** next to “Install Command” and set it to: `echo skip`
4. Click **Override** next to “Output Directory” and set it to: `./`
5. Save → redeploy.

---

## Custom domain (optional)

Once deployed:

1. Vercel → Project → **Domains**
2. Add e.g. `marthashof.de` and follow the DNS-records instructions.

---

## Alternative hosts (no Vercel headaches)

This is a **pure static site** — it works on any of these in seconds:

| Host                | How                                                         |
|---------------------|-------------------------------------------------------------|
| **Netlify**         | Drag the folder onto https://app.netlify.com/drop           |
| **Cloudflare Pages**| Connect repo or drag-upload at https://pages.cloudflare.com |
| **GitHub Pages**    | Push to repo → Settings → Pages → enable                    |
| **AWS S3**          | See the section in `README.md`                              |
| **Plain FTP**       | Upload all files into the public web root                   |

---

## Need to test locally before uploading?

```bash
cd marthashof-website
python3 -m http.server 3000
# open http://localhost:3000
```
