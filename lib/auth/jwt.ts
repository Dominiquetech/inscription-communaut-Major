import { SignJWT, jwtVerify } from "jose";

const JWT_SECRET = new TextEncoder().encode(process.env.JWT_SECRET);
const DUREE_SESSION = "8h";

export interface SessionPayload {
  adminId: string;
  email: string;
  role: "SUPER_ADMIN" | "OPERATEUR";
}

export async function creerToken(payload: SessionPayload): Promise<string> {
  return new SignJWT({ ...payload })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(DUREE_SESSION)
    .sign(JWT_SECRET);
}

export async function verifierToken(
  token: string
): Promise<SessionPayload | null> {
  try {
    const { payload } = await jwtVerify(token, JWT_SECRET);
    return payload as unknown as SessionPayload;
  } catch {
    return null;
  }
}