import bcrypt from "bcrypt";
import { logger } from "../lib/logger.js";
import { UserRepository } from "../repositories/user.repository.js";
import { assertNonEmpty, ValidationError } from "../utils/validation.js";
import { TokenService } from "./token.service.js";
class EmailAlreadyRegisteredError extends Error {}
class WeakPasswordError extends Error {}
class InvalidCredentialsError extends Error {}
const BCRYPT_COST_FACTOR = 10;
const MIN_PASSWORD_LENGTH = 8;
export const AuthService = {
  async register({ email, displayName, password }) {
    assertNonEmpty(email, "email", "MISSING_EMAIL");
    assertNonEmpty(displayName, "displayName", "MISSING_DISPLAY_NAME");
    assertNonEmpty(password, "password", "MISSING_PASSWORD");
    const existing = await UserRepository.findByEmail(email);
    if (existing) throw new EmailAlreadyRegisteredError();
    if (password.length < MIN_PASSWORD_LENGTH) throw new WeakPasswordError();
    const passwordHash = await bcrypt.hash(password, BCRYPT_COST_FACTOR);
    let user;
    try {
      user = await UserRepository.create({ email, displayName, passwordHash });
    } catch (err) {
      // The database unique constraint also protects against concurrent duplicates.
      throw new EmailAlreadyRegisteredError();
    }
    const tokens = TokenService.issueTokens(user);
    const { passwordHash: _passwordHash, ...publicUser } = user;
    return { user: publicUser, ...tokens };
  },
  async login({ email, password }) {
    const user = await UserRepository.findByEmail(email);
    if (!user) { logger.warn({ event: "auth.login.failed", email }, "Failed login attempt"); throw new InvalidCredentialsError(); }
    const matches = await bcrypt.compare(password, user.passwordHash);
    if (!matches) { logger.warn({ event: "auth.login.failed", email }, "Failed login attempt"); throw new InvalidCredentialsError(); }
    const tokens = TokenService.issueTokens(user);
    const { passwordHash: _passwordHash, ...publicUser } = user;
    return { user: publicUser, ...tokens };
  },
};
export { EmailAlreadyRegisteredError, WeakPasswordError, InvalidCredentialsError, ValidationError };
