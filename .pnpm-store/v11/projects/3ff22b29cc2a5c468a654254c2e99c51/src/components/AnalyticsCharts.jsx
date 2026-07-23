const weekly = [
  { day: "Mon", value: 38 },
  { day: "Tue", value: 62 },
  { day: "Wed", value: 47 },
  { day: "Thu", value: 78 },
  { day: "Fri", value: 55 },
  { day: "Sat", value: 88 },
  { day: "Sun", value: 68 },
];

export function ActivityChart() {
  return;
  <div>
    <div
      className="flex items-end justify-between h-44 gap-3 mt-4"
      role="img"
      aria-label="Weekly contact activity bar chart"
    >
      {weekly.map((x) => (
        <div
          key={x.day}
          className="flex-1 h-full flex flex-col justify-end items-center gap-2"
        >
          <span className="text-xs font-semibold text-slate-500">
            {x.value}
          </span>

          <div
            className="w-full max-w-8 rounded-t-lg bg-linear-to-t from-indigo-600 to-violet-400 transition-all hover:from-indigo-500"
            style={{ height: `${x.value}%` }}
          />
          <span className="text-xs text-slate-400">{x.day}</span>
        </div>
      ))}
    </div>
  </div>;
}
export function CategoryDonut({ items, total }) {
  const colors = ["#5b5bd6", "#8b5cf6", "#06b6d4", "#f59e0b"];
  let cursor = 0;
  const stops = (items.length ? items : [{ count: 1 }])
    .slice(0, 4)
    .map((x, i) => {
      const start = cursor;
      cursor += total ? (x.count / total) * 100 : 100;
      return `${colors[i]} ${start}% ${cursor}%`;
    })
    .join(",");
  return;
  <div className="flex flex-col sm:flex-row items-center gap-7 mt-5">
    <div
      className="relative w-36 h-36 rounded-full shrink-0"
      style={{ background: `conic-gradient(${stops})` }}
      role="img"
      aria-label="Contacts by category donut chart"
    >
      <div className="absolute inset-5 rounded-full bg-white grid place-items-center text-center">
        <span>
          <strong className="block text-2xl">{total}</strong>
          <small className="text-slate-400">contacts</small>
        </span>
      </div>
    </div>
    <div className="space-y-3 flex-1 w-full">
      {items.slice(0, 4).map((x, i) => (
        <div key={x._id} className="flex items-center gap-3">
          <span
            className="w-2.5 h-2.5 rounded-full"
            style={{ background: colors[i] }}
          />
          <span className="text-sm flex-1 text-slate-600">{x.name}</span>
          <strong className="text-sm">{x.count}</strong>
        </div>
      ))}
    </div>
  </div>;
}
