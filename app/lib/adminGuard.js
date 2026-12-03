import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { verifyToken, COOKIE_NAME } from "./auth";

/* 관리자 확인 — middleware 와 별도로 각 화면·API 에서 한 번 더 확인합니다(middleware 우회 대비).
   응답 모양은 middleware 와 같습니다. */
export async function isAdmin() {
  const c = await cookies();
  return verifyToken(c.get(COOKIE_NAME)?.value);
}

export async function requireAdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
}

export async function adminApiDenied() {
  return (await isAdmin()) ? null : Response.json({ error: "unauthorized" }, { status: 401 });
}
