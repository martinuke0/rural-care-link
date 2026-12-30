"use client";

import { useState } from "react";

interface Props {
  onSubmit: (status: string, note: string) => void;
}

export default function CheckInForm({ onSubmit }: Props) {
  const [status, setStatus] = useState("Good");
  const [note, setNote] = useState("");

  const handle = (e: React.FormEvent) => {
    e.preventDefault();
    if (!note.trim()) return;
    onSubmit(status, note);
    setNote("");
  };

  return (
    <form onSubmit={handle} className="space-y-3">
      <div className="flex gap-3">
        <select
          value={status}
          onChange={(e) => setStatus(e.target.value)}
          className="border rounded-lg px-3 py-2 text-sm"
        >
          <option>Good</option>
          <option>Needs attention</option>
          <option>Urgent</option>
        </select>
        <input
          value={note}
          onChange={(e) => setNote(e.target.value)}
          placeholder="How are things? Meds, meals, mobility..."
          className="flex-1 border rounded-lg px-3 py-2 text-sm"
          required
        />
      </div>
      <button type="submit" className="bg-emerald-600 text-white px-5 py-2 rounded-lg text-sm font-medium hover:bg-emerald-700">
        Log Check-in
      </button>
    </form>
  );
}