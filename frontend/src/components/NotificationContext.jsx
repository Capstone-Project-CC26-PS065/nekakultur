import { createContext, useCallback, useContext, useRef, useState } from "react";
import NotificationCard from "./NotificationCard";

const NotificationContext = createContext(null);

export const useNotification = () => {
  const context = useContext(NotificationContext);
  if (!context) {
    throw new Error("useNotification harus digunakan di dalam NotificationProvider.");
  }
  return context;
};

export function NotificationProvider({ children }) {
  const [notifications, setNotifications] = useState([]);
  const nextId = useRef(0);

  const showNotification = useCallback((message, type = "info") => {
    const id = ++nextId.current;
    setNotifications((current) =>
      [...current, { id, message, type }].slice(-4)
    );
    return id;
  }, []);

  const dismissNotification = useCallback((id) => {
    setNotifications((current) =>
      current.filter((notification) => notification.id !== id)
    );
  }, []);

  return (
    <NotificationContext.Provider
      value={{ showNotification, dismissNotification }}
    >
      {children}
      <div className="notification-stack" aria-live="polite">
        {notifications.map((notification) => (
          <NotificationCard
            key={notification.id}
            notification={notification}
            onClose={dismissNotification}
          />
        ))}
      </div>
    </NotificationContext.Provider>
  );
}
