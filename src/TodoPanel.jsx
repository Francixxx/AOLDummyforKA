import { useState } from "react";
import Dropdown from "./Dropdown";

const colors = {
  page: "#f8fafc",
  panel: "#fff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#1f2937",
  muted: "#64748b",
  blue: "#1976d2",
  green: "#15935b",
  orange: "#f97316",
  red: "#dc2626",
};

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
];

function StatusIcon({ color = colors.green, muted = false }) {
  return (
    <span
      style={{
        width: 22,
        height: 22,
        borderRadius: "50%",
        background: muted ? "#e5e7eb" : color,
        color: "#fff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 16 16" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 8.2 6.7 11 12.5 4.6" />
      </svg>
    </span>
  );
}

function FlagIcon({ active = false }) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill={active ? colors.blue : "#111827"} aria-hidden="true">
      <path d="M5 3.5h1.5v13H5z" />
      <path d="M6.5 4h8l-1.4 2.4L15 9.2H6.5z" />
    </svg>
  );
}

function PrintIcon({ active = false }) {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke={active ? colors.blue : "#111827"} strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M6 7V3.5h8V7" />
      <path d="M5 14H3.5V8h13v6H15" />
      <path d="M6.5 11.5h7v5h-7z" />
      <path d="M14.5 9.8h.01" />
    </svg>
  );
}

function AlertIcon({ red = false }) {
  if (red) {
    return (
      <span style={{ width: 18, height: 18, borderRadius: "50%", background: colors.red, color: "#fff", display: "inline-grid", placeItems: "center", flexShrink: 0 }}>
        <svg viewBox="0 0 16 16" width="10" height="10" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" aria-hidden="true">
          <path d="M4 4l8 8M12 4l-8 8" />
        </svg>
      </span>
    );
  }

  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke={colors.orange} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M10 4 17 16H3L10 4Z" />
      <path d="M10 8v4" />
      <path d="M10 14h.01" />
    </svg>
  );
}

function CurvedArrowIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M5 11c0-3 2-5 5-5h4" />
      <path d="M11 3.5 14 6l-3 2.5" />
      <path d="M5 11v4" />
    </svg>
  );
}

function ChevronUpIcon() {
  return (
    <svg viewBox="0 0 20 20" width="17" height="17" fill="none" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 12 5-5 5 5" />
    </svg>
  );
}

function SideRail({ activeView, setActiveView }) {
  const railButton = (view, label, icon) => {
    const active = activeView === view;
    return (
      <button
        type="button"
        aria-label={label}
        title={label}
        onClick={() => setActiveView(view)}
        style={{
          width: "100%",
          height: 64,
          border: 0,
          borderTop: view === "print" ? `1px solid ${colors.border}` : 0,
          borderBottom: view === "print" ? `1px solid ${colors.border}` : 0,
          borderRight: active ? `2px solid ${colors.blue}` : "2px solid transparent",
          background: active ? "#f8fbff" : "#fff",
          display: "grid",
          placeItems: "center",
          cursor: "pointer",
          position: "relative",
        }}
      >
        {active && (
          <span
            style={{
              position: "absolute",
              right: 58,
              top: "50%",
              transform: "translateY(-50%)",
              background: "#3f3f46",
              color: "#fff",
              padding: "8px 12px",
              borderRadius: 2,
              fontSize: 12,
              fontWeight: 650,
              whiteSpace: "nowrap",
            }}
          >
            {label}
          </span>
        )}
        {icon}
      </button>
    );
  };

  return (
    <div style={{ width: 48, borderRight: `1px solid ${colors.border}`, background: "#fff", flexShrink: 0 }}>
      {railButton("todo", "To do", <FlagIcon active={activeView === "todo"} />)}
      {railButton("print", "Print", <PrintIcon active={activeView === "print"} />)}
      <div style={{ margin: "22px 12px 0", borderTop: `1px solid ${colors.border}` }} />
    </div>
  );
}

function PolicyCheck() {
  return (
    <section style={{ border: `1px solid ${colors.border}`, borderTop: `4px solid ${colors.green}`, background: "#fff", marginBottom: 24 }}>
      <div style={{ minHeight: 58, borderBottom: `1px solid ${colors.border}`, padding: "0 22px", display: "flex", alignItems: "center", justifyContent: "space-between", gap: 12 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 12 }}>
          <StatusIcon />
          <strong style={{ color: colors.text, fontSize: 16, fontWeight: 650 }}>Policy check</strong>
        </span>
        <Dropdown
          value="View details"
          options={["View details", "Policy history", "Re-run policy check"]}
          align="right"
          buttonStyle={{ border: 0, background: "transparent", color: colors.blue, fontSize: 12, fontWeight: 650, padding: 0, width: 100 }}
          menuStyle={{ minWidth: 150 }}
        />
      </div>

      <div style={{ padding: "10px 22px 16px" }}>
        <div style={{ background: "#fff7e6", borderLeft: `3px solid ${colors.orange}`, color: colors.text, padding: "10px 12px", fontSize: 12, marginBottom: 12, display: "flex", alignItems: "center", gap: 10 }}>
          <AlertIcon />
          <span>Metrics may be inaccurate due to validation errors</span>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "repeat(3, minmax(0, 1fr))", gap: 10 }}>
          {metrics.map(([label, value]) => (
            <div key={label} style={{ border: `1px solid ${colors.border}`, minHeight: 74, padding: "12px 10px", background: "#fff" }}>
              <div style={{ color: colors.muted, fontSize: 12, fontWeight: 700, marginBottom: 4 }}>{label}</div>
              <div style={{ color: colors.text, fontSize: 13, fontWeight: 600 }}>{value}</div>
            </div>
          ))}
        </div>

        <div style={{ textAlign: "right", marginTop: 10 }}>
          <button type="button" style={{ border: 0, background: "transparent", color: colors.blue, fontSize: 12, cursor: "pointer", padding: 0 }}>
            Show less ^
          </button>
        </div>
      </div>
    </section>
  );
}

function ValidationCheck() {
  return (
    <section style={{ border: `1px solid ${colors.border}`, background: "#fff" }}>
      <div style={{ minHeight: 58, borderBottom: `1px solid ${colors.border}`, padding: "0 22px", display: "flex", alignItems: "center", gap: 12 }}>
        <StatusIcon muted />
        <strong style={{ color: colors.text, fontSize: 16, fontWeight: 650 }}>Validation check</strong>
      </div>

      <div style={{ padding: "18px 22px 28px" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 18 }}>
          <span style={{ color: colors.text, fontSize: 15, fontWeight: 500 }}>Applicants</span>
          <ChevronUpIcon />
        </div>

        <div style={{ display: "flex", alignItems: "flex-end", gap: 28, borderBottom: `1px solid ${colors.border}`, marginBottom: 22 }}>
          <button type="button" style={{ position: "relative", border: 0, borderBottom: "3px solid #111827", background: "transparent", color: colors.text, fontSize: 14, padding: "0 0 10px", cursor: "pointer" }}>
            Errors
            <span style={{ position: "absolute", right: -17, top: -14, minWidth: 20, height: 20, borderRadius: "50%", background: colors.red, color: "#fff", display: "grid", placeItems: "center", fontSize: 11, fontWeight: 800 }}>2</span>
          </button>
          <button type="button" style={{ border: 0, background: "transparent", color: colors.muted, fontSize: 14, padding: "0 0 10px", cursor: "pointer" }}>Warnings</button>
          <button type="button" style={{ border: 0, background: "transparent", color: colors.muted, fontSize: 14, padding: "0 0 10px", cursor: "pointer" }}>All</button>
        </div>

        <div style={{ background: "#fde8ec", borderLeft: `3px solid ${colors.red}`, color: colors.text, padding: "12px 14px", fontSize: 12, display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <AlertIcon red />
          <span>Resolve the errors below to submit the application.</span>
        </div>

        {[
          "Expiry date is invalid for Identification Document 2 of Annette Judd (expired documents are not accepted).",
          "Expiry date cannot be before today's date for Identification Document 2 of Annette Judd.",
        ].map((message) => (
          <div key={message} style={{ display: "grid", gridTemplateColumns: "18px 1fr", gap: 8, color: colors.text, fontSize: 13, lineHeight: 1.5, marginBottom: 18 }}>
            <CurvedArrowIcon />
            <span>{message}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function RadioOption({ label, checked }) {
  return (
    <label style={{ display: "flex", alignItems: "center", gap: 12, color: colors.text, fontSize: 14, marginBottom: 18, cursor: "pointer" }}>
      <span
        style={{
          width: 22,
          height: 22,
          borderRadius: "50%",
          border: checked ? `2px solid #9ca3af` : `2px solid #d1d5db`,
          display: "grid",
          placeItems: "center",
          background: "#fff",
          flexShrink: 0,
        }}
      >
        {checked && <span style={{ width: 10, height: 10, borderRadius: "50%", background: "#52525b" }} />}
      </span>
      {label}
    </label>
  );
}

function CheckboxItem({ title, description, pen = false }) {
  return (
    <label style={{ display: "grid", gridTemplateColumns: "22px 1fr", gap: 12, marginBottom: 22, cursor: "pointer" }}>
      <span style={{ width: 20, height: 20, border: `2px solid #d1d5db`, borderRadius: 2, background: "#fff", marginTop: 2 }} />
      <span>
        <strong style={{ color: colors.text, fontSize: 13, fontWeight: 700 }}>
          {title}
          {pen && <span style={{ color: colors.blue, marginLeft: 5 }}>{"\u270E"}</span>}
        </strong>
        <span style={{ display: "block", color: "#b6bec8", fontSize: 13, lineHeight: 1.45, marginTop: 3 }}>{description}</span>
      </span>
    </label>
  );
}

function PrintView() {
  return (
    <div style={{ flex: 1, minWidth: 0, padding: "24px 18px 38px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 28 }}>
        <h2 style={{ margin: 0, fontSize: 22, fontWeight: 400, color: colors.text }}>Print</h2>
        <button
          type="button"
          disabled
          style={{
            border: `1px solid ${colors.border}`,
            background: "#fff",
            color: "#c4ccd6",
            borderRadius: 3,
            padding: "7px 12px",
            fontSize: 12,
            fontWeight: 650,
            cursor: "not-allowed",
          }}
        >
          Print to PDF
        </button>
      </div>

      <p style={{ margin: "0 0 20px", color: colors.text, fontSize: 14, lineHeight: 1.45 }}>Select a document pack then select documents to print.</p>
      <h3 style={{ margin: "0 0 14px", color: colors.text, fontSize: 20, fontWeight: 400 }}>Document Packs</h3>

      <RadioOption label="Electronic Lodgement Pack" checked />
      <RadioOption label="Show All Documents" />

      <button type="button" style={{ border: 0, background: "transparent", color: colors.blue, fontSize: 15, padding: "18px 0 12px", textDecoration: "underline", cursor: "pointer" }}>
        Select All
      </button>

      <div style={{ background: "#dff0ff", borderLeft: `4px solid ${colors.blue}`, color: colors.text, padding: "12px 16px", fontSize: 13, lineHeight: 1.45, display: "grid", gridTemplateColumns: "20px 1fr", gap: 10, marginBottom: 24 }}>
        <span style={{ width: 18, height: 18, borderRadius: "50%", background: colors.blue, color: "#fff", display: "grid", placeItems: "center", fontSize: 12, fontWeight: 800 }}>i</span>
        <span>
          <strong>eSign available.</strong> eSign is marked with a Pen icon. To use eSign go to the <span style={{ color: colors.blue }}>Documents</span> tab.
        </span>
      </div>

      <CheckboxItem
        title="Consents and Declarations"
        pen
        description="Privacy Disclosure Statement, Delivery of loan offer and related documents, Applicant Declarations and Authorisations, Introducer Declarations (includes Conflict of Interest) and Verification of Identity details. Signed copy to be submitted with Supporting Documents."
      />
      <CheckboxItem title="Application Record" description="Record of ApplyOnline Application Data" />
      <CheckboxItem title="Application Summary" description="Summary of ApplyOnline Application Data" />
      <CheckboxItem title="Responsible Lending Summary" description="Summary of Responsible Lending Data" />
    </div>
  );
}

export default function TodoPanel() {
  const [activeView, setActiveView] = useState("todo");

  return (
    <aside style={{ width: 430, height: "100%", background: "#fff", borderLeft: `1px solid ${colors.border}`, display: "flex", overflowY: "auto", flexShrink: 0 }}>
      <SideRail activeView={activeView} setActiveView={setActiveView} />
      {activeView === "print" ? (
        <PrintView />
      ) : (
        <div style={{ flex: 1, minWidth: 0, padding: "24px 18px 38px" }}>
          <h2 style={{ margin: "0 0 26px", fontSize: 22, fontWeight: 400, color: colors.text }}>To do</h2>
          <PolicyCheck />
          <ValidationCheck />
        </div>
      )}
    </aside>
  );
}
