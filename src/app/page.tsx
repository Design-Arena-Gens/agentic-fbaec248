"use client";
import { useEffect, useState } from "react";

type TabKey = "dashboard" | "friends" | "groups" | "activity" | "add";

export default function Home() {
  const [active, setActive] = useState<TabKey>("dashboard");
  useEffect(() => {
    const saved = typeof window !== "undefined" && localStorage.getItem("activeTab");
    if (saved === "dashboard" || saved === "friends" || saved === "groups" || saved === "activity" || saved === "add") {
      setActive(saved);
    }
  }, []);
  useEffect(() => {
    if (typeof window !== "undefined") localStorage.setItem("activeTab", active);
  }, [active]);

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <main className="flex-1 p-4 pb-28 safe-bottom max-w-md mx-auto w-full">
        {active === "dashboard" && <Dashboard />}
        {active === "friends" && <Friends />}
        {active === "groups" && <Groups />}
        {active === "activity" && <Activity />}
        {active === "add" && <AddExpense onCancel={() => setActive("dashboard")} />}
      </main>
      <BottomNav active={active} onChange={setActive} />
    </div>
  );
}

function BottomNav({
  active,
  onChange,
}: {
  active: TabKey;
  onChange: (k: TabKey) => void;
}) {
  const Item = ({ id, label }: { id: TabKey; label: string }) => (
    <button
      aria-label={label}
      className={`flex-1 py-3 text-sm font-medium ${
        active === id ? "text-primary" : "text-foreground/70"
      }`}
      onClick={() => onChange(id)}
    >
      {label}
    </button>
  );

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-card border-t border-white/10 dark:border-white/5 safe-bottom">
      <div className="max-w-md mx-auto w-full flex items-center gap-1 px-2">
        <Item id="dashboard" label="Dashboard" />
        <Item id="friends" label="Friends" />
        <button
          onClick={() => onChange("add")}
          aria-label="Add Expense"
          className="-mt-6 mb-2 h-14 w-14 rounded-full bg-primary text-white shadow-lg shadow-primary/30 flex items-center justify-center text-lg font-bold"
        >
          +
        </button>
        <Item id="groups" label="Groups" />
        <Item id="activity" label="Activity" />
      </div>
    </nav>
  );
}

function Section({ title, children }: { title: string; children?: React.ReactNode }) {
  return (
    <section className="space-y-3">
      <h2 className="text-base font-semibold tracking-tight">{title}</h2>
      {children}
    </section>
  );
}

function StatCard({
  label,
  value,
  tone,
}: {
  label: string;
  value: string;
  tone?: "success" | "danger" | "muted";
}) {
  const toneClass =
    tone === "success"
      ? "text-success"
      : tone === "danger"
      ? "text-danger"
      : "text-foreground";
  return (
    <div className="card p-4 flex-1">
      <p className="text-xs text-foreground/60">{label}</p>
      <p className={`text-2xl font-bold mt-1 ${toneClass}`}>{value}</p>
    </div>
  );
}

function Dashboard() {
  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <Section title="Overview">
        <div className="flex gap-3">
          <StatCard label="Total balance" value="$128.40" />
          <StatCard label="You owe" value="$52.10" tone="danger" />
          <StatCard label="Owed to you" value="$180.50" tone="success" />
        </div>
      </Section>
      <button className="btn btn-primary w-full" aria-label="Add Expense">
        Add Expense
      </button>
      <Section title="Recent">
        <div className="space-y-2">
          {[
            { d: "Groceries", a: 42.5, with: "Sam", date: "Oct 12" },
            { d: "Uber", a: 18.0, with: "Team", date: "Oct 10" },
          ].map((x, i) => (
            <div key={i} className="card p-4 flex items-center justify-between">
              <div>
                <p className="font-medium">{x.d}</p>
                <p className="text-xs text-foreground/60">with {x.with} • {x.date}</p>
              </div>
              <p className="font-semibold">${x.a.toFixed(2)}</p>
            </div>
          ))}
        </div>
      </Section>
    </div>
  );
}

function Friends() {
  const friends = [
    { name: "Alice Johnson", bal: -12.5 },
    { name: "Bob Smith", bal: 22.75 },
    { name: "Charlie Kim", bal: 0 },
  ];
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          aria-label="Search friends"
          placeholder="Search friends"
          className="flex-1 px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button className="btn btn-secondary">Add Friend</button>
      </div>
      <ul className="space-y-2">
        {friends.map((f) => (
          <li key={f.name} className="card p-4 flex items-center justify-between">
            <div className="font-medium">{f.name}</div>
            <div
              className={`font-semibold ${
                f.bal > 0 ? "text-success" : f.bal < 0 ? "text-danger" : "text-foreground/60"
              }`}
            >
              {f.bal === 0 ? "Settled" : `$${Math.abs(f.bal).toFixed(2)}`}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Groups() {
  const groups = [
    { name: "Roommates", bal: 42.3 },
    { name: "Trip: Japan", bal: -18.9 },
  ];
  return (
    <div className="space-y-4">
      <div className="flex gap-2">
        <input
          aria-label="New group name"
          placeholder="Create new group"
          className="flex-1 px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary"
        />
        <button className="btn btn-secondary">Create</button>
      </div>
      <ul className="space-y-2">
        {groups.map((g) => (
          <li key={g.name} className="card p-4 flex items-center justify-between">
            <div className="font-medium">{g.name}</div>
            <div
              className={`font-semibold ${
                g.bal > 0 ? "text-success" : g.bal < 0 ? "text-danger" : "text-foreground/60"
              }`}
            >
              {g.bal === 0 ? "Settled" : `$${Math.abs(g.bal).toFixed(2)}`}
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

function Activity() {
  const items = [
    { t: "Expense", d: "Dinner at Sora", who: "You + Alice", when: "Today" },
    { t: "Payment", d: "Settle up with Bob", who: "You -> Bob", when: "Yesterday" },
  ];
  return (
    <div className="space-y-2">
      {items.map((i, idx) => (
        <div key={idx} className="card p-4">
          <div className="flex items-center justify-between">
            <p className="text-xs uppercase tracking-wide text-foreground/60">{i.t}</p>
            <p className="text-xs text-foreground/60">{i.when}</p>
          </div>
          <p className="font-medium mt-1">{i.d}</p>
          <p className="text-sm text-foreground/70">{i.who}</p>
        </div>
      ))}
    </div>
  );
}

function AddExpense({ onCancel }: { onCancel: () => void }) {
  return (
    <form className="space-y-3 animate-in fade-in slide-in-from-bottom-2 duration-200">
      <Section title="New Expense" />
      <div className="grid grid-cols-2 gap-2">
        <div className="col-span-2">
          <label className="text-sm block mb-1">Description</label>
          <input className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="e.g., Dinner" />
        </div>
        <div>
          <label className="text-sm block mb-1">Amount</label>
          <input type="number" className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="0.00" />
        </div>
        <div>
          <label className="text-sm block mb-1">Currency</label>
          <select className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary">
            <option>USD</option>
            <option>EUR</option>
            <option>JPY</option>
          </select>
        </div>
        <div>
          <label className="text-sm block mb-1">Date</label>
          <input type="date" className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary" />
        </div>
        <div>
          <label className="text-sm block mb-1">Category</label>
          <select className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary">
            <option>General</option>
            <option>Food</option>
            <option>Transport</option>
            <option>Rent</option>
          </select>
        </div>
        <div className="col-span-2">
          <label className="text-sm block mb-1">Split Type</label>
          <div className="grid grid-cols-3 gap-2">
            <button type="button" className="btn btn-muted">Equal</button>
            <button type="button" className="btn btn-muted">Percent</button>
            <button type="button" className="btn btn-muted">Shares</button>
          </div>
        </div>
        <div className="col-span-2">
          <label className="text-sm block mb-1">Split with</label>
          <input className="w-full px-3 py-2 rounded-xl bg-white/70 dark:bg-white/5 border border-white/10 focus:outline-none focus:ring-2 focus:ring-primary" placeholder="Friends or Groups" />
        </div>
        <div className="col-span-2">
          <label className="text-sm block mb-1">Attachment</label>
          <input type="file" accept="image/*" className="w-full text-sm" />
        </div>
      </div>
      <div className="flex gap-2">
        <button type="button" onClick={onCancel} className="btn btn-muted flex-1">Cancel</button>
        <button className="btn btn-primary flex-1" type="submit">Save</button>
      </div>
    </form>
  );
}
