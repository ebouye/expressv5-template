import bcrypt from "bcrypt";

// Variables
const SALT_ROUNDS = 12;

// Functions

/**
 * Get a hash from the password.
 * @param plainTextPassword string
 * @returns string
 */
function getHash(plainTextPassword: string): Promise<string> {
  return bcrypt.hash(plainTextPassword, SALT_ROUNDS);
}

/**
 * See if a password passes the hash.
 * @param plainTextPassword string
 * @param passwordHashed string
 * @returns boolean
 */
function compare(
  plainTextPassword: string,
  passwordHashed: string
): Promise<boolean> {
  return bcrypt.compare(plainTextPassword, passwordHashed);
}

// Export defaults
export default {
  getHash,
  compare,
};
