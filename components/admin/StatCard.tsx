import { LucideIcon } from "lucide-react";

interface StatCardProps {
  label: string;
  value: number | string;
  icon: LucideIcon;
  accent?: "gold" | "blue" | "green" | "red" | "gray";
}

const ACCENTS: Record<string, { bg: string; text: string; iconBg: string }> = {
  gold: { bg: "from-[#E5B22A]/10 to-white", text: "text-[#8a6a10]", iconBg: "bg-[#E5B22A]" },
  blue: { bg: "from-blue-50 to-white", text: "text-blue-700", iconBg: "bg-blue-600" },
  green: { bg: "from-green-50 to-white", text: "text-green-700", iconBg: "bg-green-600" },
  red: { bg: "from-red-50 to-white", text: "text-red-700", iconBg: "bg-red-600" },
  gray: { bg: "from-gray-50 to-white", text: "text-gray-700", iconBg: "bg-gray-600" },
};

export function StatCard({ label, value, icon: Icon, accent = "gray" }: StatCardProps) {
  const style = ACCENTS[accent];

  return (
    <div
      className={`rounded-2xl border border-gray-200 bg-gradient-to-br ${style.bg} p-5 shadow-sm transition-shadow hover:shadow-md`}
    >
      <div className="flex items-start justify-between">
        <div>
          <p className="text-xs font-medium uppercase tracking-wide text-gray-500">
            {label}
          </p>
          <p className={`mt-2 text-3xl font-bold ${style.text}`}>{value}</p>
        </div>
        <div className={`flex h-10 w-10 items-center justify-center rounded-xl ${style.iconBg}`}>
          <Icon className="h-5 w-5 text-white" />
        </div>
      </div>
    </div>
  );
}