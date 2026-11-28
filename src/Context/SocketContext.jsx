
import { createContext, useContext, useEffect, useState } from "react";
import { AuthContext } from "./AuthContext";
import { io } from "socket.io-client";

export const SocketContext = createContext(null);

export const SocketProvider = ({ children }) => {
  const { user, loading } = useContext(AuthContext);

  const [socket, setSocket] = useState(null);
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    if (loading) return;

    if (!user?._id) {
      setNotifications([]);
      setSocket(null);
      return;
    }

    const token = localStorage.getItem("rental_accessToken");

    if (!token) {
      console.error("Socket token not found");
      return;
    }

    const socketInstance = io(
      import.meta.env.VITE_SOCKET_URL || "http://localhost:5000",
      {
        auth: { token },
        transports: ["websocket", "polling"]
      }
    );

    setSocket(socketInstance);

    socketInstance.on("connect", () => {
      console.log("Socket Connected:", socketInstance.id);
    });

    socketInstance.on("connect_error", (err) => {
      console.error("Socket Error:", err.message);
    });

   socketInstance.on("notification", (newNotification) => {
    console.log("New Notification:", newNotification);

    setNotifications((prev) => {
        const exists = prev.some(
            notification => notification._id === newNotification._id
        );

        if (exists) return prev;

        return [newNotification, ...prev];
    });
});

    return () => {
      socketInstance.disconnect();
    };

  }, [user?._id, loading]);

  return (
    <SocketContext.Provider
      value={{ socket, notifications, setNotifications }}
    >
      {children}
    </SocketContext.Provider>
  );
};
