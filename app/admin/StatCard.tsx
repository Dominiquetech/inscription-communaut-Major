export function StatCard({
  label,
  value,
  accent,
}: {
  label: string;
  value: number | string;
  accent?: "blue" | "orange" | "green" | "red";
}) {
  const couleurs = {
    blue: "text-blue-600",
    orange: "text-orange-600",
    green: "text-green-600",
    red: "text-red-600",
  };

  return (
    <div className="rounded-lg border border-gray-200 bg-white p-4">
      <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
        {label}
      </p>
      <p className={`mt-1 text-2xl font-bold ${couleurs[accent ?? "blue"]}`}>
        {value}
      </p>
    </div>
  );
}