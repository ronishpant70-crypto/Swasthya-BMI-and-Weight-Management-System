import { useAuth as useSession } from "../context/useAuth";

export function useAuth() {
  const context = useSession();
  return { ...context, isAdmin: context.user?.role === "admin" };
}
