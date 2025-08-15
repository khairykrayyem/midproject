import { useState } from "react";
import { useDb } from "../../store/DbContext.jsx";

export default function UserEditor({ user, onClose }) {
  const { dispatch } = useDb();

  const [form, setForm] = useState({
    name: user?.name || "",
    email: user?.email || "",
    street: user?.address?.street || "",
    city: user?.address?.city || "",
    zipcode: user?.address?.zipcode || "",
    company: user?.company?.name || "",
  });

  const save = () => {
    if (!form.name.trim() || !form.email.trim()) return;
    dispatch({
      type: "UPDATE_USER",
      payload: {
        id: user.id,
        patch: {
          name: form.name.trim(),
          email: form.email.trim(),
          address: { street: form.street, city: form.city, zipcode: form.zipcode },
          company: { name: form.company },
        },
      },
    });
    onClose?.();
  };

  return (
    <div style={{ display: "grid", gap: 6 }}>
      <input placeholder="Name" value={form.name} onChange={e=>setForm({ ...form, name: e.target.value })} />
      <input placeholder="Email" value={form.email} onChange={e=>setForm({ ...form, email: e.target.value })} />
      <input placeholder="Street" value={form.street} onChange={e=>setForm({ ...form, street: e.target.value })} />
      <input placeholder="City" value={form.city} onChange={e=>setForm({ ...form, city: e.target.value })} />
      <input placeholder="Zipcode" value={form.zipcode} onChange={e=>setForm({ ...form, zipcode: e.target.value })} />
      <input placeholder="Company" value={form.company} onChange={e=>setForm({ ...form, company: e.target.value })} />

      <div style={{ display: "flex", gap: 8 }}>
        <button onClick={save}>Save</button>
        <button onClick={() => onClose?.()}>Cancel</button>
      </div>
    </div>
  );
}
