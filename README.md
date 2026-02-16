# 🛡️ Express Middleware Learning Project

This project simulates a production-grade Express application structure to demonstrate various types of middleware.

## 🌟 Key Concepts Covered

1.  **Application-Level Middleware**: Global loggers (`morgan`, custom `logger.ts`) and security (`helmet`, `cors`).
2.  **Router-Level Middleware**: Protecting specific routes (`auth.ts`, `validator.ts`).
3.  **Error-Handling Middleware**: Global crash catcher (`errorHandler.ts`).
4.  **Built-in Middleware**: `express.json()` for parsing body data.
5.  **Third-Party Middleware**: `helmet`, `cors`, `morgan`.

## 📂 Project Structure

```
Middleware/
├── src/
│   ├── middleware/
│   │   ├── auth.ts          # Checks for 'Authorization' header
│   │   ├── logger.ts        # Custom request logger
│   │   ├── validator.ts     # Validates name/email in body
│   │   └── errorHandler.ts  # Global error catcher
│   ├── routes/
│   │   └── demoRoutes.ts    # Public, Protected, and Error routes
│   └── index.ts             # Main entry point (wiring everything together)
├── .env                     # Environment variables
├── tsconfig.json            # TypeScript config
└── package.json             # Dependencies
```

## 🚀 How to Run

1.  **Install Dependencies:**
    ```bash
    npm install
    ```

2.  **Start Development Server:**
    ```bash
    npm run dev
    ```
    Server runs at `http://localhost:3001`

3.  **Build for Production:**
    ```bash
    npm run build
    npm start
    ```

## 🧪 API Endpoints to Test

| Method | Endpoint | Description | Test With |
| :--- | :--- | :--- | :--- |
| `GET` | `/` | Health Check | Browser |
| `GET` | `/api/public` | No Auth required | Browser |
| `GET` | `/api/protected` | **Requires Header** | Postman: `Authorization: secret-token` |
| `POST` | `/api/users` | **Requires Body** | Postman: `{ "name": "John", "email": "john@example.com" }` |
| `GET` | `/api/error` | Triggers Error Handler | Browser |

## 📚 What We Learned
- How `next()` passes control to the next function.
- How to block requests early (`return res.status(401)...`).
- How to catch errors globally using `(err, req, res, next)`.
- Why order matters (Middlewares run top-to-bottom).
