import React, { useMemo, useState } from "react";
import { createRoot } from "react-dom/client";
import {
  BarChart3,
  Bell,
  BriefcaseBusiness,
  ChevronDown,
  ChevronRight,
  CircleHelp,
  Code2,
  Download,
  Grid2X2,
  LineChart,
  Mail,
  MoreVertical,
  Plus,
  Send,
  Settings,
  Sparkles,
  Upload,
  Users,
  Zap,
} from "lucide-react";
import "./styles.css";

const jobs = [
  {
    id: "pm",
    title: "Product Marketing Manager",
    flow: "Sim-first",
    imported: 38,
    deadline: "Jun 15",
    status: "2 actions",
    statusTone: "action",
    icon: BriefcaseBusiness,
    accent: "indigo",
    pipeline: {
      imported: { count: 38, percent: 100 },
      simInvited: { count: 26, percent: 68 },
      simCompleted: { count: 19, percent: 73 },
      scorePassed: { count: 10, percent: 53 },
      exported: { count: 5, percent: 50 },
      bottleneck: 7,
    },
    candidates: [
      { name: "Nguyen Linh", location: "Ho Chi Minh", experience: "3 yrs", score: 88, status: "Passed", source: "Referral", action: "Review" },
      { name: "Tran Minh", location: "Ha Noi", experience: "5 yrs", score: 82, status: "Passed", source: "Job board", action: "Review" },
      { name: "Le Bao", location: "Da Nang", experience: "2 yrs", score: 74, status: "Passed", source: "Direct", action: "Review" },
      { name: "Pham Hoa", location: "Ho Chi Minh", experience: "1 yr", score: null, status: "In progress", source: "Job board", action: "View" },
    ],
  },
  {
    id: "data",
    title: "Data Analyst",
    flow: "CV-first",
    imported: 61,
    deadline: "Jun 20",
    status: "On track",
    statusTone: "success",
    icon: BarChart3,
    accent: "mint",
    pipeline: {
      imported: { count: 61, percent: 100 },
      simInvited: { count: 52, percent: 85 },
      simCompleted: { count: 44, percent: 72 },
      scorePassed: { count: 28, percent: 64 },
      exported: { count: 12, percent: 43 },
      bottleneck: 8,
    },
    candidates: [
      { name: "Mai Anh", location: "Ha Noi", experience: "2 yrs", score: 91, status: "Passed", source: "LinkedIn", action: "Review" },
      { name: "Hoang Nam", location: "Ho Chi Minh", experience: "4 yrs", score: 84, status: "Passed", source: "Referral", action: "Review" },
      { name: "Bao Tran", location: "Da Nang", experience: "2 yrs", score: 76, status: "Passed", source: "Job board", action: "Review" },
      { name: "Kim Nguyen", location: "Ha Noi", experience: "1 yr", score: null, status: "In progress", source: "Direct", action: "View" },
    ],
  },
  {
    id: "fe",
    title: "Frontend Engineer",
    flow: "CV-first",
    imported: 24,
    deadline: "Jun 30",
    status: "Reviewing",
    statusTone: "review",
    icon: Code2,
    accent: "indigo",
    pipeline: {
      imported: { count: 24, percent: 100 },
      simInvited: { count: 20, percent: 83 },
      simCompleted: { count: 13, percent: 65 },
      scorePassed: { count: 8, percent: 62 },
      exported: { count: 3, percent: 38 },
      bottleneck: 4,
    },
    candidates: [
      { name: "Thanh Pham", location: "Ho Chi Minh", experience: "3 yrs", score: 89, status: "Passed", source: "Referral", action: "Review" },
      { name: "Quoc Anh", location: "Ha Noi", experience: "2 yrs", score: 81, status: "Passed", source: "Job board", action: "Review" },
      { name: "Minh Duc", location: "Da Nang", experience: "4 yrs", score: 70, status: "Passed", source: "Direct", action: "Review" },
      { name: "Lan Nguyen", location: "Ho Chi Minh", experience: "1 yr", score: null, status: "In progress", source: "Job board", action: "View" },
    ],
  },
];

const menuItems = [
  { label: "Dashboard", icon: Grid2X2, active: true },
  { label: "Jobs", icon: BriefcaseBusiness },
  { label: "Candidates", icon: Users },
  { label: "Invitations", icon: Send },
  { label: "Analytics", icon: LineChart },
  { label: "Settings", icon: Settings },
];

function App() {
  const [selectedJobId, setSelectedJobId] = useState(jobs[0].id);
  const selectedJob = useMemo(
    () => jobs.find((job) => job.id === selectedJobId) ?? jobs[0],
    [selectedJobId],
  );

  return (
    <div className="min-h-screen bg-[#FAFBFF] text-slate-950">
      <div className="flex min-h-screen">
        <Sidebar />
        <main className="flex-1 px-5 py-6 lg:px-8">
          <Header />
          <section className="mt-8 grid gap-5 xl:grid-cols-[1fr_1.3fr_1.5fr]">
            <MetricCard />
            <CompletionCard />
            <RecommendedActionCard selectedJob={selectedJob} />
          </section>
          <section className="mt-6 grid gap-5 xl:grid-cols-[0.9fr_1.1fr]">
            <JobOverview selectedJobId={selectedJobId} onSelect={setSelectedJobId} />
            <PipelinePanel selectedJob={selectedJob} />
          </section>
          <CandidateTable selectedJob={selectedJob} />
        </main>
      </div>
    </div>
  );
}

function Sidebar() {
  return (
    <aside className="hidden min-h-screen w-[240px] flex-col border-r border-brand-border bg-white px-4 py-7 shadow-[8px_0_40px_rgba(17,24,39,0.03)] lg:flex">
      <div className="mb-10 flex items-center gap-3 px-2">
        <div className="grid size-10 place-items-center rounded-full border-2 border-brand-indigo text-brand-indigo shadow-[0_0_0_6px_rgba(33,217,155,0.12)]">
          <Sparkles className="size-5" />
        </div>
        <div>
          <div className="text-lg font-extrabold tracking-normal text-brand-indigo">
            <span className="text-brand-mintBright">#</span>EDTRONAUT
          </div>
          <p className="text-xs font-medium text-slate-500">Recruiter workspace</p>
        </div>
      </div>
      <nav className="space-y-2">
        {menuItems.map((item) => (
          <button
            key={item.label}
            className={`flex h-12 w-full items-center gap-3 rounded-lg px-4 text-left text-sm font-semibold transition ${
              item.active
                ? "bg-brand-purple text-brand-deep shadow-sm"
                : "text-slate-700 hover:bg-slate-50 hover:text-brand-deep"
            }`}
          >
            <item.icon className="size-5" />
            {item.label}
          </button>
        ))}
      </nav>
      <div className="mt-auto rounded-xl border border-brand-border bg-white p-3 shadow-sm">
        <div className="flex items-center gap-3">
          <div className="grid size-10 place-items-center rounded-full bg-brand-purple text-sm font-bold text-brand-deep">
            NL
          </div>
          <div className="min-w-0 flex-1">
            <p className="truncate text-sm font-bold">Nguyen Linh</p>
            <p className="text-xs text-slate-500">Recruiter</p>
          </div>
          <ChevronDown className="size-4 text-slate-500" />
        </div>
      </div>
    </aside>
  );
}

function Header() {
  return (
    <header className="flex flex-col gap-5 md:flex-row md:items-start md:justify-between">
      <div>
        <h1 className="text-3xl font-extrabold tracking-normal text-slate-950">Welcome back, Linh! <span aria-hidden>👋</span></h1>
        <p className="mt-2 text-base font-medium text-slate-500">Here's what's happening with your simulations today.</p>
      </div>
      <div className="flex flex-wrap items-center gap-3">
        <button className="btn-secondary">
          <Upload className="size-4" />
          Import CSV
        </button>
        <button className="btn-primary">
          <Plus className="size-4" />
          New job
        </button>
        <button className="icon-button relative" aria-label="Notifications">
          <Bell className="size-5" />
          <span className="absolute right-2 top-2 size-2 rounded-full bg-brand-indigo" />
        </button>
        <button className="icon-button" aria-label="Help">
          <CircleHelp className="size-5" />
        </button>
      </div>
    </header>
  );
}

function MetricCard() {
  return (
    <article className="card flex min-h-48 items-center gap-8 p-7">
      <div className="grid size-16 place-items-center rounded-full bg-emerald-50 text-emerald-600">
        <Mail className="size-8" />
      </div>
      <div>
        <p className="text-sm font-semibold">Simulations sent</p>
        <p className="mt-3 text-4xl font-extrabold tracking-normal">148</p>
        <p className="mt-4 text-sm font-bold text-emerald-600">+18% <span className="font-semibold text-slate-500">vs last month</span></p>
      </div>
    </article>
  );
}

function CompletionCard() {
  return (
    <article className="card flex min-h-48 items-center justify-between gap-6 p-7">
      <div>
        <p className="text-sm font-semibold">Completion rate</p>
        <p className="mt-3 text-4xl font-extrabold tracking-normal">71%</p>
        <p className="mt-2 text-sm font-medium text-slate-500">Benchmark: 65%</p>
        <button className="mt-5 rounded-lg border border-emerald-200 px-5 py-2.5 text-sm font-bold text-emerald-600 transition hover:bg-emerald-50">
          View queue
        </button>
      </div>
      <div className="relative grid size-36 place-items-center">
        <svg className="size-full -rotate-90" viewBox="0 0 120 120">
          <circle cx="60" cy="60" r="50" fill="none" stroke="#E8F8F1" strokeWidth="10" />
          <circle
            cx="60"
            cy="60"
            r="50"
            fill="none"
            stroke="#21D99B"
            strokeWidth="10"
            strokeLinecap="round"
            strokeDasharray={`${2 * Math.PI * 50 * 0.71} ${2 * Math.PI * 50}`}
          />
        </svg>
        <Sparkles className="absolute size-8 text-amber-400" />
      </div>
    </article>
  );
}

function RecommendedActionCard({ selectedJob }) {
  return (
    <article className="card min-h-48 border-indigo-200 bg-gradient-to-br from-white to-brand-purple/70 p-7">
      <div className="flex gap-4">
        <div className="grid size-14 shrink-0 place-items-center rounded-full bg-brand-purple text-brand-deep">
          <Sparkles className="size-7" />
        </div>
        <div>
          <p className="text-xs font-extrabold text-brand-indigo">Recommended action</p>
          <h2 className="mt-3 text-xl font-extrabold tracking-normal">Review {selectedJob.id === "pm" ? 12 : selectedJob.pipeline.scorePassed.count} completed simulations</h2>
          <p className="mt-2 max-w-md text-sm font-medium leading-6 text-slate-600">
            Start with {selectedJob.title} — {selectedJob.pipeline.bottleneck} candidates are waiting.
          </p>
          <div className="mt-5 flex flex-wrap gap-3">
            <button className="btn-primary">Review now</button>
            <button className="btn-secondary text-brand-deep">Send reminders</button>
          </div>
        </div>
      </div>
    </article>
  );
}

function JobOverview({ selectedJobId, onSelect }) {
  return (
    <section className="card p-5">
      <div className="mb-5 flex items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold tracking-normal">Job overview</h2>
          <p className="mt-2 text-sm font-medium text-slate-500">Track the status of your active simulations.</p>
        </div>
        <button className="btn-secondary px-4 py-2 text-sm">View all jobs</button>
      </div>
      <div className="space-y-4">
        {jobs.map((job) => {
          const selected = job.id === selectedJobId;
          return (
            <button
              key={job.id}
              onClick={() => onSelect(job.id)}
              className={`group flex w-full items-center gap-4 rounded-lg border p-4 text-left transition ${
                selected
                  ? "border-indigo-300 bg-brand-purple/70 shadow-sm"
                  : "border-brand-border bg-white hover:border-indigo-200 hover:bg-slate-50"
              }`}
            >
              <span className={`h-16 w-1 rounded-full ${selected ? "bg-brand-indigo" : job.accent === "mint" ? "bg-brand-mint" : "bg-indigo-300"}`} />
              <span className={`grid size-12 shrink-0 place-items-center rounded-full ${job.accent === "mint" ? "bg-emerald-50 text-emerald-500" : "bg-brand-purple text-brand-deep"}`}>
                <job.icon className="size-6" />
              </span>
              <span className="min-w-0 flex-1">
                <span className="flex flex-wrap items-center gap-3">
                  <span className="font-extrabold">{job.title}</span>
                  <StatusBadge tone={job.statusTone}>{job.status}</StatusBadge>
                </span>
                <span className="mt-2 block text-sm font-medium text-slate-500">
                  {job.flow} <span className="px-2">•</span> Imported {job.imported} <span className="px-2">•</span> Deadline {job.deadline}
                </span>
              </span>
              <span className="hidden items-center gap-4 text-sm font-medium text-slate-500 sm:flex">
                <Users className="size-4" />
                {job.imported}
              </span>
              <ChevronRight className="size-5 text-slate-500 transition group-hover:translate-x-0.5" />
            </button>
          );
        })}
      </div>
    </section>
  );
}

function PipelinePanel({ selectedJob }) {
  const rows = [
    ["Imported", selectedJob.pipeline.imported],
    ["Sim invited", selectedJob.pipeline.simInvited],
    ["Sim completed", selectedJob.pipeline.simCompleted],
    ["Score passed", selectedJob.pipeline.scorePassed],
    ["Exported", selectedJob.pipeline.exported],
  ];

  return (
    <section className="card p-5">
      <h2 className="text-lg font-extrabold tracking-normal">Simulation pipeline — {selectedJob.title}</h2>
      <div className="mt-4 rounded-lg border-l-4 border-indigo-400 bg-brand-purple/70 px-4 py-3 text-sm font-medium text-slate-600">
        <span className="font-bold text-brand-deep">Edtronaut tracks only the simulation layer.</span> CV screening and interview stages are managed in your ATS.
      </div>
      <div className="mt-6 space-y-5">
        {rows.map(([label, value], index) => (
          <div key={label} className="grid grid-cols-[140px_1fr_48px_48px] items-center gap-4 text-sm">
            <span className="font-semibold">{label}</span>
            <ProgressBar value={value.percent} tone={index === rows.length - 1 ? "mint" : "indigo"} />
            <span className="text-right font-extrabold">{value.count}</span>
            <span className="text-right font-medium text-slate-500">{value.percent}%</span>
          </div>
        ))}
      </div>
      <div className="mt-7 flex flex-wrap items-center justify-between gap-3 rounded-lg bg-orange-50 px-4 py-3 text-sm">
        <p className="font-medium text-slate-600">
          <Zap className="mr-2 inline size-4 text-amber-700" />
          <span className="font-extrabold text-amber-700">Bottleneck:</span> {selectedJob.pipeline.bottleneck} candidates invited but not yet started
        </p>
        <button className="inline-flex items-center gap-2 font-extrabold text-brand-deep transition hover:text-brand-indigo">
          Send reminder <ChevronRight className="size-4" />
        </button>
      </div>
    </section>
  );
}

function CandidateTable({ selectedJob }) {
  return (
    <section className="card mt-6 p-5">
      <div className="mb-4 flex flex-wrap items-start justify-between gap-4">
        <div>
          <h2 className="text-lg font-extrabold tracking-normal">Recent candidates — {selectedJob.title}</h2>
          <p className="mt-1 text-sm font-medium text-slate-500">Top candidates across your active jobs.</p>
        </div>
        <button className="btn-secondary px-4 py-2 text-sm">View all candidates</button>
      </div>
      <div className="overflow-hidden rounded-lg border border-brand-border">
        <div className="overflow-x-auto">
          <table className="min-w-[860px] w-full border-collapse text-left text-sm">
            <thead className="bg-white text-xs font-bold text-slate-500">
              <tr>
                <th className="px-5 py-3">Candidate</th>
                <th className="px-5 py-3">Role</th>
                <th className="px-5 py-3">Score</th>
                <th className="px-5 py-3">Sim status</th>
                <th className="px-5 py-3">Source</th>
                <th className="px-5 py-3">Action</th>
                <th className="w-10 px-3 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border bg-white">
              {selectedJob.candidates.map((candidate, index) => (
                <tr key={candidate.name} className="transition hover:bg-slate-50">
                  <td className="px-5 py-3">
                    <div className="flex items-center gap-3">
                      <Avatar name={candidate.name} index={index} />
                      <div>
                        <p className="font-extrabold">{candidate.name}</p>
                        <p className="text-xs font-medium text-slate-500">{candidate.experience} <span className="px-1">•</span> {candidate.location}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-3 font-medium text-slate-600">{selectedJob.title}</td>
                  <td className="px-5 py-3">
                    {candidate.score == null ? (
                      <span className="font-bold text-slate-500">—</span>
                    ) : (
                      <div className="flex items-center gap-3">
                        <span className="w-8 font-extrabold text-brand-deep">{candidate.score}</span>
                        <ProgressBar value={candidate.score} compact />
                      </div>
                    )}
                  </td>
                  <td className="px-5 py-3">
                    <StatusBadge tone={candidate.status === "Passed" ? "success" : "warning"}>{candidate.status}</StatusBadge>
                  </td>
                  <td className="px-5 py-3 font-medium text-slate-600">{candidate.source}</td>
                  <td className="px-5 py-3">
                    <button className="rounded-md border border-indigo-200 px-4 py-1.5 text-xs font-extrabold text-brand-deep transition hover:bg-brand-purple">
                      {candidate.action}
                    </button>
                  </td>
                  <td className="px-3 py-3">
                    <button className="rounded-md p-1 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900" aria-label={`More actions for ${candidate.name}`}>
                      <MoreVertical className="size-4" />
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
      <button className="mx-auto mt-5 flex items-center gap-2 text-sm font-extrabold text-brand-deep transition hover:text-brand-indigo">
        View all candidates <Download className="size-4" />
      </button>
    </section>
  );
}

function ProgressBar({ value, tone = "indigo", compact = false }) {
  return (
    <div className={`h-2 overflow-hidden rounded-full bg-slate-100 ${compact ? "w-24" : "w-full"}`}>
      <div
        className={`h-full rounded-full ${tone === "mint" ? "bg-brand-mint" : "bg-brand-indigo"}`}
        style={{ width: `${Math.min(value, 100)}%` }}
      />
    </div>
  );
}

function StatusBadge({ tone, children }) {
  const classes = {
    action: "bg-lime-100 text-lime-700",
    success: "bg-green-100 text-green-700",
    review: "bg-brand-purple text-brand-deep",
    warning: "bg-orange-100 text-orange-700",
  };

  return (
    <span className={`rounded-md px-3 py-1 text-xs font-extrabold ${classes[tone] ?? classes.review}`}>
      {children}
    </span>
  );
}

function Avatar({ name, index }) {
  const colors = ["bg-brand-purple text-brand-deep", "bg-emerald-100 text-emerald-700", "bg-orange-100 text-orange-700", "bg-amber-100 text-amber-800"];
  const initials = name
    .split(" ")
    .map((part) => part[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  return (
    <span className={`grid size-9 place-items-center rounded-full text-xs font-extrabold ${colors[index % colors.length]}`}>
      {initials}
    </span>
  );
}

createRoot(document.getElementById("root")).render(<App />);
