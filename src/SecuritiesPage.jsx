import { useState } from "react";
import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import Sidebar, { SidebarButton } from "./Sidebar";
import SharedTodoPanel from "./TodoPanel";

const securityMenu = [
  "Type of security",
  "Location",
  "Property details",
  "Property value",
  "Title details",
  "Contact for access",
  "Property expenses",
  "Existing mortgages",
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

const initialExistingMortgages = [
  {
    id: 1,
    creditor: "CBA",
    balance: "$180,967.57",
    limit: "$183,007.12",
    repayment: "$1,128.40",
  },
  {
    id: 2,
    creditor: "CBA",
    balance: "$171,649.01",
    limit: "$180,908.73",
    repayment: "$1,048.11",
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
  green: "#2f9e44",
};

function parseCurrency(value) {
  const number = Number(String(value).replace(/[^0-9.-]/g, ""));
  return Number.isFinite(number) ? number : 0;
}

function formatCurrency(value) {
  return value.toLocaleString("en-AU", {
    style: "currency",
    currency: "AUD",
    minimumFractionDigits: 2,
  });
}

const selectOptions = {
  Type: ["1st Registered Mortgage", "2nd Registered Mortgage"],
  "Transaction type": ["Owns - Existing Mortgage", "Purchase", "Refinance"],
  Status: ["Established", "Under construction", "Vacant land"],
  "Property primary purpose": ["Investment Residential", "Owner Occupied"],
  Holding: ["Joint Tenants", "Tenants in Common"],
  Zoning: ["Residential", "Commercial", "Rural"],
  "Property type": ["Fully Detached House", "Townhouse", "Apartment", "Unit"],
  Frequency: ["Monthly", "Weekly", "Fortnightly", "Yearly"],
  "Basis of estimate": ["Certified Valuation", "Contract of Sale", "Rates Notice"],
  "Title type": ["Freehold", "Leasehold", "Company title"],
  Title: ["Torrens", "Strata", "Community"],
  "Title identification type": ["Torrens Volume", "Torrens Lot", "Torrens Folio", "Torrens Plan"],
  Contact: ["Annette Judd", "Paul Mitchell"],
};

function Field({ label, value = "", onChange = () => {}, style }) {
  return (
    <label style={{ display: "flex", flexDirection: "column", gap: 4, ...style }}>
      <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>{label}</span>
      <input
        value={value}
        onChange={(event) => onChange(event.target.value)}
        style={{
          height: 32,
          border: `1px solid ${colors.borderStrong}`,
          borderRadius: 4,
          padding: "5px 9px",
          fontSize: 12,
          color: colors.text,
          outline: "none",
          background: "#fff",
        }}
      />
    </label>
  );
}

function SelectField({ label, value, onChange, options, style }) {
  return <Dropdown label={label} value={value} onChange={onChange} options={options || selectOptions[label] || [value]} style={style} />;
}

function Toggle({ label, selected: initialSelected = "No", options = ["Yes", "No"], onChange }) {
  const [selected, setSelected] = useState(initialSelected);

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 6 }}>
      {label && <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>{label}</span>}
      <div style={{ display: "inline-flex", background: "#f1f5f9", padding: 2, borderRadius: 6, width: "fit-content" }}>
        {options.map((option) => {
          const isActive = selected === option;
          return (
            <button
              key={option}
              type="button"
              onClick={() => {
                setSelected(option);
                onChange?.(option);
              }}
              style={{
                minWidth: 44,
                height: 28,
                border: 0,
                background: isActive ? "#fff" : "transparent",
                color: isActive ? colors.text : colors.muted,
                fontSize: 12,
                fontWeight: isActive ? 650 : 500,
                cursor: "pointer",
                borderRadius: 4,
                boxShadow: isActive ? "0 1px 2px rgba(0,0,0,0.1)" : "none",
                transition: "all 0.2s ease",
              }}
            >
              {option}
            </button>
          );
        })}
      </div>
    </div>
  );
}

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

function IconButton({ label, children, onClick }) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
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

function AddButton({ children, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        border: `1px solid ${colors.blue}`,
        background: "#fff",
        color: colors.blue,
        padding: "5px 10px",
        borderRadius: 4,
        fontSize: 12,
        cursor: "pointer",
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

function SecuritiesSidebar({ activeSection, setActiveSection }) {
  return (
    <Sidebar title="Securities (2)" showClose>
      <div style={{ borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ padding: "16px 16px 10px", fontWeight: 700, fontSize: 13, color: colors.text, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>30 FAIRVIEW STREET DUBBO ...</div>
        <div style={{ padding: "0 12px 12px" }}>
        {securityMenu.map((item) => (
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
      </div>
      <div style={{ padding: "16px", color: colors.text }}>
        <div style={{ fontWeight: 700, fontSize: 13, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>11 BLUNDEMAR STREET WON...</div>
      </div>
    </Sidebar>
  );
}

function Section({ title, children, id }) {
  return (
    <section id={id || toSectionId(title)} style={{ scrollMarginTop: 18, background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 8, padding: "24px 28px", marginBottom: 24, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)" }}>
      <h2 style={{ margin: "0 0 18px", fontSize: 18, color: colors.text, fontWeight: 700 }}>{title}</h2>
      {children}
    </section>
  );
}

function SecuritiesContent({ onScroll }) {
  return (
    <div onScroll={onScroll} style={{ flex: 1, background: colors.page, padding: "24px 32px", overflowY: "auto" }}>
      <div style={{ maxWidth: 1120 }}>
        <Section title="Type of security">
          <div style={{ display: "grid", gridTemplateColumns: "210px 230px 120px", gap: 24, alignItems: "end", marginBottom: 20 }}>
            <SelectField label="Type" value="1st Registered Mortgage" />
            <SelectField label="Transaction type" value="Owns - Existing Mortgage" />
            <Toggle label="Is primary security?" selected="No" />
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: 4, maxWidth: 900 }}>
            <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>Ownership</span>
            <button
              type="button"
              style={{
                minHeight: 54,
                border: `1px solid ${colors.borderStrong}`,
                borderRadius: 4,
                background: "#fff",
                color: colors.text,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                padding: "8px 12px",
                textAlign: "left",
                cursor: "pointer",
              }}
            >
              <span>
                <span style={{ display: "block", fontSize: 13 }}>Annette Judd (100%)</span>
                <span style={{ display: "block", color: colors.muted, fontSize: 11, marginTop: 3 }}>Manual allocation</span>
              </span>
              <span style={{ color: colors.muted }}>v</span>
            </button>
          </label>
        </Section>

        <Section title="Location">
          <Toggle label="Is for pre-approval?" selected="No" />
          <div style={{ marginTop: 12 }}>
            <div style={{ color: colors.muted, fontSize: 11, fontWeight: 500, marginBottom: 4 }}>
              Address
              <span style={{ background: colors.green, color: "#fff", borderRadius: 4, padding: "2px 6px", fontSize: 9, fontWeight: 800, marginLeft: 8 }}>VERIFIED</span>
            </div>
            <div style={{ position: "relative" }}>
              <Field label="" value="30 FAIRVIEW STREET DUBBO NSW 2830" />
              <button
                type="button"
                aria-label="Edit address"
                title="Edit address"
                style={{ position: "absolute", right: 8, bottom: 3, border: 0, background: "transparent", color: colors.text, cursor: "pointer", padding: 0, width: 26, height: 26 }}
              >
                <PencilIcon />
              </button>
            </div>
          </div>
        </Section>

        <Section title="Property Details">
          <div style={{ display: "grid", gridTemplateColumns: "140px 210px 260px", gap: 14, alignItems: "end" }}>
            <SelectField label="Status" value="Established" />
            <SelectField label="Property primary purpose" value="Investment Residential" />
            <SelectField label="Holding" value="Joint Tenants" />
            <SelectField label="Zoning" value="Residential" />
            <SelectField label="Property type" value="Fully Detached House" style={{ gridColumn: "2 / span 2", maxWidth: 300 }} />
            <Toggle label="Off the plan?" selected="No" />
            <Toggle label="Heritage Property?" selected="No" />
            <Field label="Floor area (m2)" value="" style={{ gridColumn: "1 / 2" }} />
            <Field label="Rental income (gross)" value="$0.00" />
            <SelectField label="Frequency" value="Monthly" />
            <Toggle label="Has evidence of tenancy?" selected="No" />
            <Toggle label="Is holiday rental?" selected="No" />
            <Field label="Lend area (m2)" value="664" />
            <Field label="No. of bedrooms" value="" />
            <Field label="No. of bathrooms" value="" />
            <Toggle label="Is display/exhibition home?" selected="No" />
            <Toggle label="Is non arm's length transaction?" selected="No" />
          </div>
        </Section>

        <Section title="Property value">
          <div style={{ display: "grid", gridTemplateColumns: "220px 220px", gap: 14 }}>
            <SelectField label="Basis of estimate" value="Certified Valuation" />
            <Field label="Estimated value" value="$700,000.00" />
          </div>
        </Section>

        <TitleDetailsContent />

        <Section title="Property expenses">
          <button type="button" style={{ border: `1px solid ${colors.blue}`, background: "#fff", color: colors.blue, padding: "5px 10px", borderRadius: 4, fontSize: 12, cursor: "pointer" }}>
            + Expense
          </button>
        </Section>
      </div>
    </div>
  );
}

function TitleIdentifierRow({ type, details }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "170px 190px 36px", gap: 12, alignItems: "end", marginBottom: 10 }}>
      <SelectField label="Title identification type" value={type} />
      <Field label="Details" value={details} />
      <IconButton label={`Delete ${type}`}>
        <TrashIcon />
      </IconButton>
    </div>
  );
}

function TitleDetailsContent() {
  const [mortgages, setMortgages] = useState(initialExistingMortgages);
  const mortgageTotals = mortgages.reduce(
    (totals, mortgage) => ({
      balance: totals.balance + parseCurrency(mortgage.balance),
      limit: totals.limit + parseCurrency(mortgage.limit),
      repayment: totals.repayment + parseCurrency(mortgage.repayment),
    }),
    { balance: 0, limit: 0, repayment: 0 }
  );

  function updateMortgage(id, field, value) {
    setMortgages((current) =>
      current.map((mortgage) => (mortgage.id === id ? { ...mortgage, [field]: value } : mortgage))
    );
  }

  function addMortgage() {
    setMortgages((current) => [
      ...current,
      {
        id: Date.now(),
        creditor: "",
        balance: "$0.00",
        limit: "$0.00",
        repayment: "$0.00",
      },
    ]);
  }

  function deleteMortgage(id) {
    setMortgages((current) => current.filter((mortgage) => mortgage.id !== id));
  }

  return (
    <>
        <Section title="Title details">
          <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden", marginBottom: 14 }}>
            <div style={{ display: "grid", gridTemplateColumns: "48px 1fr 1fr", color: colors.muted, fontSize: 11, padding: "10px 12px", background: "#f8fafc" }}>
              <span />
              <span>Applicant(s)</span>
              <span>Applicant role</span>
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "48px 1fr 1fr", alignItems: "center", borderTop: `1px solid ${colors.border}`, padding: "8px 12px", fontSize: 12 }}>
              <input type="checkbox" aria-label="Change of name required for Paul Mitchell" />
              <span style={{ color: colors.text }}>Paul Mitchell</span>
              <span style={{ color: colors.text }}>Co-applicant</span>
            </div>
          </div>

          <TitleIdentifierRow type="Torrens Volume" details="0" />
          <TitleIdentifierRow type="Torrens Lot" details="60" />
          <TitleIdentifierRow type="Torrens Folio" details="0" />
          <TitleIdentifierRow type="Torrens Plan" details="DP247747" />
          <AddButton>+ Title identifier</AddButton>
        </Section>

        <Section title="Contact for access">
          <div style={{ maxWidth: 190, marginBottom: 12 }}>
            <SelectField label="Contact" value="Annette Judd" />
          </div>
          <label style={{ display: "flex", flexDirection: "column", gap: 4 }}>
            <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>Access Notes</span>
            <textarea
              style={{
                minHeight: 74,
                border: `1px solid ${colors.borderStrong}`,
                borderRadius: 6,
                padding: "8px 9px",
                fontSize: 12,
                color: colors.text,
                outline: "none",
                resize: "vertical",
                fontFamily: "inherit",
              }}
            />
          </label>
        </Section>

        <Section title="Existing mortgages">
          <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1.2fr 1fr 1fr 1fr 90px", color: colors.muted, fontSize: 11, padding: "12px 12px", background: "#f8fafc", borderBottom: `1px solid ${colors.border}`, fontWeight: 700 }}>
              <span>Creditor</span>
              <span>Balance</span>
              <span>Limit</span>
              <span>Repayment (monthly)</span>
              <span>Actions</span>
            </div>
            {mortgages.map((mortgage, index) => (
              <div
                key={mortgage.id}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1.2fr 1fr 1fr 1fr 90px",
                  alignItems: "center",
                  padding: "9px 12px",
                  borderTop: `1px solid ${colors.border}`,
                  fontSize: 12,
                  background: "#fff",
                }}
              >
                <input
                  aria-label={`Creditor for existing mortgage ${index + 1}`}
                  value={mortgage.creditor}
                  onChange={(event) => updateMortgage(mortgage.id, "creditor", event.target.value)}
                  style={{
                    width: "calc(100% - 10px)",
                    border: `1px solid ${colors.borderStrong}`,
                    borderRadius: 3,
                    padding: "5px 7px",
                    color: "#2563eb",
                    fontSize: 11,
                    outline: "none",
                  }}
                />
                {["balance", "limit", "repayment"].map((field) => (
                  <input
                    key={field}
                    aria-label={`${field} for existing mortgage ${index + 1}`}
                    value={mortgage[field]}
                    onChange={(event) => updateMortgage(mortgage.id, field, event.target.value)}
                    onBlur={(event) => updateMortgage(mortgage.id, field, formatCurrency(parseCurrency(event.target.value)))}
                    style={{
                      width: "calc(100% - 10px)",
                      border: `1px solid ${colors.borderStrong}`,
                      borderRadius: 3,
                      padding: "5px 7px",
                      color: colors.text,
                      fontSize: 12,
                      fontWeight: 600,
                      outline: "none",
                    }}
                  />
                ))}
                <span style={{ display: "flex", gap: 6 }}>
                  <IconButton label={`Edit existing mortgage ${index + 1}`}>
                    <PencilIcon />
                  </IconButton>
                  <IconButton label={`Delete existing mortgage ${index + 1}`} onClick={() => deleteMortgage(mortgage.id)}>
                    <TrashIcon />
                  </IconButton>
                </span>
              </div>
            ))}
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1.2fr 1fr 1fr 1fr 90px",
                alignItems: "center",
                  padding: "12px 12px",
                borderTop: `1px solid ${colors.border}`,
                fontSize: 12,
                  background: "#fcfcfd",
                fontWeight: 800,
                  color: colors.blue,
              }}
            >
                <span style={{ color: colors.text }}>Total</span>
              <span>{formatCurrency(mortgageTotals.balance)}</span>
              <span>{formatCurrency(mortgageTotals.limit)}</span>
              <span>{formatCurrency(mortgageTotals.repayment)}</span>
              <span />
            </div>
          </div>
          <div style={{ marginTop: 8 }}>
            <AddButton onClick={addMortgage}>+ Existing mortgage</AddButton>
          </div>
        </Section>
    </>
  );
}

function ComingSoon({ title }) {
  return (
    <div style={{ flex: 1, background: colors.page, padding: "24px 32px", overflowY: "auto" }}>
      <div style={{ minHeight: "55vh", display: "flex", alignItems: "center", justifyContent: "center", textAlign: "center" }}>
        <div>
          <h2 style={{ margin: "0 0 8px", color: colors.text, fontSize: 20, fontWeight: 650 }}>{title}</h2>
          <div style={{ color: colors.muted, fontSize: 13 }}>Coming soon</div>
        </div>
      </div>
    </div>
  );
}

function TodoPanel() {
  return (
    <aside style={{ width: 380, height: "100%", background: colors.page, borderLeft: `1px solid ${colors.border}`, padding: "14px 18px", overflowY: "auto", flexShrink: 0 }}>
      <Dropdown
        value="Show more"
        options={["Show more", "Security summary", "Audit history", "Validation details"]}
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
          <div style={{ textAlign: "right", color: "#2563eb", fontSize: 11, marginTop: 8 }}>Show less ^</div>
        </div>
      </div>

      <div style={{ background: "#fff", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 14px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: colors.muted }}>Validation check</h3>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: colors.text }}>
          <span>
            Applicants <b style={{ color: "#dc2626" }}>2</b>
          </span>
          <span style={{ color: colors.muted }}>v</span>
        </div>
      </div>
    </aside>
  );
}

export default function SecuritiesPage() {
  const [activeSection, setActiveSection] = useState(securityMenu[0]);

  return (
    <>
      <SecuritiesSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <SecuritiesContent onScroll={(event) => setActiveSection(getActiveSection(securityMenu, event.currentTarget))} />
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
