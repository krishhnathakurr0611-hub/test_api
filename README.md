# Bajaj Finserv Health Dev Challenge | REST API Backend

A lightweight, high-performance Node.js/Express backend API built for the **Bajaj Finserv Health Qualifier 1 Challenge**.

It parses mixed alphanumeric datasets, separates numbers from letters, and is fully deployable to **Vercel** or **Render**.

---

## 🚦 REST API Specifications

### 1. `POST /bfhl`
Processes the alphanumeric dataset.
*   **Headers:** `Content-Type: application/json`
*   **Request JSON Payload:**
    ```json
    {
      "data": ["A", "1", "334", "4", "R"]
    }
    ```
*   **Response Payload (200 OK):**
    ```json
    {
      "is_success": true,
      "user_id": "krishhnathakurr",
      "email": "krishhnathakurr.0611@gmail.com",
      "roll_number": "0827CI231069",
      "numbers": ["1", "334", "4"],
      "alphabets": ["A", "R"]
    }
    ```

### 2. `GET /bfhl`
Standard health check and operation verification endpoint.
*   **Response Payload (200 OK):**
    ```json
    {
      "operation_code": 1
    }
    ```

### 3. `GET /`
Root route check.
*   **Response Payload (200 OK):**
    ```json
    {
      "message": "Bajaj Health Challenge REST API is online.",
      "endpoints": {
        "GET": "/bfhl",
        "POST": "/bfhl"
      }
    }
    ```

---

## 📂 Project Structure

```
├── index.js         # Express App and separation parser
├── package.json     # Node scripts & dependencies
├── vercel.json      # Serverless route routing for Vercel
├── .gitignore       # Excluded files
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
The server will boot up on [http://localhost:3000](http://localhost:3000).

---

## ⚙️ Customizing Credentials

Your personal details have already been hardcoded into `index.js`. 

If you ever need to override them dynamically (e.g. on your cloud hosting dashboard), set these Environment Variables:
*   `USER_ID` — (e.g. `yourname_ddmmyyyy`)
*   `EMAIL` — (e.g. `yourname@college.edu`)
*   `ROLL_NUMBER` — (e.g. `ROLL12345`)

---

## 🚀 Rapid Hosting Guide (Render - Free Tier)

1. Create a **public** repository named `bajaj-health-challenge` on **GitHub**.
2. Push your local files:
   ```bash
   git remote add origin https://github.com/YOUR_USERNAME/bajaj-health-challenge.git
   git branch -M main
   git push -u origin main
   ```
3. Log in to **[Render](https://render.com)** using your GitHub account.
4. Click **New +** ➡️ **Web Service**, and connect your `bajaj-health-challenge` repository.
5. Set:
   * **Runtime:** `Node`
   * **Build Command:** `npm install`
   * **Start Command:** `npm start`
   * **Instance Type:** `Free`
6. Click **Create Web Service**. Your live API endpoint will be ready in under 2 minutes!
