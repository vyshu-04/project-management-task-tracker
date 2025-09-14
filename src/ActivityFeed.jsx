import React from "react";
import { useSelector } from "react-redux";

export default function ActivityFeed() {
  const notifications = useSelector((state) => state.notifications.list);

  return (
    <div className="activity-feed">
      <h3>Activity Feed</h3>

      {notifications.length === 0 && <p>No activities yet.</p>}

      {notifications.map((n) => (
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
  );
}
