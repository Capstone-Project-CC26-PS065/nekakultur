import { useEffect } from "react";
import "./NotificationCard.css";

const notificationTypes = {
  success: { title: "Berhasil", icon: "✓" },
  error: { title: "Terjadi kesalahan", icon: "!" },
  warning: { title: "Perhatian", icon: "!" },
  info: { title: "Informasi", icon: "i" },
};

function NotificationCard({ notification, onClose }) {
  const type = notificationTypes[notification.type]
    ? notification.type
    : "info";
  const { title, icon } = notificationTypes[type];

  useEffect(() => {
    const timeout = window.setTimeout(
      () => onClose(notification.id),
      5000
    );
    return () => window.clearTimeout(timeout);
  }, [notification.id, onClose]);

  return (
    <section
      className={`notification-card notification-card--${type}`}
      role={type === "error" ? "alert" : "status"}
    >
      <span className="notification-card__icon" aria-hidden="true">
        {icon}
      </span>
      <div className="notification-card__content">
        <strong>{title}</strong>
        <p>{notification.message}</p>
      </div>
      <button
        className="notification-card__close"
        type="button"
        aria-label="Tutup notifikasi"
        onClick={() => onClose(notification.id)}
      >
        ×
      </button>
    </section>
  );
}

export default NotificationCard;
