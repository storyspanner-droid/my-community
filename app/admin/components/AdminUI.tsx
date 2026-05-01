export function DashboardCard({ title, value }: { title: string; value: number }) {
  return (
    <div className="bg-gray-900 border border-gray-700 p-6 rounded-xl">
      <p className="text-gray-400 text-sm">{title}</p>
      <p className="text-3xl font-bold mt-2">{value}</p>
    </div>
  );
}

export function EmptyMessage({ text }: { text: string }) {
  return (
    <div className="bg-gray-900 border border-gray-700 rounded-xl p-8 text-center text-gray-400">
      {text}
    </div>
  );
}
