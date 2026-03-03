import express, { Request, Response, NextFunction } from "express";
import cors from "cors";
import jwt, { JwtPayload } from "jsonwebtoken";
import crypto from "crypto";

const app = express();
app.use(cors());
app.use(express.json());

const SECRET_KEY = "supersecret"; // demo only

// ================= USER MODEL =================
interface User {
  id: number;
  username: string;
  role: "admin" | "user";
  password: string;
}

const users: User[] = [
  { id: 1, username: "admin", role: "admin", password: "admin" },
  { id: 2, username: "user", role: "user", password: "user" }
];

// ================= MOCK STORAGE =================
let auditLogs: string[] = [];
let records: { data: any; hash?: string }[] = [];

// =====================================================
// 🔴 1️⃣ API AUTHENTICATION LEAKAGE (INSECURE)
// =====================================================
app.post("/login-insecure", (req: Request, res: Response) => {
  const { username } = req.body;
  const user = users.find(u => u.username === username);

  if (!user) return res.status(404).json({ msg: "User not found" });

  // ❌ exposes password + full object
  res.json(user);
});

// =====================================================
// ✅ SECURE LOGIN WITH JWT
// =====================================================
app.post("/login", (req: Request, res: Response) => {
  const { username, password } = req.body as { username: string; password: string };
  const user = users.find(u => u.username === username && u.password === password);

  if (!user) return res.status(401).json({ msg: "Invalid credentials" });

  const token = jwt.sign(
    { id: user.id, role: user.role },
    SECRET_KEY,
    { expiresIn: "2m" }
  );

  res.json({ token });
});

// =====================================================
// AUTH MIDDLEWARE
// =====================================================
interface AuthRequest extends Request {
  user?: JwtPayload;
}

function authenticate(req: AuthRequest, res: Response, next: NextFunction) {
  const authHeader = req.headers["authorization"];
  const token = authHeader && authHeader.split(" ")[1];

  if (!token) return res.status(401).json({ msg: "No token" });

  jwt.verify(token, SECRET_KEY, (err, user) => {
    if (err) return res.status(403).json({ msg: "Token expired or invalid" });
    req.user = user as JwtPayload;
    next();
  });
}

// =====================================================
// RBAC
// =====================================================
function authorize(role: "admin" | "user") {
  return (req: AuthRequest, res: Response, next: NextFunction) => {
    if (!req.user || req.user.role !== role)
      return res.status(403).json({ msg: "Forbidden: insufficient role" });
    next();
  };
}

// 🔴 2️⃣ RBAC MISCONFIGURATION (INSECURE)
app.get("/admin-insecure", authenticate, (req: AuthRequest, res: Response) => {
  res.json({ msg: "Access granted WITHOUT role validation!" });
});

// ✅ SECURE ADMIN ROUTE
app.get("/admin", authenticate, authorize("admin"), (req: AuthRequest, res: Response) => {
  res.json({ msg: "Welcome admin!" });
});

// =====================================================
// 🔴 3️⃣ AUDIT LOG EXPOSURE
// =====================================================

// Protected data route (creates audit logs)
app.get("/data", authenticate, (req: AuthRequest, res: Response) => {
  const log = `[AUDIT LOG] User ${req.user?.id} accessed /data at ${new Date()}`;
  console.log(log);
  auditLogs.push(log);

  res.json({ msg: "Here is some protected data." });
});

// ❌ INSECURE LOG ACCESS
app.get("/logs-insecure", (req: Request, res: Response) => {
  res.json(auditLogs);
});

// ✅ SECURE LOG ACCESS
app.get("/logs", authenticate, authorize("admin"), (req: AuthRequest, res: Response) => {
  res.json(auditLogs);
});

// =====================================================
// 🔴 4️⃣ AI ANOMALY DETECTION BYPASS
// =====================================================

// Simple AI rule
function aiCheck(amount: number): boolean {
  return amount > 100000;
}

// ❌ Insecure transaction (no AI validation)
app.post("/transaction-insecure", authenticate, (req: AuthRequest, res: Response) => {
  res.json({ msg: "Transaction processed WITHOUT AI validation." });
});

// ✅ Secure transaction
app.post("/transaction", authenticate, (req: AuthRequest, res: Response) => {
  const { amount } = req.body;

  if (aiCheck(amount)) {
    const alert = `AI flagged suspicious transaction by user ${req.user?.id}`;
    auditLogs.push(alert);
    return res.status(400).json({ msg: "Transaction flagged by AI anomaly detection." });
  }

  res.json({ msg: "Transaction approved." });
});

// =====================================================
// 🔴 5️⃣ SMART CONTRACT VULNERABILITY (SIMULATED)
// =====================================================

// ❌ Insecure record storage (no integrity)
app.post("/record-insecure", authenticate, (req: AuthRequest, res: Response) => {
  records.push({ data: req.body });
  res.json({ msg: "Record stored WITHOUT blockchain integrity." });
});

// ✅ Secure record with hash (blockchain simulation)
app.post("/record", authenticate, authorize("admin"), (req: AuthRequest, res: Response) => {
  const hash = crypto
    .createHash("sha256")
    .update(JSON.stringify(req.body))
    .digest("hex");

  records.push({
    data: req.body,
    hash
  });

  res.json({ msg: "Record stored with blockchain hash.", hash });
});

// =====================================================

app.listen(5000, () => console.log("Server running on port 5000"));