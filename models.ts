import mongoose, { Schema } from "mongoose";

/* Core MongoDB / Mongoose Models across all 9 phases */
const UserSchema = new Schema({
  name: { type: String, required: true },
  email: { type: String, unique: true, sparse: true },
  phone: { type: String, unique: true, sparse: true },
  passwordHash: { type: String, required: true },
  role: { type: String, enum: ["reader", "author", "publisher_owner", "publisher_employee", "platform_admin", "platform_owner"], default: "reader" },
  interests: [String],
  consentActivity: { type: Boolean, default: false },
  consentAnalytics: { type: Boolean, default: false },
}, { timestamps: true });

const PublisherSchema = new Schema({
  ownerId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  nameAr: { type: String, required: true },
  nameEn: String,
  country: String,
  city: String,
  description: String,
  specialties: [String],
  status: { type: String, enum: ["draft", "pending", "approved", "rejected"], default: "pending" },
  rejectionReason: String,
}, { timestamps: true });

const BoothSchema = new Schema({
  hallNumber: { type: Number, required: true },
  boothCode: { type: String, required: true, unique: true },
  publisherId: { type: Schema.Types.ObjectId, ref: "Publisher" },
  accessibleEntrance: { type: Boolean, default: false },
}, { timestamps: true });

const BookSchema = new Schema({
  publisherId: { type: Schema.Types.ObjectId, ref: "Publisher", required: true },
  authorId: { type: Schema.Types.ObjectId, ref: "Author" },
  title: { type: String, required: true, index: "text" },
  authorName: { type: String, required: true },
  pageCount: { type: Number, required: true },
  language: { type: String, required: true },
  category: { type: String, required: true, index: true },
  description: String,
  price: { type: Number, required: true },
  stock: { type: Number, default: 0 },
  hallNumber: Number,
  boothCode: String,
  coverUrl: String,
  status: { type: String, enum: ["draft", "published"], default: "draft" },
  pdfStatus: { type: String, enum: ["none", "pending", "approved", "rejected"], default: "none" },
}, { timestamps: true });

const WishlistSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
}, { timestamps: true });
WishlistSchema.index({ userId: 1, bookId: 1 }, { unique: true });

const ReadingShelfSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
  shelf: { type: String, enum: ["want_to_read", "reading", "finished", "paused"], required: true },
  currentPage: { type: Number, default: 0 },
  rating: { type: Number, min: 1, max: 5 },
}, { timestamps: true });
ReadingShelfSchema.index({ userId: 1, bookId: 1 }, { unique: true });

const OrderSchema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  publisherId: { type: Schema.Types.ObjectId, ref: "Publisher", required: true },
  bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
  quantity: { type: Number, required: true, min: 1 },
  boothCode: { type: String, required: true },
  pickupCode: { type: String, required: true, unique: true },
  status: { type: String, enum: ["pending", "confirmed", "ready_for_pickup", "completed", "cancelled", "refunded"], default: "pending" },
}, { timestamps: true });

const CommunityPostSchema = new Schema({
  authorId: { type: Schema.Types.ObjectId, ref: "User", required: true },
  bookId: { type: Schema.Types.ObjectId, ref: "Book", required: true },
  caption: { type: String, required: true, maxlength: 500 },
  likesCount: { type: Number, default: 0 },
}, { timestamps: true });

const AuditLogSchema = new Schema({
  actorId: { type: Schema.Types.ObjectId, ref: "User" },
  action: { type: String, required: true },
  entityType: String,
  entityId: String,
  meta: Schema.Types.Mixed,
}, { timestamps: true });

export const User = mongoose.model("User", UserSchema);
export const Publisher = mongoose.model("Publisher", PublisherSchema);
export const Booth = mongoose.model("Booth", BoothSchema);
export const Book = mongoose.model("Book", BookSchema);
export const Wishlist = mongoose.model("Wishlist", WishlistSchema);
export const ReadingShelf = mongoose.model("ReadingShelf", ReadingShelfSchema);
export const Order = mongoose.model("Order", OrderSchema);
export const CommunityPost = mongoose.model("CommunityPost", CommunityPostSchema);
export const AuditLog = mongoose.model("AuditLog", AuditLogSchema);
