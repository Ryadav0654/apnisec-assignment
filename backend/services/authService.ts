import bcrypt from "bcryptjs";
import { UserRepository } from "../repositories/userRepository";
import { generateRefreshToken, generateToken } from "../utils/generateToken";
import { AuthError } from "../errors/authError";

export class AuthService {
  constructor(private userRepo: UserRepository) {}

  async register({
    email,
    password,
    name,
  }: {
    email: string;
    password: string;
    name: string | null;
  }) {
    const user = await this.userRepo.findByEmail(email);

    if (user) {
      throw new AuthError("User already exists", 409);
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    if (!hashedPassword) {
      throw new AuthError("error in hashing password!");
    }

    const newUser = await this.userRepo.create({
      email: email,
      password: hashedPassword,
      name: name,
      avatar: `https://api.dicebear.com/7.x/identicon/svg?seed=${email}`,
      refreshToken: null,
    });

    if (!newUser) {
      throw new AuthError("User not created");
    }

    return "User registered successfully!";
  }

  async login({ email, password }: { email: string; password: string }) {
    const user = await this.userRepo.findByEmail(email);

    if (!user) {
      throw new AuthError("wrong credentials!", 401);
    }

    const isMatch = await bcrypt.compare(password, user.password);

    if (!isMatch) {
      throw new AuthError("Wrong credentials!", 401);
    }

    const refreshToken = generateRefreshToken(user.id);
    const token = generateToken(user.id);

    const updatedUser = await this.userRepo.updateRefreshToken(
      user.id,
      refreshToken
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
}
