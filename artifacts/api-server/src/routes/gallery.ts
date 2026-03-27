import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { galleryTable, insertGallerySchema } from "@workspace/db/schema";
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
  const items = await db.select().from(galleryTable).orderBy(galleryTable.createdAt);
  res.json(items.map(i => ({ ...i, createdAt: i.createdAt.toISOString() })));
});

router.post("/", requireAdmin, async (req, res) => {
  const parsed = insertGallerySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }
  const [item] = await db.insert(galleryTable).values(parsed.data).returning();
  res.status(201).json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.put("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  const parsed = insertGallerySchema.safeParse(req.body);
  if (!parsed.success) {
    res.status(400).json({ error: "Invalid data" });
    return;
  }
  const [item] = await db.update(galleryTable).set(parsed.data).where(eq(galleryTable.id, id)).returning();
  if (!item) {
    res.status(404).json({ error: "Not found" });
    return;
  }
  res.json({ ...item, createdAt: item.createdAt.toISOString() });
});

router.delete("/:id", requireAdmin, async (req, res) => {
  const id = parseInt(req.params.id);
  await db.delete(galleryTable).where(eq(galleryTable.id, id));
  res.json({ message: "Deleted successfully" });
});

export default router;
