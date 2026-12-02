# Siyad & Shafna — Nikkah Save the Date

A responsive React + Vite + Tailwind CSS frontend with a welcome screen, invitation details, a live countdown, and your three supplied images.

## 1. Install Node.js
Install the current LTS version of Node.js from https://nodejs.org and restart PowerShell after installation.

Check installation:
```powershell
node -v
npm -v
```

## 2. Open this project folder
Extract `nikah-save-the-date.zip`. In VS Code choose **File → Open Folder** and select the `nikah-save-the-date` folder.

Open the VS Code terminal (**Terminal → New Terminal**).

## 3. Install project packages
Run:
```powershell
npm install
```

## 4. Start the website
Run:
```powershell
npm run dev
```
Open the local URL shown in the terminal (usually http://localhost:5173).

Keep the terminal running while you work. Press `Ctrl + C` to stop the development server.

## 5. Build for deployment
When the website is ready:
```powershell
npm run build
```
Vite creates the production website in the `dist` folder.

## 6. Customize the website
- Names and wedding details: `src/App.jsx`
- Colors, fonts, responsive layout and animations: `src/index.css`
- Images: `public/images/`

### Wedding information currently included
- Couple: Siyad & Shafna
- Date: Sunday, December 6th, 2026
- Time: 4:00 PM India Standard Time (UTC+05:30)
- Venue: Onapuda Juma Masjid, Kolathur
- Map link: Google Maps search for the venue

### Important
The countdown uses the venue's local time zone (India Standard Time). Please verify the exact mosque pin in Google Maps before sharing the invitation widely.
