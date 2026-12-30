"use client";

import { useState } from "react";
import CheckInForm from "./CheckInForm";
import CareNote from "./CareNote";

interface CheckIn {
  id: string;
  time: string;
  status: string;
  notes: string;
}

export default function FamilyDashboard() {
  const [checkIns, setCheckIns] = useState<CheckIn[]>([
    { id: "1", time: "Today 8:00 AM", status: "Good", notes: "Took morning meds. Ate breakfast." },
    { id: "2", time: "Yesterday 7:30 PM", status: "Good", notes: "Evening walk. No issues." },
  ]);
  const [notes, setNotes] = useState([
    { id: "n1", author: "Daughter", text: "Doctor appointment Thursday at 10am — need transport.", time: "2 days ago" },
    { id: "n2", author: "Home Health", text: "Blood pressure stable. Continue current plan.", time: "1 week ago" },
  ]);

  const addCheckIn = (status: string, note: string) => {
    setCheckIns([
      { id: Date.now().toString(), time: new Date().toLocaleString(), status, notes: note },
      ...checkIns,
    ]);
  };

  return (
    <div className="space-y-8">
      <section className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Daily Check-in</h2>
        <CheckInForm onSubmit={addCheckIn} />
      </section>

      <section className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Recent Check-ins</h2>
        <div className="space-y-3">
          {checkIns.map((c) => (
            <div key={c.id} className="border-b pb-3 last:border-0">
              <div className="flex justify-between text-sm">
                <span className="font-medium">{c.time}</span>
                <span className={c.status === "Good" ? "text-green-600" : "text-amber-600"}>{c.status}</span>
              </div>
              <p className="text-sm text-slate-600 mt-1">{c.notes}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="bg-white rounded-xl shadow-sm border p-6">
        <h2 className="text-xl font-semibold mb-4">Shared Care Notes</h2>
        <div className="space-y-4">
          {notes.map((n) => (
            <CareNote key={n.id} note={n} />
          ))}
        </div>
        <p className="text-xs text-slate-500 mt-4">In production: real-time sync for family + providers.</p>
      </section>
    </div>
  );
}