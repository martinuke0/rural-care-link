import FamilyDashboard from "@/components/FamilyDashboard";

export default function Home() {
  return (
    <main className="max-w-4xl mx-auto px-4 py-10">
      <header className="mb-8">
        <h1 className="text-3xl font-bold">Rural Care Link</h1>
        <p className="text-slate-600 mt-1">Simple coordination for aging in place. Check-ins, notes, and shared updates for rural families.</p>
      </header>
      <FamilyDashboard />
    </main>
  );
}