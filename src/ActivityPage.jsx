import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import SharedTodoPanel from "./TodoPanel";

const colors = {
  page: "#f8fafc",
  panel: "#fff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#1f2937",
  muted: "#64748b",
  blue: "#1976d2",
  green: "#16a34a",
  orange: "#f97316",
  red: "#dc2626",
};

const activityItems = [
  ["Nextgenid Completed Flagged", "2 days ago (Sat, 23 May 2026, 14:45)"],
  ["Nextgenid In Progress", "2 days ago (Sat, 23 May 2026, 14:38)"],
  ["Nextgenid Completed Flagged", "4 days ago (Thu, 21 May 2026, 8:17)"],
  ["Nextgenid In Progress", "5 days ago (Wed, 20 May 2026, 16:25)"],
  ["Nextgenid Pending", "6 days ago (Tue, 19 May 2026, 13:19)"],
  ["Nextgenid Pending", "6 days ago (Tue, 19 May 2026, 13:19)"],
  ["Nextgenid Requested", "6 days ago (Tue, 19 May 2026, 13:19)"],
  ["Nextgenid Requested", "6 days ago (Tue, 19 May 2026, 13:19)"],
  ["Import Doc- Received", "6 days ago (Tue, 19 May 2026, 13:14)"],
];

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
];

function IconButton({ label, active = false, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      style={{
        width: 34,
        height: 30,
        border: `1px solid ${colors.borderStrong}`,
        borderRadius: 3,
        background: active ? "#475569" : "#fff",
        color: active ? "#fff" : "#111827",
        display: "inline-grid",
        placeItems: "center",
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

function RefreshIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M16.5 8.5A6.5 6.5 0 1 0 18 13" />
      <path d="M16.5 4.5v4h-4" />
    </svg>
  );
}

function LayoutIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
      <rect x="5" y="5" width="10" height="10" rx="1" />
      <path d="M7.5 9h5" />
    </svg>
  );
}

function FilterIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M4 6h12" />
      <path d="M7 10h6" />
      <path d="M9 14h2" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 20 20" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

function StatusIcon({ color = colors.green }) {
  return (
    <span
      style={{
        width: 19,
        height: 19,
        borderRadius: "50%",
        background: color,
        color: "#fff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 8.2 6.7 11 12.5 4.6" />
      </svg>
    </span>
  );
}

function AlertIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={colors.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 4 17 16H3L10 4Z" />
      <path d="M10 8v4" />
      <path d="M10 14h.01" />
    </svg>
  );
}

function ActivityContent() {
  return (
    <section style={{ flex: 1, minWidth: 0, overflowY: "auto", background: "#fff", padding: "24px 36px 38px" }}>
      <div style={{ borderTop: `2px solid ${colors.borderStrong}`, paddingTop: 18, maxWidth: 1040 }}>
        <h1 style={{ margin: "0 0 10px", color: "#8a94a3", fontSize: 20, fontWeight: 400 }}>Application Activity</h1>
        <div style={{ height: 1, background: colors.border, marginBottom: 30 }} />

        <div style={{ display: "flex", justifyContent: "flex-end", alignItems: "center", gap: 8, marginBottom: 28 }}>
          <IconButton label="Refresh activity">
            <RefreshIcon />
          </IconButton>
          <div style={{ display: "inline-flex" }}>
            <IconButton label="Expanded view" active>
              <LayoutIcon />
            </IconButton>
            <IconButton label="Compact view">
              <LayoutIcon />
            </IconButton>
          </div>
          <IconButton label="Filter activity">
            <FilterIcon />
          </IconButton>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "190px minmax(430px, 650px)", alignItems: "start" }}>
          <div style={{ position: "relative", minHeight: 678 }}>
            <span
              style={{
                position: "absolute",
                top: 0,
                right: 18,
                width: 14,
                height: 14,
                border: `2px solid ${colors.borderStrong}`,
                borderRadius: "50%",
                background: "#fff",
                zIndex: 1,
              }}
            />
            <span
              style={{
                position: "absolute",
                top: 14,
                right: 24,
                bottom: 0,
                borderLeft: "2px dotted #9ca3af",
              }}
            />
          </div>

          <div style={{ paddingTop: 17 }}>
            {activityItems.map(([title, time], index) => (
              <article
                key={`${title}-${index}`}
                style={{
                  minHeight: 78,
                  borderBottom: `1px solid ${colors.border}`,
                  display: "grid",
                  gridTemplateColumns: "1fr 26px",
                  alignItems: "center",
                  gap: 14,
                }}
              >
                <div>
                  <h2 style={{ margin: "0 0 3px", color: "#2f3a46", fontSize: 13, fontWeight: 700 }}>{title}</h2>
                  <p style={{ margin: 0, color: colors.muted, fontSize: 12, fontWeight: 600 }}>{time}</p>
                </div>
                <button
                  type="button"
                  aria-label={`Expand ${title}`}
                  title={`Expand ${title}`}
                  style={{
                    border: 0,
                    background: "transparent",
                    color: "#111827",
                    padding: 4,
                    cursor: "pointer",
                  }}
                >
                  <ChevronDownIcon />
                </button>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function TodoPanel() {
  return (
    <aside style={{ width: 380, height: "100%", background: "#fff", borderLeft: `1px solid ${colors.border}`, padding: "0 18px 18px", overflowY: "auto", flexShrink: 0 }}>
      <div style={{ height: 48, display: "flex", alignItems: "center" }}>
        <Dropdown
          value="Show more"
          options={["Show more", "Application notes", "Audit history", "Serviceability details"]}
          buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, padding: 0, justifyContent: "flex-start", gap: 6, width: 100 }}
          menuStyle={{ minWidth: 170 }}
        />
      </div>

      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 4, padding: "16px 14px", marginBottom: 18 }}>
        <h2 style={{ margin: "0 0 18px", fontSize: 18, fontWeight: 650, color: colors.text }}>To do</h2>
        <div style={{ borderTop: `3px solid ${colors.green}`, padding: "8px 0 12px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 11 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <StatusIcon />
              <strong style={{ color: colors.text, fontSize: 14 }}>Policy check</strong>
            </span>
            <Dropdown
              value="View details"
              options={["View details", "Policy history", "Re-run policy check"]}
              align="right"
              buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 11, padding: 0, gap: 5, width: 94 }}
              menuStyle={{ minWidth: 150 }}
            />
          </div>

          <div style={{ background: "#fff7e6", borderLeft: `3px solid ${colors.orange}`, color: colors.muted, padding: "9px 10px", fontSize: 11, marginBottom: 8, display: "flex", alignItems: "center", gap: 8 }}>
            <AlertIcon />
            <span>Metrics may be inaccurate due to validation errors</span>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {metrics.map(([label, value]) => (
              <div key={label} style={{ border: `1px solid ${colors.border}`, borderRadius: 4, padding: "10px 8px", minHeight: 56, background: "#fff" }}>
                <div style={{ color: colors.muted, fontSize: 11, fontWeight: 700 }}>{label}</div>
                <div style={{ color: "#334155", fontSize: 12, marginTop: 3 }}>{value}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "right", color: "#2563eb", fontSize: 11, marginTop: 8 }}>Show less ^</div>
        </div>
      </div>

      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
        <div style={{ padding: "14px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${colors.border}` }}>
          <StatusIcon color="#d1d5db" />
          <h3 style={{ margin: 0, fontSize: 14, color: colors.muted, fontWeight: 650 }}>Validation check</h3>
        </div>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "12px 14px" }}>
          <span style={{ color: colors.text, fontSize: 13, fontWeight: 600 }}>
            Applicants <b style={{ color: colors.red, marginLeft: 4 }}>2</b>
          </span>
          <Dropdown
            value=""
            options={["Collapse", "Show errors", "Show all"]}
            align="right"
            buttonStyle={{ border: 0, background: "transparent", color: colors.text, padding: 0, width: 24 }}
            menuStyle={{ minWidth: 130 }}
          />
        </div>
      </div>
    </aside>
  );
}

export default function ActivityPage() {
  return (
    <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
      <SummaryHeader />
      <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
        <ActivityContent />
        <SharedTodoPanel />
      </div>
    </main>
  );
}
