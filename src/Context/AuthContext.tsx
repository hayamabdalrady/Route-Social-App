import { createContext, useEffect, useState, type ReactNode } from "react";
import {jwtDecode} from "jwt-decode";

export type UserType = {
  _id: string;
  name: string;
  username?: string;
  email?: string;
  photo?: string;
  cover?: string;
};

type authType = {
  token: string | null;
  user?: UserType | null;
  userId?: string | null
  AddTokenData: (token: string, userData?: UserType) => void;
  removeToken: () => void;
};

export const AuthContext = createContext<authType | null>(null);

export function AuthContextProvider({ children }: { children: ReactNode }) {
  const [token, setToken] = useState<null | string>(() => {
    return localStorage.getItem("token");
  });
  const [userId, setUserId] = useState();
  
  const [user, setUser] = useState<UserType | null>(() => {
    const saved = localStorage.getItem("user");
    return saved ? JSON.parse(saved) : null;
  });

  function AddTokenData(token: string, userData?: UserType) {
    localStorage.setItem("token", token);
    setToken(token);
    
    if (userData) {
      localStorage.setItem("user", JSON.stringify(userData));
      setUser(userData);
    }
  }

  useEffect(()=>{
    if(localStorage.getItem("token")){
AddUserId(localStorage.getItem("token"));
    }
  })

  function AddUserId(token){
    const data = jwtDecode(token)
    setUserId(data.user)
  }

  function removeToken() {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    setToken(null);
    setUser(null);
  }

  return (
    <AuthContext.Provider value={{ token, user, AddTokenData, removeToken, userId }}>
      {children}
    </AuthContext.Provider>
  );
}
