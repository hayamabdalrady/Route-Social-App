import { useContext, type ReactNode } from "react";
import { AuthContext } from "../Context/AuthContext";
import { Navigate } from "react-router";

export function ProtectedRouting({ children }: { children: ReactNode }) {
  const { token } = useContext(AuthContext);
  if (token) {
    return children;
  } else {
    return <Navigate to={"/auth/login"} />;
  }
}
