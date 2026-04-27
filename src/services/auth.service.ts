import { findUserByEmail } from "../repositories/user.repository";
import { comparePassword } from "../utils/hash";
import { generateToken } from "../utils/jwt";

export const adminLogin = async (email: string, password: string) => {
  const user = await findUserByEmail(email.toLowerCase());

  if (!user) {
    throw { message: "Invalid email or password", statusCode: 401 };
  }

  if (user.role !== "ADMIN") {
    throw { message: "Forbidden", statusCode: 403 };
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw { message: "Invalid email or password", statusCode: 401 };
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
};

export const studentLogin = async (email: string, password: string) => {
  const user = await findUserByEmail(email.toLowerCase());

  if (!user) {
    throw { message: "Invalid email or password", statusCode: 401 };
  }

  if (user.role !== "STUDENT") {
    throw { message: "Forbidden", statusCode: 403 };
  }

  const isMatch = await comparePassword(password, user.password);

  if (!isMatch) {
    throw { message: "Invalid email or password", statusCode: 401 };
  }

  const token = generateToken({
    id: user.id,
    role: user.role,
  });

  return {
    token,
    user: {
      id: user.id,
      email: user.email,
      role: user.role,
    },
  };
};