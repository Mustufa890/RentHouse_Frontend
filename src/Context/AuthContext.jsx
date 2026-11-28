
import React, { createContext, useEffect, useState } from "react";
import { getProfile, LogoutUser } from "../api/auth";

export const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  const checkAuth = async () => {

    const accessToken = localStorage.getItem("rental_accessToken");

    if (!accessToken) {
      setUser(null);
      setLoading(false);
      return;
    }

    try {
      const response = await getProfile();
      setUser(response.data.user);

    } catch (err) {
      setUser(null);

      localStorage.removeItem("rental_accessToken");
      localStorage.removeItem("rental_refreshToken");

    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    checkAuth();
  }, []);

  const login = (userData, accessToken, refreshToken) => {

    localStorage.setItem("rental_accessToken", accessToken);
    localStorage.setItem("rental_refreshToken", refreshToken);

    setUser(userData);
  };

  const logout = async () => {

    try {
      await LogoutUser();

    } catch (err) {
      console.error("Backend logout error:", err);

    } finally {
      localStorage.removeItem("rental_accessToken");
      localStorage.removeItem("rental_refreshToken");

      setUser(null);
    }
  };

  return (
    <AuthContext.Provider
      value={{
        user,
        setUser,
        loading,
        login,
        logout,
        checkAuth
      }}
    >
      {children}
    </AuthContext.Provider>
  );
};
