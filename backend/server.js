import express from "express";
import http from "http";
import cors from "cors";
import dotenv from "dotenv";
import { Server } from "socket.io";
import socketHandler from "./socket/socketHandler.js";

dotenv.config();

const app = express();

app.use(cors());
app.use(express.json());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://bid-system-eta.vercel.app",
    methods: ["GET", "POST"],
  },
});

socketHandler(io);

app.get("/", (req, res) => {
  res.json({
    message: "Charity Auction Backend Running",
  });
});

const PORT = process.env.PORT || 5000;

server.listen(PORT, () => {
  console.log(
    `Server running on port ${PORT}`
  );
});