import { useState } from "react";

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

function ActionDropdown() {
  const [open, setOpen] = useState(false);

  const linkStyle = {
    border: 0,
    background: "transparent",
    color: colors.blue,
    fontSize: 13,
    fontWeight: 500,
    textAlign: "left",
    padding: "8px 10px",
    cursor: "pointer",
  };

  return (
    <div style={{ position: "relative", marginLeft: 28 }}>
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        style={{
          height: 34,
          border: `1px solid ${open ? "#60a5fa" : colors.blue}`,
          background: colors.blue,
          color: "#fff",
          borderRadius: 4,
          padding: "0 14px",
          fontSize: 13,
          fontWeight: 600,
          minWidth: 112,
          display: "inline-flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
          cursor: "pointer",
          boxShadow: open ? "0 0 0 2px rgba(25, 118, 210, 0.28)" : "none",
        }}
      >
        <span>Actions</span>
        <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d={open ? "m5 12.5 5-5 5 5" : "m5 7.5 5 5 5-5"} />
        </svg>
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close actions menu"
            onClick={() => setOpen(false)}
            style={{ position: "fixed", inset: 0, zIndex: 199, border: 0, background: "transparent", cursor: "default" }}
          />
          <div
            style={{
              position: "absolute",
              top: 39,
              right: 0,
              width: 380,
              background: "#fff",
              border: `1px solid ${colors.border}`,
              boxShadow: "0 10px 26px rgba(15, 23, 42, 0.22)",
              zIndex: 200,
              padding: "14px 16px 18px",
            }}
          >
            <button
              type="button"
              style={{
                width: "100%",
                minHeight: 74,
                border: `2px solid #3b82f6`,
                background: "#fff",
                color: colors.blue,
                textAlign: "left",
                padding: "12px 20px",
                cursor: "pointer",
                marginBottom: 22,
              }}
            >
              <span style={{ display: "block", fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Submit to lender</span>
              <span style={{ display: "block", color: "#9ca3af", fontSize: 13 }}>Submit application and documents</span>
            </button>

            <button
              type="button"
              disabled
              style={{
                width: "100%",
                minHeight: 72,
                border: `1px solid ${colors.border}`,
                background: "#fff",
                color: "#c4ccd6",
                textAlign: "left",
                padding: "12px 20px",
                cursor: "not-allowed",
                marginBottom: 22,
              }}
            >
              <span style={{ display: "block", fontSize: 18, fontWeight: 500, marginBottom: 4 }}>Unlock and edit data</span>
              <span style={{ display: "block", fontSize: 13 }}>Change submitted application data for resubmission.</span>
            </button>

            <div style={{ borderTop: `1px solid ${colors.border}`, margin: "0 -16px 18px" }} />

            <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", columnGap: 36, rowGap: 18, padding: "0 10px" }}>
              <button type="button" style={linkStyle}>Print</button>
              <button type="button" style={linkStyle}>Save</button>
              <button type="button" style={linkStyle}>Manual Submission</button>
              <button type="button" style={linkStyle}>Clone</button>
              <button type="button" style={linkStyle}>Trash</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}

export default function SummaryHeader() {
  return (
    <div
      style={{
        background: colors.panel,
        borderBottom: `1px solid ${colors.border}`,
        padding: "14px 28px",
        position: "sticky",
        top: 0,
        zIndex: 50,
        display: "flex",
        alignItems: "flex-start",
        gap: 24,
        minHeight: 86,
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 8, minWidth: 170 }}>
        <div
          style={{
            width: 24,
            height: 28,
            color: "#b40f57",
            fontSize: 31,
            lineHeight: "26px",
            fontWeight: 900,
          }}
        >
          B
        </div>
        <div style={{ color: "#6b214c", fontSize: 13, fontWeight: 700, lineHeight: 1.15 }}>
          Bendigo
          <br />
          Bank
        </div>
        <div style={{ color: "#6b7280", fontSize: 12 }}>ApplyOnline ID</div>
      </div>
      <div style={{ color: colors.text, fontSize: 11 }}>chf-v2-MfY2sMYMU-MLB</div>
      <div style={{ color: colors.text, fontSize: 11 }}>
        <strong style={{ display: "block", color: "#6b7280" }}>Applicants</strong>
        <div>Annette Judd</div>
        <div>Paul Mitchell</div>
      </div>
      <div style={{ color: colors.text, fontSize: 11 }}>
        <strong style={{ display: "block", color: "#6b7280" }}>Total loan amount</strong>
        <div>$894,000</div>
      </div>
      <div style={{ color: colors.text, fontSize: 11, flex: 1 }}>
        <strong style={{ display: "block", color: "#6b7280" }}>Securities</strong>
        <div>11 BLUNDEMAR STREET WONGARBON NSW 2831</div>
        <div>30 FAIRVIEW STREET DUBBO NSW 2830</div>
      </div>
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 8 }}>
        <div style={{ display: "flex", gap: 10, alignItems: "center" }}>
          <span style={{ background: "#334155", color: "#fff", fontSize: 10, fontWeight: 700, padding: "3px 7px", borderRadius: 2 }}>DRAFT</span>
          <span style={{ color: "#6b7280", fontSize: 11 }}>6 days ago</span>
          <ActionDropdown />
        </div>
        <button
          type="button"
          style={{
            border: 0,
            background: "transparent",
            color: colors.blue,
            fontSize: 12,
            padding: 0,
            cursor: "pointer",
            display: "inline-flex",
            alignItems: "center",
            gap: 4,
          }}
        >
          Show more
          <svg viewBox="0 0 20 20" width="13" height="13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="m5 7.5 5 5 5-5" />
          </svg>
        </button>
      </div>
    </div>
  );
}
