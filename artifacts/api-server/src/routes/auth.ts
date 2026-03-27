import { Router, type IRouter } from "express";
import { LoginBody } from "@workspace/api-zod";

declare module "express-session" {
  interface SessionData {
    isAdmin: boolean;
    username: string;
  }
}

const router: IRouter = Router();

const ADMIN_USERNAME = process.env.ADMIN_USERNAME || "admin";
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || "admin123";

router.post("/login", (req, res) => {
  const parsed = LoginBody.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid request body" });
    return;
  }
  const { username, password } = parsed.data;
  if (username === ADMIN_USERNAME && password === ADMIN_PASSWORD) {
    req.session.isAdmin = true;
    req.session.username = username;
    res.json({ isAdmin: true, username });
  } else {
    res.status(401).json({ error: "Invalid credentials" });
  }
});

router.post("/logout", (req, res) => {
  req.session.destroy(() => {
    res.json({ message: "Logged out successfully" });
  });
});

router.get("/me", (req, res) => {
  if (req.session.isAdmin) {
    res.json({ isAdmin: true, username: req.session.username ?? "admin" });
  } else {
    res.status(401).json({ error: "Not authenticated" });
  }
});

export default router;
