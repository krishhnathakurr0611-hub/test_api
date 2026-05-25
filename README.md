# Bajaj Finserv Health Dev Challenge | REST API & Interactive Sandbox

A premium, high-performance Node.js/Express backend API and gorgeous glassmorphic interactive web sandbox built for the **Bajaj Finserv Health Qualifier 1 Challenge**.

It parses mixed alphanumeric datasets, separates numbers from letters, tracks request diagnostics, and exposes integration snippets in real time.

---

## 🚀 Key Features

*   **⚡ Alphanumeric Separator:** High-performance REST API supporting the POST and GET routes on `/bfhl`.
*   **🔮 High-End Sandbox UI:** A dark mode glassmorphism user interface running at `/` that acts as a visual REST client.
*   **🧩 Real-time Presets:** Load and test prompt examples (Example A, B, and C) instantly with one click.
*   **💡 Dynamic Code Snippets:** Live generation of integration snippets for `cURL`, `Fetch (JS)`, and `Python (Requests)` based on your current custom JSON payload.
*   **🛠️ Developer Configurations:** Environment variable bindings for custom name, dob, email, and roll number configurations.

---

## 🛠️ Tech Stack

*   **Backend:** Node.js, Express, CORS
*   **Frontend:** Vanilla HTML5, CSS3 Custom Properties (CSS variables, glassmorphic blur filters, custom glow keyframes), JS (Fetch API)
*   **Icons:** Lucide Icons CDN
*   **Fonts:** Outfit, Inter, Fira Code (Google Fonts)
*   **Hosting Configuration:** Vercel serverless functions deployment (`vercel.json`) and standard Node environment.

---

## 🚦 Endpoint Specifications

### 1. `POST /bfhl`
Processes the incoming JSON alphanumeric payload.
*   **Headers:** `Content-Type: application/json`
*   **Request Body:**
    ```json
    {
      "data": ["A", "1", "334", "4", "R"]
    }
    ```
*   **Successful Response (200 OK):**
    ```json
    {
      "is_success": true,
      "user_id": "john_doe_17091999",
      "email": "john@xyz.com",
      "roll_number": "ABCD123",
      "numbers": ["1", "334", "4"],
      "alphabets": ["A", "R"]
    }
    ```

### 2. `GET /bfhl`
A predefined operation check route.
*   **Response (200 OK):**
    ```json
    {
      "operation_code": 1
    }
    ```

---

## 📂 Project Structure

```
├── public/
│   ├── index.html   # Rich Interactive UI
│   ├── style.css    # Neon Dark Theme System
│   └── app.js       # Live presetting, validation & timer
├── index.js         # Express App and separation parser
├── package.json     # Node scripts & dependencies
├── vercel.json      # Serverless route routing for Vercel
└── README.md        # Documentation
```

---

## 💻 Local Setup & Execution

### 1. Install Dependencies
Run in your project root:
```bash
npm install
```

### 2. Start the Server
Run in development mode (with hot-reload):
```bash
npm run dev
```
Or start in production:
```bash
npm start
```
The server will boot up on [http://localhost:3000](http://localhost:3000). Load it in your browser to run queries visually!

---

## ⚙️ Customizing Credentials

To replace the default developer credentials (`john_doe_17091999`, `john@xyz.com`, `ABCD123`) with your own actual details, you can:

### Method A: Use Environment Variables (Recommended)
Set the following environment variables in your command line or your cloud provider's dashboard:
*   `USER_ID` — (e.g. `yourname_ddmmyyyy`)
*   `EMAIL` — (e.g. `yourname@college.edu`)
*   `ROLL_NUMBER` — (e.g. `ROLL12345`)

**Example (Windows Powershell):**
```powershell
$env:USER_ID="jane_doe_05082001"; $env:EMAIL="jane@univ.edu"; $env:ROLL_NUMBER="CSE2022099"; npm start
```

### Method B: Edit directly in `index.js`
Open `index.js` and modify lines 16–18:
```javascript
const DEVELOPER_DETAILS = {
  user_id: process.env.USER_ID || 'yourname_ddmmyyyy',
  email: process.env.EMAIL || 'yourname@college.edu',
  roll_number: process.env.ROLL_NUMBER || 'ROLL12345'
};
```

---

## 🌐 Quick Hosting Instructions

### Deploying to Vercel (Fastest & Free)
1. Install Vercel CLI globally:
   ```bash
   npm install -g vercel
   ```
2. Run command in project directory:
   ```bash
   vercel
   ```
3. Set your environment variables in the Vercel dashboard:
   `USER_ID`, `EMAIL`, and `ROLL_NUMBER`.
4. Deploy to production:
   ```bash
   vercel --prod
   ```

### Deploying to Render
1. Create a free account at [render.com](https://render.com).
2. Connect your Git repository.
3. Create a new **Web Service**.
4. Set the **Build Command** to `npm install`.
5. Set the **Start Command** to `npm start`.
6. Add your personal details in the **Environment variables** tab.
7. Click deploy!
