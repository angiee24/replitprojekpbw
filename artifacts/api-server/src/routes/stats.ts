import { Router, type IRouter } from "express";
import { db } from "@workspace/db";
import { visitorsTable, reviewsTable, kiosksTable, galleryTable } from "@workspace/db/schema";
import { sql, gte } from "drizzle-orm";

const router: IRouter = Router();

router.get("/", async (req, res) => {
  const thirtyDaysAgo = new Date();
  thirtyDaysAgo.setDate(thirtyDaysAgo.getDate() - 30);

  const [totalVisitorsRes] = await db.select({ count: sql<number>`count(*)::int` }).from(visitorsTable);
  const [totalReviewsRes] = await db.select({ count: sql<number>`count(*)::int` }).from(reviewsTable);
  const [totalKiosksRes] = await db.select({ count: sql<number>`count(*)::int` }).from(kiosksTable);
  const [totalGalleryRes] = await db.select({ count: sql<number>`count(*)::int` }).from(galleryTable);
  const [avgRatingRes] = await db.select({ avg: sql<number>`coalesce(avg(rating), 0)::float` }).from(reviewsTable);

  const recentVisitsRaw = await db
    .select({
      date: sql<string>`date(visited_at)::text`,
      count: sql<number>`count(*)::int`,
    })
    .from(visitorsTable)
    .where(gte(visitorsTable.visitedAt, thirtyDaysAgo))
    .groupBy(sql`date(visited_at)`)
    .orderBy(sql`date(visited_at)`);

  res.json({
    totalVisitors: totalVisitorsRes?.count ?? 0,
    totalReviews: totalReviewsRes?.count ?? 0,
    totalKiosks: totalKiosksRes?.count ?? 0,
    totalGalleryItems: totalGalleryRes?.count ?? 0,
    averageRating: Math.round((avgRatingRes?.avg ?? 0) * 10) / 10,
    recentVisits: recentVisitsRaw,
  });
});

router.post("/visit", async (req, res) => {
  const page = req.body?.page ?? "unknown";
  await db.insert(visitorsTable).values({ page });
  res.json({ message: "Visit recorded" });
});

export default router;
