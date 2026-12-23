import express from "express";
import cors from "cors";
import { apiRouter } from "./api";

const app = express();
app.use(cors({ origin: true, credentials: true }));
app.use(express.json({ limit: "2mb" }));

// Attach your existing local JWT verification middleware here before /api routes.
app.use("/api", apiRouter);

const port = Number(process.env.PORT) || 4000;
app.listen(port, () => console.log(`BOOKVERSE API listening on :${port}`));
