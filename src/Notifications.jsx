import React, { useEffect, useState } from "react";
import { useSelector, useDispatch } from "react-redux";
import { clearNotifications } from "./redux/notificationSlice";

export default function Notifications() {
  const notifications = useSelector((state) => state.notifications.list);
  const dispatch = useDispatch();

  const [visible, setVisible] = useState(false); 
  const [displayed, setDisplayed] = useState([]); 

  useEffect(() => {
    if (notifications.length > 0) {
      setDisplayed(notifications);
      setVisible(true);

      const timer = setTimeout(() => {
        setVisible(false);
      }, 3000); 

      return () => clearTimeout(timer);
    }
  }, [notifications]);

  return (
    <div style={{ position: "fixed", top: "20px", right: "20px", zIndex: 1000 }}>
      {/* Notification icon/button */}
      <button
        onClick={() => setVisible(!visible)}
        style={{
          padding: "6px 12px",
          borderRadius: "6px",
          border: "none",
          backgroundColor: "#6b73ff",
          color: "#fff",
          cursor: "pointer",
          marginBottom: "5px",
        }}
      >
        Notifications ({notifications.length})
      </button>

      {/* Panel */}
      {visible && (
        <div
          className="notifications"
          style={{
            width: "260px",
            background: "#fff",
            borderRadius: "12px",
            padding: "15px",
            boxShadow: "0 6px 20px rgba(0,0,0,0.15)",
            maxHeight: "350px",
            overflowY: "auto",
          }}
        >
          <h4>Notifications</h4>
          <button onClick={() => dispatch(clearNotifications())}>Clear All</button>

          {displayed.length === 0 && <p>No notifications</p>}

          {displayed.map((n) => (
            <div
              key={n.id}
              style={{
                borderBottom: "1px solid #eee",
                padding: "5px 0",
              }}
            >
              <p style={{ margin: 0 }}>{n.message}</p>
              <small>{n.time}</small>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
