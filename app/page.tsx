"use client";

import { PieChart, Pie, Cell, ResponsiveContainer } from "recharts";

// Data for all charts
const locationData = [
  { name: "Rural", value: 57, color: "#4ADE80" },
  { name: "Urban", value: 27, color: "#3B82F6" },
  { name: "Slum", value: 17, color: "#F97316" },
];

const casteData = [
  { name: "SC", value: 29, color: "#EF4444" },
  { name: "ST", value: 35, color: "#4ADE80" },
  { name: "General", value: 13, color: "#F97316" },
  { name: "OBC", value: 23, color: "#FACC15" },
];

const workingStatusData = [
  { name: "Self-Employed", value: 38, color: "#4ADE80" },
  { name: "Daily Wage Worker", value: 32, color: "#3B82F6" },
  { name: "Not Working", value: 13, color: "#F97316" },
  { name: "Employed", value: 18, color: "#FACC15" },
];

const maritalStatusData = [
  { name: "Married", value: 71, color: "#4ADE80" },
  { name: "Divorced", value: 3, color: "#EF4444" },
  { name: "Widowed", value: 10, color: "#F97316" },
  { name: "Unmarried", value: 17, color: "#FACC15" },
];

const religionData = [
  { name: "Hindu", value: 65, color: "#3B82F6" },
  { name: "Muslim", value: 15, color: "#4ADE80" },
  { name: "Christian", value: 13, color: "#FACC15" },
  { name: "Sarna", value: 8, color: "#F97316" },
];

const tribalData = [
  { name: "Tribal", value: 40, color: "#4ADE80" },
  { name: "Non-Tribal", value: 60, color: "#FACC15" },
];

// Custom label component for pie charts
interface LabelProps {
  cx?: number;
  cy?: number;
  midAngle?: number;
  outerRadius?: number;
  name?: string;
  value?: number;
  payload?: { color: string };
}

const renderCustomLabel = (props: LabelProps) => {
  const { cx = 0, cy = 0, midAngle = 0, outerRadius = 0, name = "", value = 0, payload } = props;
  const color = payload?.color || "#fff";
  const RADIAN = Math.PI / 180;
  const radius = outerRadius + 30;
  const x = cx + radius * Math.cos(-midAngle * RADIAN);
  const y = cy + radius * Math.sin(-midAngle * RADIAN);

  return (
    <text
      x={x}
      y={y}
      fill={color}
      textAnchor={x > cx ? "start" : "end"}
      dominantBaseline="central"
      fontSize={12}
    >
      {`${name}: ${value}%`}
    </text>
  );
};

// Pie Chart Component
function ChartCard({
  title,
  data,
}: {
  title: string;
  data: { name: string; value: number; color: string }[];
}) {
  return (
    <div className="bg-zinc-900 rounded-lg p-4 border border-zinc-800">
      <h3 className="text-white text-sm font-medium mb-4">{title}</h3>
      <div className="h-64">
        <ResponsiveContainer width="100%" height="100%">
          <PieChart>
            <Pie
              data={data}
              cx="50%"
              cy="50%"
              innerRadius={0}
              outerRadius={70}
              dataKey="value"
              label={renderCustomLabel}
              labelLine={false}
            >
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={entry.color} stroke="none" />
              ))}
            </Pie>
          </PieChart>
        </ResponsiveContainer>
      </div>
    </div>
  );
}

// Stat Card Component
function StatCard({
  icon,
  label,
  value,
  color,
}: {
  icon: React.ReactNode;
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className={`${color} rounded-lg p-4 min-w-[140px]`}>
      <div className="flex items-center gap-2 text-zinc-300 text-xs mb-1">
        {icon}
        <span>{label}</span>
      </div>
      <div className="text-white text-2xl font-bold">{value}</div>
    </div>
  );
}

export default function AnalyticsPage() {
  const navItems = ["Overview", "Learners", "Lessons", "Content", "Assignments", "Analytics"];

  return (
    <div className="min-h-screen bg-black text-white">
      {/* Header */}
      <header className="border-b border-zinc-800 px-6 py-3">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 bg-gradient-to-br from-purple-500 to-pink-500 rounded-lg flex items-center justify-center text-xs font-bold">
              P
            </div>
            <div>
              <div className="text-sm font-semibold">PRAGYVA</div>
              <div className="text-xs text-zinc-400">Admin Dashboard - Welcome back, Administrator</div>
            </div>
          </div>
          <button className="flex items-center gap-2 text-zinc-400 hover:text-white text-sm">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
            </svg>
            Logout
          </button>
        </div>
      </header>

      {/* Navigation */}
      <nav className="border-b border-zinc-800 px-6">
        <div className="flex gap-1">
          {navItems.map((item) => (
            <button
              key={item}
              className={`px-4 py-3 text-sm flex items-center gap-2 ${
                item === "Analytics"
                  ? "text-white border-b-2 border-white"
                  : "text-zinc-400 hover:text-white"
              }`}
            >
              {item === "Overview" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6" />
                </svg>
              )}
              {item === "Learners" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197m13.5-9a2.5 2.5 0 11-5 0 2.5 2.5 0 015 0z" />
                </svg>
              )}
              {item === "Lessons" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
                </svg>
              )}
              {item === "Content" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 5H6a2 2 0 00-2 2v11a2 2 0 002 2h11a2 2 0 002-2v-5m-1.414-9.414a2 2 0 112.828 2.828L11.828 15H9v-2.828l8.586-8.586z" />
                </svg>
              )}
              {item === "Assignments" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5H7a2 2 0 00-2 2v12a2 2 0 002 2h10a2 2 0 002-2V7a2 2 0 00-2-2h-2M9 5a2 2 0 002 2h2a2 2 0 002-2M9 5a2 2 0 012-2h2a2 2 0 012 2m-6 9l2 2 4-4" />
                </svg>
              )}
              {item === "Analytics" && (
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                </svg>
              )}
              {item}
            </button>
          ))}
        </div>
      </nav>

      {/* Main Content */}
      <main className="p-6">
        {/* Title Section */}
        <div className="flex items-start justify-between mb-6">
          <div>
            <h1 className="text-xl font-semibold mb-1">Vulnerability Factor Analytics</h1>
            <p className="text-zinc-400 text-sm">
              Analyze demographic and vulnerability factors across all learners
            </p>
          </div>
          <button className="flex items-center gap-2 bg-zinc-800 hover:bg-zinc-700 text-white px-4 py-2 rounded-lg text-sm border border-zinc-700">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-4l-4 4m0 0l-4-4m4 4V4" />
            </svg>
            View & Export Analytics
          </button>
        </div>

        {/* Stat Cards */}
        <div className="flex gap-4 mb-6 flex-wrap">
          <StatCard
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
              </svg>
            }
            label="Location Types"
            value={3}
            color="bg-blue-900/50"
          />
          <StatCard
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z" />
              </svg>
            }
            label="Caste Categories"
            value={4}
            color="bg-purple-900/50"
          />
          <StatCard
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 13.255A23.931 23.931 0 0112 15c-3.183 0-6.22-.62-9-1.745M16 6V4a2 2 0 00-2-2h-4a2 2 0 00-2 2v2m4 6h.01M5 20h14a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
              </svg>
            }
            label="Working Status"
            value={4}
            color="bg-emerald-900/50"
          />
          <StatCard
            icon={
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
              </svg>
            }
            label="Marital Status"
            value={4}
            color="bg-rose-900/50"
          />
        </div>

        {/* Charts Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <ChartCard title="Location Distribution" data={locationData} />
          <ChartCard title="Caste Distribution" data={casteData} />
          <ChartCard title="Working Status" data={workingStatusData} />
          <ChartCard title="Marital Status" data={maritalStatusData} />
          <ChartCard title="Religion Distribution" data={religionData} />
          <ChartCard title="Tribal Status" data={tribalData} />
        </div>
      </main>
    </div>
  );
}
