# INDO TECH EDU CENTRE — Premium Tech Education Website

A multi-page React website using Vite, React Router, Framer Motion and a Three.js hero scene (React Three Fiber). Design: white + royal blue, premium tech education.

## Pages
- Home `/`
- About `/about`
- Courses `/courses` (search and category filters)
- Course details `/courses/:id`
- Contact `/contact`

## Requirements
- Node.js 20 LTS (or a current supported Node.js release)
- VS Code (recommended)
- Internet connection for installing npm packages and loading Google Fonts / Three.js environment assets

## Run locally (Windows)
1. Download and extract `itec-premium-tech.zip`.
2. Open the extracted `itec-premium-tech` folder in VS Code.
3. Open Terminal → New Terminal.
4. Run:

   ```bash
   npm install
   ```

5. Start the development server:

   ```bash
   npm run dev
   ```

6. Open the local URL printed in the terminal (normally `http://localhost:5173`).
7. Stop the server with `Ctrl + C`.

## Build for hosting

```bash
npm run build
npm run preview
```

The production website is created in the `dist` folder. Upload the contents of `dist` to your static hosting provider. Configure your host to serve `index.html` for client-side routes (SPA fallback), so `/about`, `/courses`, etc. work on refresh.

## Important: update institute contact details
Before publishing, replace the sample details in `src/components/Layout.jsx` and `src/pages/Contact.jsx`:
- Phone number: `+91 90000 00000`
- Email: `info@itec.example`
- Address: `Jodhpur, Rajasthan, India` (replace with the full institute address if desired)

In `src/pages/Contact.jsx`, replace `WHATSAPP_NUMBER='919000000000'` with the institute's WhatsApp number in international format, digits only (country code + number, no `+` or spaces).

## Edit course information
Update `src/data.js`. Each course includes an ID, title, category, level, duration, description and skill list. Keep course IDs URL-friendly (lowercase, hyphen-separated).

## Enquiry form behaviour
The form opens WhatsApp with the enquiry details pre-filled. It does not store enquiries in a database or send them automatically. The visitor must press Send in WhatsApp. For a production enquiry system, connect a backend or a trusted form service and add spam protection.

## 3D and animation
- The hero uses Three.js via React Three Fiber and Drei.
- Page transitions and scroll reveal effects use Framer Motion.
- If 3D is too heavy on older phones, replace `<Scene />` in `src/pages/Home.jsx` with a static illustration or remove the scene block.

## Troubleshooting
- If `npm` is not recognised, install Node.js LTS, restart VS Code and reopen the terminal.
- If dependencies fail to install, check internet access and run `npm install` again.
- If port 5173 is busy, Vite will offer another local port; open the URL shown in the terminal.
- This project source is provided; run `npm install` and `npm run build` on your machine to verify it in your local environment.
