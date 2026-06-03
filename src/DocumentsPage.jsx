import SummaryHeader from "./SummaryHeader";

const colors = {
  page: "#f8fafc",
  panel: "#fff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#1f2937",
  muted: "#64748b",
  blue: "#1976d2",
  blueSoft: "#eff6ff",
  green: "#2f9e44",
  greenSoft: "#ebfbee",
  warning: "#f59e0b",
  pending: "#94a3b8",
};

const checklistCards = [
  {
    title: "Consents and Declaration Form",
    subtitle: "chf-v2-MfY2oMYMU-MLB",
    itemTitle: "Consents and Declarations",
    itemSubtitle: "No documents attached",
    status: "warning",
    bullets: [
      "Dated within SIXTY (60) days of application date",
      "Signed, dated and completed in full by all borrower(s) and guarantor(s)",
      "Signed, dated and completed in full by Introducer/Broker",
      "Shows signed declaration and consent",
    ],
  },
  {
    title: "Application Notes",
    subtitle: "chf-v2-MfY2oMYMU-MLB",
    itemTitle: "Broker Notes",
    itemSubtitle: "zApplication Notes.PDF",
    status: "verified",
    verified: true,
  },
  {
    title: "PAYG Income (Full Time, Part Time)",
    subtitle: "Annette Judd - NSW BUSINESS CHAMBER U...",
    itemTitle: "Income Statement",
    itemSubtitle: "No documents attached",
    status: "pending",
    bullets: [
      "Dated within SIXTY (60) days of application date",
      "Shows employer's name, employer's ABN and applicant's name",
      "Shows Year to Date (YTD) income",
    ],
    footer: "Other document options",
  },
  {
    title: "PAYG Income (Full Time, Part Time)",
    subtitle: "Paul Mitchell - Metals Acquisition Corp",
    itemTitle: "Income Statement",
    itemSubtitle: "No documents attached",
    status: "pending",
    bullets: [
      "Dated within SIXTY (60) days of application date",
      "Shows employer's name, employer's ABN and applicant's name",
      "Shows Year to Date (YTD) income",
    ],
    footer: "Other document options",
  },
  {
    title: "NextgenID",
    subtitle: "Annette Judd",
    itemTitle: "Verification of Identity (VOI)",
    itemSubtitle: "01. VOI Report PDF",
    extraCount: "+13",
    status: "verified",
    verified: true,
    previewType: "pdf",
  },
  {
    title: "NextgenID",
    subtitle: "Paul Mitchell",
    itemTitle: "Verification of Identity (VOI)",
    itemSubtitle: "01. VOI Report PDF",
    extraCount: "+11",
    status: "verified",
    verified: true,
    previewType: "pdf",
  },
  {
    title: "Additional Documents (Optional)",
    subtitle: "chf-v2-MfY2oMYMU-MLB",
    sectionLabel: "Additional",
    itemTitle: "Additional Documents",
    itemSubtitle: "9 Bendigo SC 180526.PDF",
    status: "verified",
    previewType: "scan",
  },
  {
    title: "Additional Documents (Optional)",
    subtitle: "chf-v2-MfY2oMYMU-MLB",
    sectionLabel: "Additional",
    itemTitle: "Additional Documents",
    itemSubtitle: "15 AVM 11 Bundemar st61... PDF",
    extraCount: "+1",
    status: "verified",
    previewType: "image",
  },
];

function SideIcon({ children }) {
  return <span style={{ color: "#8aa0b4", width: 18, display: "inline-flex", justifyContent: "center" }}>{children}</span>;
}

function CountPill({ count }) {
  return (
    <span style={{ marginLeft: "auto", minWidth: 18, height: 20, border: `1px solid ${colors.border}`, borderRadius: 4, background: "#fff", display: "grid", placeItems: "center", color: colors.muted, fontSize: 11 }}>
      {count}
    </span>
  );
}

function DocumentsSidebar() {
  return (
    <aside
      style={{
        width: 250,
        height: "calc(100vh - 44px)",
        position: "sticky",
        top: 44,
        background: colors.page,
        borderRight: `1px solid ${colors.border}`,
        flexShrink: 0,
        overflowY: "auto",
        zIndex: 40,
      }}
    >
      <div style={{ minHeight: 46, padding: "0 16px", display: "flex", alignItems: "center", background: "#fff", borderBottom: `1px solid ${colors.border}`, fontWeight: 650, fontSize: 14, color: colors.text }}>
        Documents
      </div>

      <div style={{ padding: "14px 14px 20px" }}>
        <div style={{ color: colors.text, fontSize: 14, fontWeight: 500, marginBottom: 18 }}>Checklists</div>
        <div style={{ display: "flex", alignItems: "center", gap: 8, color: colors.muted, fontSize: 12, fontWeight: 650, marginBottom: 14 }}>
          <SideIcon>▦</SideIcon>
          Lender Checklists
        </div>
        <div style={{ paddingLeft: 28, marginBottom: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: colors.blue, fontSize: 12, fontWeight: 650, marginBottom: 14 }}>
            Submission
            <span style={{ width: 40, height: 4, borderRadius: 2, background: colors.green, display: "inline-block", marginLeft: "auto" }} />
          </div>
          <div style={{ display: "flex", alignItems: "center", gap: 10, color: colors.muted, fontSize: 12 }}>
            Settlement
            <span style={{ width: 40, height: 4, borderRadius: 2, background: "#edf2f7", display: "inline-block", marginLeft: "auto" }} />
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 18, marginBottom: 24 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: colors.muted, fontSize: 12, fontWeight: 650, marginBottom: 14 }}>
            <SideIcon>□</SideIcon>
            Folders
          </div>
          <div style={{ paddingLeft: 28, display: "grid", gap: 16 }}>
            <div style={{ display: "flex", alignItems: "center", color: colors.muted, fontSize: 12 }}>All <CountPill count="7" /></div>
            <div style={{ display: "flex", alignItems: "center", color: colors.muted, fontSize: 12 }}>Supporting documents <CountPill count="7" /></div>
          </div>
        </div>

        <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 18 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 8, color: colors.muted, fontSize: 12, fontWeight: 650, marginBottom: 14 }}>
            <SideIcon>⌛</SideIcon>
            Activities
          </div>
          <div style={{ paddingLeft: 28, color: colors.muted, fontSize: 12 }}>History</div>
        </div>
      </div>

      <div style={{ position: "absolute", left: 14, right: 14, bottom: 18, borderTop: `1px solid ${colors.border}`, paddingTop: 14, color: colors.muted, fontSize: 12 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 14 }}>
          <span>Help</span>
          <span style={{ color: colors.blue }}>⌃</span>
        </div>
        <div style={{ paddingLeft: 16, display: "grid", gap: 14 }}>
          <span>Quick start guide</span>
          <span>How-to tutorials</span>
        </div>
      </div>
    </aside>
  );
}

function StatusIcon({ status }) {
  const isVerified = status === "verified";
  const isWarning = status === "warning";
  
  let background = "#e2e8f0";
  if (isVerified) background = colors.green;
  if (isWarning) background = colors.warning;

  return (
    <span
      style={{
        width: 20,
        height: 20,
        borderRadius: "50%",
        background,
        color: "#fff",
        display: "grid",
        placeItems: "center",
        fontSize: 11,
        fontWeight: 800,
        flexShrink: 0,
      }}
    >
      {isVerified ? "\u2713" : ""}
    </span>
  );
}

function PdfPreviewIcon() {
  return (
    <div style={{ width: 54, height: 72, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 3, display: "grid", placeItems: "center", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
      <svg viewBox="0 0 48 62" width="39" height="50" aria-hidden="true">
        <path d="M7 2h23l11 11v47H7z" fill="#fff" stroke="#e02424" strokeWidth="3" />
        <path d="M30 2v12h11" fill="none" stroke="#e02424" strokeWidth="3" />
        <path d="M13 43c7-3 11-13 12-23 2 11 5 18 11 20-7-1-15 0-23 3Z" fill="none" stroke="#e02424" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </svg>
    </div>
  );
}

function DocumentPreviewIcon({ type }) {
  if (type === "pdf") return <PdfPreviewIcon />;

  const isImage = type === "image";
  return (
    <div style={{ width: 54, height: 72, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 3, display: "grid", placeItems: "center", boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>
      <div style={{ width: 36, height: 52, border: `1px solid ${colors.border}`, background: "#f8fafc", padding: 3 }}>
        <div style={{ height: 10, background: isImage ? "#dbeafe" : "#dbe4ea", marginBottom: 4 }} />
        <div style={{ height: 4, background: "#94a3b8", marginBottom: 3 }} />
        <div style={{ height: 4, background: "#cbd5e1", marginBottom: 3 }} />
        <div style={{ height: 18, background: isImage ? "linear-gradient(135deg, #bfdbfe 0%, #fef3c7 100%)" : "#e2e8f0", marginTop: 5 }} />
      </div>
    </div>
  );
}

function DocumentTile({ card }) {
  return (
    <article
      style={{
        background: "#fff",
        border: `1px solid ${colors.border}`,
        borderTop: card.status === "verified" ? `3px solid ${colors.green}` : card.status === "warning" ? `3px solid ${colors.warning}` : `1px solid ${colors.border}`,
        borderRadius: 6,
        minHeight: 240,
        boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
        transition: "transform 0.2s ease, box-shadow 0.2s ease",
      }}
    >
      <header style={{ minHeight: 64, borderBottom: `1px solid ${colors.border}`, display: "flex", alignItems: "center", gap: 12, padding: "0 16px" }}>
        <StatusIcon status={card.status} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ color: colors.text, fontSize: 13, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.title}</div>
          <div style={{ color: colors.muted, fontSize: 11, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.subtitle}</div>
        </div>
      </header>

      {card.itemTitle ? (
        <div style={{ margin: 12, background: "#f8fafc", border: `1px dashed ${colors.borderStrong}`, borderRadius: 4, flex: 1, display: "grid", gridTemplateColumns: "54px 1fr 22px", gap: 12, padding: 12 }}>
          <div style={{ width: 54, height: 72, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 3, display: "grid", placeItems: "center", color: colors.muted, fontSize: 18, boxShadow: "0 1px 2px rgba(0,0,0,0.05)" }}>{card.verified ? "📄" : "+"}</div>
          <div style={{ display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ color: colors.text, fontSize: 12, fontWeight: 700 }}>{card.itemTitle}</div>
            <div style={{ color: colors.muted, fontSize: 11, marginTop: 3 }}>{card.itemSubtitle}</div>
            {card.verified && (
              <span style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 8, background: colors.greenSoft, color: colors.green, borderRadius: 4, padding: "2px 6px", fontSize: 10, fontWeight: 700 }}>
                VERIFIED
              </span>
            )}
          </div>
          <span style={{ color: colors.muted, fontSize: 16, textAlign: "right" }}>⋮</span>
        </div>
      ) : (
        <div style={{ flex: 1, minHeight: 40 }} />
      )}

      {card.bullets && (
        <ul style={{ margin: "0 16px 16px 40px", padding: 0, color: colors.muted, fontSize: 11, lineHeight: 1.6 }}>
          {card.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {card.footer && <div style={{ marginTop: "auto", borderTop: `1px solid ${colors.border}`, padding: "10px 16px", textAlign: "center", color: colors.blue, fontSize: 12, fontWeight: 650 }}>{card.footer} ›</div>}
    </article>
  );
}

function DocumentTileContent({ card }) {
  return (
    <article
      style={{
        background: "#fff",
        border: `1px solid ${colors.border}`,
        borderTop: card.status === "verified" ? `3px solid ${colors.green}` : card.status === "warning" ? `3px solid ${colors.warning}` : `1px solid ${colors.border}`,
        borderRadius: 6,
        minHeight: 240,
        boxShadow: "0 1px 3px rgba(0,0,0,0.02)",
        overflow: "hidden",
        display: "flex",
        flexDirection: "column",
      }}
    >
      <header style={{ minHeight: 64, borderBottom: `1px solid ${colors.border}`, display: "flex", alignItems: "center", gap: 12, padding: "0 16px" }}>
        <StatusIcon status={card.status} />
        <div style={{ minWidth: 0, flex: 1 }}>
          <div style={{ color: colors.text, fontSize: 13, fontWeight: 650, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.title}</div>
          <div style={{ color: colors.muted, fontSize: 11, marginTop: 2, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.subtitle}</div>
        </div>
      </header>

      {card.itemTitle ? (
        <>
          {card.sectionLabel && <div style={{ color: colors.text, fontSize: 12, padding: "12px 12px 0", fontWeight: 500 }}>{card.sectionLabel}</div>}
          <div style={{ margin: 12, background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 2, flex: 1, display: "grid", gridTemplateColumns: "54px minmax(0, 1fr) 22px", gap: 12, padding: 12, minHeight: 118 }}>
            <DocumentPreviewIcon type={card.previewType} />
            <div style={{ display: "flex", flexDirection: "column", justifyContent: "center", minWidth: 0 }}>
              <div style={{ color: colors.text, fontSize: 12, fontWeight: 700, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{card.itemTitle}</div>
              <div style={{ color: colors.muted, fontSize: 11, marginTop: 3, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                {card.itemSubtitle}
                {card.extraCount && <span style={{ marginLeft: 5, color: colors.muted, border: `1px solid ${colors.border}`, borderRadius: 10, padding: "0 5px", fontSize: 9, fontWeight: 700 }}>{card.extraCount}</span>}
              </div>
              {card.verified && (
                <span style={{ display: "inline-flex", alignItems: "center", gap: 4, marginTop: 10, background: colors.greenSoft, color: colors.green, border: `1px solid rgba(47, 158, 68, 0.25)`, borderRadius: 12, padding: "2px 7px", fontSize: 10, fontWeight: 700, width: "fit-content" }}>
                  <span style={{ width: 12, height: 12, borderRadius: "50%", background: colors.green, color: "#fff", display: "inline-grid", placeItems: "center", fontSize: 8, lineHeight: 1 }}>{"\u2713"}</span>
                  Verified
                </span>
              )}
            </div>
            <span style={{ color: colors.muted, fontSize: 16, textAlign: "right" }}>{"\u22EE"}</span>
          </div>
        </>
      ) : (
        <div style={{ flex: 1, minHeight: 40 }} />
      )}

      {card.bullets && (
        <ul style={{ margin: "0 16px 16px 40px", padding: 0, color: colors.muted, fontSize: 11, lineHeight: 1.6 }}>
          {card.bullets.map((bullet) => (
            <li key={bullet}>{bullet}</li>
          ))}
        </ul>
      )}
      {card.footer && <div style={{ marginTop: "auto", borderTop: `1px solid ${colors.border}`, padding: "10px 16px", textAlign: "center", color: colors.blue, fontSize: 12, fontWeight: 650 }}>{card.footer} &gt;</div>}
    </article>
  );
}

function ToolbarButton({ children, active }) {
  return (
    <button
      type="button"
      style={{
        height: 30,
        minWidth: 32,
        border: active ? `1px solid ${colors.blue}` : `1px solid ${colors.borderStrong}`,
        background: active ? colors.blueSoft : "#fff",
        color: active ? colors.blue : colors.muted,
        borderRadius: 3,
        display: "inline-grid",
        placeItems: "center",
        fontSize: 13,
        cursor: "pointer",
      }}
    >
      {children}
    </button>
  );
}

export default function DocumentsPage() {
  return (
    <>
      <DocumentsSidebar />
      <main style={{ flex: 1, minWidth: 0, height: "calc(100vh - 44px)", overflow: "hidden", display: "flex", flexDirection: "column", background: "#fff" }}>
        <SummaryHeader />
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <div style={{ flex: 1, overflowY: "auto", padding: "22px 34px 34px" }}>
            <div style={{ borderTop: "1px solid #e2e8f0", paddingTop: 22 }}>
              <div style={{ height: 86, border: `1px dashed ${colors.borderStrong}`, background: colors.page, borderRadius: 8, display: "grid", placeItems: "center", color: colors.muted, fontSize: 16, marginBottom: 32, position: "relative" }}>
                <span>Drag & drop documents to upload or <b style={{ color: colors.blue, fontWeight: 600, cursor: "pointer" }}>browse files</b></span>
                <span style={{ position: "absolute", right: 16, bottom: 10, color: colors.muted, fontSize: 11 }}>Acceptable file formats: PDF, JPEG, PNG ⓘ</span>
              </div>

              <h1 style={{ margin: "0 0 4px", color: colors.text, fontSize: 22, fontWeight: 700 }}>Submission checklist</h1>
              <p style={{ margin: "0 0 24px", color: colors.muted, fontSize: 14 }}>Provide the following documents to complete your application submission.</p>

              <div style={{ background: colors.blueSoft, borderRadius: 6, borderLeft: `4px solid ${colors.blue}`, color: "#1e40af", padding: "12px 16px", marginBottom: 28, fontSize: 13 }}>
                <strong>eSign required:</strong> To speed up processing, the lender requires an eSign request. <span style={{ textDecoration: "underline", cursor: "pointer", fontWeight: 600 }}>Create eSign request</span>
              </div>

              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 16, marginBottom: 24 }}>
                <div style={{ display: "flex", alignItems: "center", gap: 8 }}>
                  <ToolbarButton>□</ToolbarButton>
                  <ToolbarButton active>▣</ToolbarButton>
                  <ToolbarButton>▤</ToolbarButton>
                  <span style={{ marginLeft: 12, display: "inline-flex", alignItems: "center", gap: 10, color: colors.text, fontSize: 12, fontWeight: 500 }}>
                    <span style={{ width: 32, height: 18, borderRadius: 16, background: "#cbd5e1", display: "inline-flex", alignItems: "center", padding: 2, cursor: "pointer" }}>
                      <span style={{ width: 14, height: 14, borderRadius: "50%", background: "#fff" }} />
                    </span>
                    Show outstanding
                  </span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 18, color: colors.blue, fontSize: 13 }}>
                  <span style={{ color: colors.muted, cursor: "pointer" }}>Print checklist</span>
                  <span style={{ cursor: "pointer", fontWeight: 600 }}>eSign request</span>
                  <button type="button" style={{ border: `1px solid ${colors.borderStrong}`, background: "#fff", color: colors.text, borderRadius: 4, padding: "6px 12px", fontSize: 12, fontWeight: 500 }}>Verify ⌄</button>
                  <button type="button" style={{ border: 0, background: colors.blue, color: "#fff", borderRadius: 4, padding: "8px 16px", fontWeight: 600, fontSize: 12, cursor: "pointer" }}>Send documents</button>
                </div>
              </div>

              <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(260px, 1fr))", gap: 24 }}>
                {checklistCards.map((card, index) => (
                  <DocumentTileContent key={`${card.title}-${card.subtitle}-${index}`} card={card} />
                ))}
              </div>
            </div>
          </div>

          <aside style={{ width: 48, borderLeft: `1px solid ${colors.border}`, background: "#fff", flexShrink: 0, display: "flex", flexDirection: "column", alignItems: "center", paddingTop: 24, gap: 26, color: "#0f172a" }}>
            <span>⚑</span>
            <span>▣</span>
          </aside>
        </div>
      </main>
    </>
  );
}
