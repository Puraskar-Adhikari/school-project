Shree Nawaratna Secondary School — Deployment Guide

This guide explains easy ways to share your website publicly so friends (including on Facebook) can open it on their phones.

1) Quick: Netlify Drop (instant public HTTPS URL)
- Go to: https://app.netlify.com/drop
- Drag the entire `c:\html` folder (or a ZIP of it) into the drop area.
- Netlify automatically deploys and gives you a public HTTPS URL.
- Copy that URL and paste it into Facebook — replace `REPLACE_WITH_PUBLIC_URL` in `structure.html` meta tags with the Netlify URL so previews show the school image.

2) GitHub Pages (free + version control)
Prereqs: Git installed, GitHub account.

PowerShell quick commands (run inside `c:\html`):
```powershell
cd C:\html
git init
git add .
git commit -m "Initial site"
# create a repo on GitHub via the website and note the HTTPS repo URL
git remote add origin https://github.com/yourname/repo-name.git
git branch -M main
git push -u origin main
```
Then in GitHub: Repository → Settings → Pages → Choose branch `main` and root `/` → Save.
After a minute you'll get a URL like `https://yourname.github.io/repo-name`.

3) Vercel (very quick)
- Install Node.js (if not installed)
- Install vercel CLI: `npm i -g vercel`
- Deploy:
```powershell
cd C:\html
vercel
```
- Follow prompts. Vercel returns a public URL with HTTPS.

4) Local demo (LAN only)
- Serve the folder locally (others on same Wi‑Fi can view):
```powershell
cd C:\html
python -m http.server 8000
# or with node
npx http-server -p 8000
```
- Find your local IP: `ipconfig` → Look for IPv4 Address (e.g., 192.168.1.7)
- Share: `http://<your-ip>:8000` (LAN only). Windows Firewall may prompt to allow access.

5) Temporary public tunnel (ngrok) — good for quick demos outside LAN
- Download and install ngrok: https://ngrok.com/
- Run local server and then:
```powershell
ngrok http 8000
```
- ngrok will provide a public URL you can share. Note: free ngrok URLs change each run.

6) Create a ZIP for drag & drop (Netlify) or to send by email
PowerShell command:
```powershell
Compress-Archive -Path 'C:\html\*' -DestinationPath 'C:\Users\%USERNAME%\Desktop\shree-nawaratna-site.zip' -Force
```

7) Open Graph meta tags (preview on social sites)
- After you have a public URL, edit `structure.html` and replace `REPLACE_WITH_PUBLIC_URL` with your actual site URL (example: `https://yourname.netlify.app`).
- Then force Facebook to refresh the preview using the Sharing Debugger:
  https://developers.facebook.com/tools/debug/ — paste your URL and click "Scrape Again".

8) Forms and submissions
- The current forms are client-side only (show confirmation alerts). To accept actual submissions you can:
  - Use Formspree, Formsubmit, or Netlify Forms (no server code), or
  - Add a small backend (Node/PHP) to receive and email form data.

If you want I can:
- Create the ZIP now and place it on the workspace (`c:\html\shree-nawaratna-site.zip`) so you can download it.
- Or prepare a GitHub-ready repo layout (add `.gitignore`, `README.md`) and push instructions.

— End of guide —
