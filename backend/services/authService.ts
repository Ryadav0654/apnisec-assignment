import bcrypt from "bcryptjs";
import { UserRepository } from "../repositories/userRepository";
import { generateRefreshToken, generateToken } from "../utils/generateToken";
import { AuthError } from "../errors/authError";
import { EmailService } from "./emailService";
import { verifyRefreshToken } from "../middlewares/verifyToken";

export class AuthService {
  constructor(
    private userRepo: UserRepository,
    private emailService: EmailService
  ) {}

  async register({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name: string | null;
  }) {
    const existingUser = await this.userRepo.findByEmail(email);

    if (existingUser) {
      throw new AuthError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (!hashedPassword) {
      throw new AuthError("error in hashing password!");
    }

    const user = await this.userRepo.create({
      email: email,
      password: hashedPassword,
      name: name,
      avatar: `https://api.dicebear.com/7.x/identicon/png?seed=${email}`,
      refreshToken: null,
    });

    if (!user) {
      throw new AuthError("User not created");
    }

    await this.emailService.sendWelcomeEmail(
      user.email,
      user.name ?? undefined
    );

    return "User registered successfully!";
  }

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.userRepo.findByEmailLogin(email);

    if (!user) {
      throw new AuthError("wrong credentials!", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new AuthError("Wrong credentials!", 401);
    }

    const refreshToken = generateRefreshToken(user.id);
    const token = generateToken(user.id, user.email);

    const hashRefreshToken = await bcrypt.hash(refreshToken, 10);

    const updatedUser = await this.userRepo.updateRefreshToken(
      user.id,
      hashRefreshToken
    );

    if (!updatedUser) {
      throw new AuthError("Database failed!", 500);
    }

    return { refreshToken, token };
  }

  async logout(userId: string) {
    const user = await this.userRepo.updateRefreshToken(userId, null);

    if (!user) {
      throw new AuthError("Unauthorized!");
    }

    return "User logout successfully!";
  }

  async refreshToken(refreshToken: string | undefined) {
    if (!refreshToken) {
      throw new AuthError("Unauthorized user");
    }
    const { userId } = verifyRefreshToken(refreshToken);

    const user = await this.userRepo.getRefreshToken(userId);
    if (!user || !user.refreshToken) {
      throw new AuthError("Unauthorized user");
    }
    const isMatch = await bcrypt.compare(refreshToken, user.refreshToken);
    if (!isMatch) {
      throw new AuthError("Unauthorized user");
    }
    return generateToken(userId, user.email);
  }
}
