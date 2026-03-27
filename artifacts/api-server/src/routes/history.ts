import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { historyTable, insertHistorySchema } from "@workspace/db/schema";
import { eq } from "drizzle-orm";

const router: IRouter = Router();

function requireAdmin(req: any, res: any, next: any) {
  if (!req.session?.isAdmin) {
    res.status(401).json({ error: "Admin access required" });
    return;
  }
  next();
}

router.get("/", async (req, res) => {
  const entries = await db.select().from(historyTable).orderBy(historyTable.year);
  res.json(entries.map(e => ({
    ...e,
    createdAt: e.createdAt.toISOString(),
  })));
});

router.get("/:id", async (req, res) => {
  const id = parseInt(req.params.id);
  const [entry] = await db.select().from(historyTable).where(eq(historyTable.id, id));
  if (!entry) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...entry, createdAt: entry.createdAt.toISOString() });
});

router.post("/", requireAdmin, async (req, res) => {
  const parsed = insertHistorySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }
  const [entry] = await db.insert(historyTable).values(parsed.data).returning();
  res.status(201).json({ ...entry, createdAt: entry.createdAt.toISOString() });
});

router.put("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const parsed = insertHistorySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }
  const [entry] = await db.update(historyTable).set(parsed.data).where(eq(historyTable.id, id)).returning();
  if (!entry) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...entry, createdAt: entry.createdAt.toISOString() });
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(historyTable).where(eq(historyTable.id, id));
  res.json({ message: "Deleted successfully" });
});

export default router;
