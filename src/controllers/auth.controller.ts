import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { v4 as uuidv4 } from "uuid";
import { users } from "../models/user.model";

export const register = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const exists = users.find((u) => u.email === email);
  if (exists) {
    res.status(400).json({ message: "Bu email artıq mövcuddur" });
    return;
  }

  const hashed = await bcrypt.hash(password, 10);
  const user = { id: uuidv4(), email, password: hashed };
  users.push(user);

  res.status(201).json({ message: "Qeydiyyat uğurlu oldu" });
};

export const login = async (req: Request, res: Response) => {
  const { email, password } = req.body;

  const user = users.find((u) => u.email === email);
  if (!user) {
    res.status(400).json({ message: "İstifadəçi tapılmadı" });
    return;
  }

  const match = await bcrypt.compare(password, user.password);
  if (!match) {
    res.status(400).json({ message: "Şifrə yanlışdır" });
    return;
  }

  const token = jwt.sign({ id: user.id }, process.env.JWT_SECRET || "secret", {
    expiresIn: "1d",
  });

  res.json({ token });
};