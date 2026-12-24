import { useContext, type ReactNode } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router";

export function ProtectedRouting({ children }: { children: ReactNode }) {
  const auth = useContext(AuthContext);
  const token = auth?.token;

  if (token) {
    return <>{children}</>;
  }

  return <Navigate to="/auth" replace />;
}
