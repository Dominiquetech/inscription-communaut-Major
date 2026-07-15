import { cookies } from "next/headers";
import { verifierToken, SessionPayload } from "@/lib/auth/jwt";

export async function getSession(): Promise<SessionPayload | null> {
  const cookieStore = await cookies();
  const token = cookieStore.get("session_token")?.value;

  if (!token) return null;

  return verifierToken(token);
}