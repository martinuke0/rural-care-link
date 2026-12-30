interface Note {
  author: string;
  text: string;
  time: string;
}

export default function CareNote({ note }: { note: Note }) {
  return (
    <div className="border-l-4 border-emerald-500 pl-4">
      <div className="flex justify-between text-xs text-slate-500">
        <span className="font-medium text-slate-700">{note.author}</span>
        <span>{note.time}</span>
      </div>
      <p className="text-sm mt-1">{note.text}</p>
    </div>
  );
}