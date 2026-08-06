import express, { Application } from "express";
import userRoutes from '../src/routes/user.routes';
import { NotFoundError } from "../src/config/utils/AppError";
import { globalErrorHandler } from "../src/middlewares/error.middleware";
import dotenv from "dotenv";
import { contextMiddleware, httpLoggerMiddleware } from "./middlewares/logger.middleware";
dotenv.config();



const app: Application = express();
app.use(express.json());
// Logger middleware
app.use(contextMiddleware);
app.use(httpLoggerMiddleware);


app.get("/", (req, res) => {
  console.log("API Running!!!");
  res.send("API Running!!!");
});
app.use("/api/users", userRoutes);

app.use((req, res) => {
  throw new NotFoundError(`Cannot find ${req.originalUrl} on this server`);
});


app.use(globalErrorHandler);

// const PORT = process.env.PORT || 5000;
// app.listen(PORT, () => {
//   console.log(`Server running on port ${PORT}`);
// });

export default app;