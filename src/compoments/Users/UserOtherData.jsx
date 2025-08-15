import { useState } from "react";

export default function UserOtherData({ user, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <div style={{ background: "#f6f6f6", padding: 8, borderRadius: 6 }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <strong>Other Data</strong>
        <button onClick={() => setOpen(s => !s)}>{open ? "Hide" : "Show"}</button>
      </div>

      {open && (
        <div style={{ marginTop: 8, display: "grid", gap: 6 }}>
          <div>Street: {user?.address?.street || <em>—</em>}</div>
          <div>City: {user?.address?.city || <em>—</em>}</div>
          <div>Zipcode: {user?.address?.zipcode || <em>—</em>}</div>
          <div>Company: {user?.company?.name || <em>—</em>}</div>
        </div>
      )}
    </div>
  );
}
