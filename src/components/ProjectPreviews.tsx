import type { ProjectId } from '../data/portfolio';

interface ProjectPreviewProps {
  projectId: ProjectId;
}

function HelpDeskPreview() {
  const columns = [
    {
      title: 'Triage',
      count: '04',
      items: [
        { code: 'HD-204', label: 'VPN access policy', tag: 'RBAC' },
        { code: 'HD-209', label: 'Laptop provisioning', tag: 'OPS' },
      ],
    },
    {
      title: 'In Progress',
      count: '03',
      active: true,
      items: [
        { code: 'HD-198', label: 'SSO callback fix', tag: 'AUTH' },
        { code: 'HD-201', label: 'DB backup audit', tag: '1.5h' },
      ],
    },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-accent" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
            Ticket Workflow
          </span>
        </div>
        <span className="border border-line-strong bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          PWA / v2
        </span>
      </div>

      <div className="grid flex-1 grid-cols-2 gap-2.5">
        {columns.map((col) => (
          <div
            key={col.title}
            className="flex flex-col gap-2 border border-line bg-surface/90 p-2.5"
          >
            <div className="flex items-center justify-between border-b border-line/70 pb-1.5">
              <span className="font-mono text-[10px] uppercase tracking-[0.1em] text-ink-secondary">
                {col.title}
              </span>
              <span
                className={`font-mono text-[10px] ${
                  col.active ? 'text-accent-text' : 'text-muted'
                }`}
              >
                {col.count}
              </span>
            </div>
            {col.items.map((ticket) => (
              <div
                key={ticket.code}
                className="border border-line/80 bg-canvas p-2 transition-colors group-hover:border-line-strong"
              >
                <div className="flex items-center justify-between gap-1">
                  <span className="font-mono text-[9px] text-accent-text">
                    {ticket.code}
                  </span>
                  <span className="font-mono text-[9px] text-muted">
                    {ticket.tag}
                  </span>
                </div>
                <p className="mt-1 truncate text-[11px] font-medium text-ink">
                  {ticket.label}
                </p>
              </div>
            ))}
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
        <span>Prisma: 10+ entities</span>
        <span className="text-ink-secondary">Dynamic Status Engine</span>
      </div>
    </div>
  );
}

function SelloraPreview() {
  const layers = [
    { role: 'React UI', spec: 'Router + TanStack Query' },
    { role: 'Express MVC', spec: 'Joi + Rate Limit + Swagger' },
    { role: 'Auth Guard', spec: 'JWT Access / Refresh + OTP' },
    { role: 'MySQL + Media', spec: 'Orders, Catalog, Cloudinary' },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 rounded-full bg-accent" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
            Commerce Architecture
          </span>
        </div>
        <span className="border border-line-strong bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          Docker
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2">
        {layers.map((layer, idx) => (
          <div
            key={layer.role}
            className="flex items-center justify-between gap-3 border border-line bg-surface/90 px-3 py-2"
          >
            <div className="flex items-center gap-2.5">
              <span
                className={`font-mono text-[10px] ${
                  idx === 2 ? 'text-accent-text' : 'text-muted'
                }`}
              >
                0{idx + 1}
              </span>
              <span className="text-[11px] font-medium text-ink">
                {layer.role}
              </span>
            </div>
            <span className="truncate font-mono text-[9px] text-muted">
              {layer.spec}
            </span>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
        <span>Buyer / Seller / Admin</span>
        <span className="text-ink-secondary">Render + Railway</span>
      </div>
    </div>
  );
}

function ExpenseTrackerPreview() {
  const entries = [
    { category: 'Cloud Hosting', date: 'Mar 18', width: '78%', amount: '₹1,450' },
    { category: 'Transit', date: 'Mar 14', width: '48%', amount: '₹620' },
    { category: 'Groceries', date: 'Mar 10', width: '92%', amount: '₹2,180' },
    { category: 'Utilities', date: 'Mar 04', width: '58%', amount: '₹940' },
  ];

  return (
    <div className="flex h-full flex-col justify-between gap-3 p-4 sm:p-5">
      <div className="flex items-center justify-between border-b border-line pb-2.5">
        <div className="flex items-center gap-2">
          <span className="h-2 w-2 bg-ink" aria-hidden="true" />
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] text-ink">
            Ledger & CRUD Flow
          </span>
        </div>
        <span className="border border-line-strong bg-surface px-2 py-0.5 font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
          JWT + OTP
        </span>
      </div>

      <div className="flex flex-1 flex-col justify-center gap-2.5 border border-line bg-surface/90 p-3">
        {entries.map((entry, idx) => (
          <div key={entry.category} className="space-y-1">
            <div className="flex items-center justify-between text-[11px]">
              <span className="font-medium text-ink">{entry.category}</span>
              <div className="flex items-center gap-2 font-mono text-[10px]">
                <span className="text-muted">{entry.date}</span>
                <span className="text-ink-secondary">{entry.amount}</span>
              </div>
            </div>
            <div className="h-1.5 w-full bg-canvas-elevated">
              <div
                className={`h-full ${idx === 2 ? 'bg-accent' : 'bg-ink/75'}`}
                style={{ width: entry.width }}
              />
            </div>
          </div>
        ))}
      </div>

      <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-[0.1em] text-muted">
        <span>Illustrative UI preview</span>
        <span className="text-ink-secondary">MySQL REST API</span>
      </div>
    </div>
  );
}

export function ProjectPreview({ projectId }: ProjectPreviewProps) {
  if (projectId === 'help-desk') return <HelpDeskPreview />;
  if (projectId === 'sellora') return <SelloraPreview />;
  return <ExpenseTrackerPreview />;
}
