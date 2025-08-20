import express from "express";
import { env } from "./config/env";
import { adaptRoute } from "./routes";

import { BcryptHasher } from "../infra/crypto/BcryptHasher";
import { JwtTokenService } from "../infra/jwt/JwtTokenService";
import { LoginUserImpl } from "../data/usecases/LoginUserImpl";
import { RegisterUserImpl } from "../data/usecases/RegisterUserImpl";
import { LoginController } from "../presentation/controllers/LoginController";
import { RegisterController } from "../presentation/controllers/RegisterController";
import { PrismaUserRepository } from "../infra/repositories/PrismaUserRepository";

const app = express();
app.use(express.json());

// DI container simples
const repo = new PrismaUserRepository();
const hasher = new BcryptHasher();
const token = new JwtTokenService();
const idFactory = () => crypto.randomUUID();
const now = () => new Date();

const loginUC = new LoginUserImpl(repo, hasher, token);
const registerUC = new RegisterUserImpl(repo, hasher, idFactory, now,token);

app.post("/api/login", adaptRoute(new LoginController(loginUC)));
app.post("/api/register", adaptRoute(new RegisterController(registerUC)));

app.get("/api/health", (_req, res) => res.json({ up: true }));

app.listen(env.port, () => console.log(`HTTP server running at http://localhost:${env.port}`));