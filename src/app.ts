import express, { Application } from "express";
import userRoutes from "@routes/user.routes";

const app: Application = express();
app.use(express.json());
app.get("/", (req, res) => {
  res.send("API Running");
});
app.use("/api/users", userRoutes);

export default app;