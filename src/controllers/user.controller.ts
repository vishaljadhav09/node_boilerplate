
import { NotFoundError, UnauthorizedError } from "../config/utils/AppError";
import { logger } from "../config/utils/logger";
import User from "../models/user.model";
import { Request, Response } from "express";
export const createUser = async (
  req: Request,
  res: Response
): Promise<void> => {
  const user = await User.create(req.body);
  res.status(201).json(user);
};

export const getUsers = (req: Request, res: Response): void => {
  logger.info( 'Fetching user details');
  res.status(200).json({ message: "Get all user" });
};