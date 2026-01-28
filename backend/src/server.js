import express from "express";
import dotenv from "dotenv";
import authRoutes from "./routes/auth.js";
import messageRoutes from "./routes/message.js";
import cookieParser from  "cookie-parser"
import path from "path";

dotenv.config();
const app = express();
const _dirname = path.resolve();

const port = process.env.PORT || 3000;

app.use(express.json());
app.use(cookieParser());


app.use("/api/user", authRoutes);
app.use("/api/messages", messageRoutes);

if (process.env.NODE_ENV === "production") {
  app.use(express.static(path.join(_dirname, "../frontend/dist")));

  app.get("*", (req, res) => {
    res.sendFile(path.join(_dirname, "../frontend", "dist", "index.html"));
  });
}

app.listen(port, () => console.log("Server running on port:" + port));
