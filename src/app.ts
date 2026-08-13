import express from "express";
import { prisma } from "./lib/prisma";

export const app = express();

app.use(express.json());

app.get("/users", async (_req, res) => {
  const users = await prisma.user.findMany();
  res.json(users);
});
