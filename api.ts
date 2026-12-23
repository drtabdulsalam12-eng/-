import { Router } from "express";
import { requireRoles, requireEmployeePermission } from "./rbac";
import { Book, Wishlist, ReadingShelf, Order, CommunityPost, Publisher } from "./models";

export const apiRouter = Router();

/* Phase 1: Health */
apiRouter.get("/health", (_req, res) => res.json({ status: "ok", service: "bookverse-api" }));

/* Phase 2: Public Catalog & Reader */
apiRouter.get("/books", async (req, res) => {
  const { q, category, language } = req.query;
  const filter: Record<string, unknown> = { status: "published" };
  if (category) filter.category = String(category);
  if (language) filter.language = String(language);
  if (q) filter.$text = { $search: String(q) };
  const books = await Book.find(filter).limit(50).lean();
  res.json({ books });
});

apiRouter.post("/wishlist", requireRoles("reader", "author"), async (req: any, res) => {
  const item = await Wishlist.findOneAndUpdate(
    { userId: req.user.sub, bookId: req.body.bookId },
    { $setOnInsert: { userId: req.user.sub, bookId: req.body.bookId } },
    { upsert: true, new: true }
  );
  res.status(201).json(item);
});

apiRouter.put("/shelves", requireRoles("reader", "author"), async (req: any, res) => {
  const { bookId, shelf, currentPage, rating } = req.body;
  const update: Record<string, unknown> = { shelf, currentPage };
  if (shelf === "finished" && rating >= 1 && rating <= 5) update.rating = rating;
  const item = await ReadingShelf.findOneAndUpdate(
    { userId: req.user.sub, bookId },
    { $set: update },
    { upsert: true, new: true }
  );
  res.json(item);
});

/* Phase 3 & 6: Publisher & Orders */
apiRouter.post("/publisher/books", requireRoles("publisher_owner"), async (req: any, res) => {
  const book = await Book.create({ ...req.body, publisherId: req.user.publisherId });
  res.status(201).json(book);
});

apiRouter.patch(
  "/publisher/orders/:id/collect",
  requireEmployeePermission("MARK_ORDER_COLLECTED"),
  async (req, res) => {
    const order = await Order.findByIdAndUpdate(req.params.id, { status: "completed" }, { new: true });
    res.json(order);
  }
);

/* Phase 5: Author-led Community */
apiRouter.post("/community/posts", requireRoles("author"), async (req: any, res) => {
  const post = await CommunityPost.create({
    authorId: req.user.sub,
    bookId: req.body.bookId,
    caption: req.body.caption,
  });
  res.status(201).json(post);
});

/* Phase 7: AI Adapter Placeholder */
apiRouter.post("/ai/match", requireRoles("reader", "author"), async (_req, res) => {
  res.status(501).json({ error: "PENDING_AI_PROVIDER_INTEGRATION" });
});

/* Phase 8: Admin & Owner */
apiRouter.get("/admin/publishers/pending", requireRoles("platform_admin"), async (_req, res) => {
  const pending = await Publisher.find({ status: "pending" }).lean();
  res.json({ pending });
});

apiRouter.get("/owner/analytics", requireRoles("platform_owner"), async (_req, res) => {
  const [booksCount, ordersCount] = await Promise.all([Book.countDocuments(), Order.countDocuments()]);
  res.json({ booksCount, ordersCount });
});
