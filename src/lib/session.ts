import { cookies } from "next/headers";
import jwt from "jsonwebtoken";
import prisma from "@/lib/prisma";

// getSession(): who is the logged-in user?
// - returns the user if the session is valid
// - returns null if not
export async function getSession() {
  // ===== CHECK 1: is there a token in the cookie? 
  const cookieStore = await cookies();
  const token = cookieStore.get("token")?.value;
  if (!token) {
    return null;
  }

  // ===== CHECK 2: is the token signature valid?
  const JWT_SECRET = process.env.JWT_SECRET;
  if (!JWT_SECRET) {
    return null;
  }
  let userId;
  try {
    const tokenVerify = jwt.verify(token, JWT_SECRET) as { userId: number };
    userId = tokenVerify.userId;
  } catch (error) {
    return null;
  }

  // ===== CHECK 3: is the token still in the Token table? 
  const tokenDbExiste = await prisma.token.findUnique({ where: { token } });
  if (!tokenDbExiste) {
    return null;
  }
  if (tokenDbExiste.expiresAt < new Date()) {
    return null;
  }

  // ===== RESULT: get the user
  const user = await prisma.user.findUnique({
    where: { idUser: userId },
    select: { idUser: true, firstName: true },
  });
  if (!user) {
    return null;
  }

  return user;
}