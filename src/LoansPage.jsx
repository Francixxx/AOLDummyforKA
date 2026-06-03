import { useState } from "react";
import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import Sidebar, { SidebarButton } from "./Sidebar";
import SharedTodoPanel from "./TodoPanel";

const loanMenu = ["Fees", "Deposits and contributions", "Loan splits"];

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
];

const loans = [
  {
    amount: "$527,000",
    product: "Bendigo Flex Fixed - 2 Years",
    term: "30 yrs 0 mth",
    purpose: "Owner Occupied",
    feature: "1 New Offset account",
  },
  {
    amount: "$367,000",
    product: "Bendigo Flex Fixed - 2 Years",
    term: "30 yrs 0 mth",
    purpose: "Investment Residential",
    feature: "1 New Offset account",
  },
];

const colors = {
  page: "#f8fafc",
  panel: "#fff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#1f2937",
  muted: "#64748b",
  blue: "#1976d2",
  blueSoft: "#eff6ff",
};

const addButtonStyle = {
  border: `1px solid ${colors.blue}`,
  background: "#fff",
  color: "#1d4ed8",
  padding: "5px 10px",
  borderRadius: 4,
  fontSize: 12,
  cursor: "pointer",
};

function PencilIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M4 13.7V16h2.3L14 8.3 11.7 6 4 13.7Zm11.8-7.2c.3-.3.3-.8 0-1.1l-1.2-1.2c-.3-.3-.8-.3-1.1 0l-.9.9 2.3 2.3.9-.9Z"
        fill="currentColor"
      />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M7 4h6l.7 1.5H17V7H3V5.5h3.3L7 4Zm-1.5 4h9l-.7 8H6.2l-.7-8Zm2 1.3.3 5.2h1.3l-.3-5.2H7.5Zm3.7 0-.3 5.2h1.3l.3-5.2h-1.3Z"
        fill="currentColor"
      />
    </svg>
  );
}

function IconButton({ label, children }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      style={{
        width: 26,
        height: 26,
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        border: `1px solid ${colors.borderStrong}`,
        borderRadius: 4,
        background: "#fff",
        color: colors.text,
        cursor: "pointer",
        padding: 0,
      }}
    >
      {children}
    </button>
  );
}

function toSectionId(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function scrollToSection(label) {
  document.getElementById(toSectionId(label))?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getActiveSection(labels, container) {
  const containerTop = container.getBoundingClientRect().top;
  const visibleLabel = labels.reduce((current, label) => {
    const section = document.getElementById(toSectionId(label));
    if (!section) return current;

    return section.getBoundingClientRect().top - containerTop <= 96 ? label : current;
  }, labels[0]);

  return visibleLabel;
}

function LoansSidebar({ activeSection, setActiveSection }) {

  return (
    <Sidebar title="Loans" showClose>
      <div style={{ padding: "14px 12px" }}>
        {loanMenu.map((item) => (
          <SidebarButton
            key={item}
            label={item}
            active={activeSection === item}
            onClick={() => {
              setActiveSection(item);
              scrollToSection(item);
            }}
          />
        ))}
      </div>
    </Sidebar>
  );
}

function LoanSplitCard({ loan }) {
  return (
    <div style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, marginBottom: 14, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)", overflow: "hidden" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", padding: "14px 16px" }}>
        <div>
          <strong style={{ color: colors.text, fontSize: 14 }}>
            {loan.amount} {loan.product}
          </strong>
          <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 4 }}>
            {loan.term} <span style={{ margin: "0 14px" }}>|</span> {loan.purpose} <span style={{ margin: "0 14px" }}>|</span> {loan.feature}
          </div>
        </div>
        <span style={{ display: "inline-flex", gap: 6 }}>
          <IconButton label="Edit loan split">
            <PencilIcon />
          </IconButton>
          <IconButton label="Delete loan split">
            <TrashIcon />
          </IconButton>
        </span>
      </div>
      <div style={{ padding: "0 16px 14px" }}>
        <div style={{ fontWeight: 700, color: colors.text, fontSize: 13, marginBottom: 8 }}>Loan features</div>
        <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 90px", color: colors.muted, fontSize: 11, padding: "8px 14px", background: "#f8fafc" }}>
            <span>Type</span>
            <span>Description</span>
            <span>Actions</span>
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 90px", alignItems: "center", borderTop: `1px solid ${colors.border}`, padding: "8px 14px", fontSize: 12 }}>
            <span style={{ color: "#1d4ed8" }}>{loan.feature}</span>
            <span />
            <span style={{ display: "inline-flex", gap: 6 }}>
              <IconButton label="Edit feature">
                <PencilIcon />
              </IconButton>
              <IconButton label="Delete feature">
                <TrashIcon />
              </IconButton>
            </span>
          </div>
        </div>
        <button type="button" style={{ ...addButtonStyle, marginTop: 10 }}>
          + Feature
        </button>
      </div>
    </div>
  );
}

function LoansContent({ onScroll }) {
  return (
    <div onScroll={onScroll} style={{ flex: 1, background: colors.page, padding: "24px 32px", overflowY: "auto" }}>
      <section style={{ width: "100%" }}>
        <h1 style={{ fontSize: 21, color: colors.text, fontWeight: 650, margin: "0 0 22px" }}>Loans</h1>

        <section id="fees" style={{ scrollMarginTop: 18, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 18px", marginBottom: 18, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 15, color: colors.text }}>Fees</h2>
          <button type="button" style={addButtonStyle}>
            + Fee
          </button>
        </section>

        <section id="deposits-and-contributions" style={{ scrollMarginTop: 18, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 18px", marginBottom: 18, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 15, color: colors.text }}>Deposits and contributions</h2>
          <button type="button" style={addButtonStyle}>
            + Deposit or contribution
          </button>
        </section>

        <section id="loan-splits" style={{ scrollMarginTop: 18 }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 15, color: colors.text }}>Loan splits</h2>
          {loans.map((loan) => (
            <LoanSplitCard key={`${loan.amount}-${loan.purpose}`} loan={loan} />
          ))}
          <button type="button" style={addButtonStyle}>
            + Loan split
          </button>
        </section>
      </section>
    </div>
  );
}

function TodoPanel() {
  return (
    <aside style={{ width: 380, height: "100%", background: colors.page, borderLeft: `1px solid ${colors.border}`, padding: "14px 18px", overflowY: "auto", flexShrink: 0 }}>
      <Dropdown
        value="Show more"
        options={["Show more", "Loan summary", "Audit history", "Validation details"]}
        buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, margin: "0 0 18px", padding: 0, justifyContent: "flex-start", gap: 6 }}
        menuStyle={{ minWidth: 160 }}
      />
      <div style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 14px", marginBottom: 14 }}>
        <h2 style={{ margin: "0 0 18px", fontSize: 19, fontWeight: 650, color: colors.text }}>To do</h2>
        <div style={{ borderTop: "3px solid #16a34a", padding: "8px 0 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <strong style={{ fontSize: 14, color: colors.text }}>Policy check</strong>
            <Dropdown value="View details" options={["View details", "Policy history", "Re-run policy check"]} align="right" buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 11, padding: 0, gap: 5 }} menuStyle={{ minWidth: 150 }} />
          </div>
          <div style={{ background: "#fff7e6", borderLeft: "3px solid #f97316", color: colors.muted, padding: "8px 10px", fontSize: 11, marginBottom: 8 }}>
            Metrics may be inaccurate due to validation errors
          </div>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(3, 1fr)", gap: 6 }}>
            {metrics.map(([label, value]) => (
              <div key={label} style={{ border: `1px solid ${colors.border}`, borderRadius: 4, padding: "10px 8px", minHeight: 56, background: "#fff" }}>
                <div style={{ color: "#64748b", fontSize: 11, fontWeight: 700 }}>{label}</div>
                <div style={{ color: "#334155", fontSize: 12, marginTop: 3 }}>{value}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "right", color: "#2563eb", fontSize: 11, marginTop: 8 }}>Show less </div>
        </div>
      </div>

      <div style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 14px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: colors.muted }}>Validation check</h3>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: colors.text }}>
          <span>
            Applicants <b style={{ color: "#dc2626" }}>!</b>
          </span>
          <span style={{ color: colors.muted }}>⌄</span>
        </div>
      </div>
    </aside>
  );
}

export default function LoansPage() {
  const [activeSection, setActiveSection] = useState(loanMenu[0]);

  return (
    <>
      <LoansSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <LoansContent onScroll={(event) => setActiveSection(getActiveSection(loanMenu, event.currentTarget))} />
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
