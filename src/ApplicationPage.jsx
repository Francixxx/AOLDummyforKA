import { useState } from "react";
import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import Sidebar, { SidebarButton } from "./Sidebar";
import SharedTodoPanel from "./TodoPanel";

const menuItems = [
  "Application",
  "Originator details",
  "Legal representation",
  "Loan documents",
  "Originator comments",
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

const selectOptions = {
  "Submission type": ["New Loan Application", "Variation", "Top up", "Refinance"],
  "Broker group": ["Specialist Finance Group", "Australian Finance Group", "Mortgage Choice", "Loan Market"],
  Title: ["Mr", "Mrs", "Ms", "Miss", "Dr"],
  "Documents delivery method": ["E-Sign", "Paper", "Email"],
  "Receive loan offer documentation": ["All applicants", "Primary applicant", "Broker only"],
};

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

const sectionCardStyle = {
  background: colors.panel,
  border: `1px solid ${colors.border}`,
  borderRadius: 6,
  padding: "18px 20px",
  marginBottom: 18,
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
};

const sectionTitleStyle = {
  margin: "0 0 14px",
  fontSize: 15,
  color: colors.text,
  fontWeight: 650,
};

function Field({ label, value, onChange, style }) {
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

function SelectField({ label, value = "", onChange, style }) {
  return <Dropdown label={label} value={value} onChange={onChange} options={selectOptions[label] || [value]} style={style} />;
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

function Section({ title, children }) {
  return (
    <section id={toSectionId(title)} style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h2 style={sectionTitleStyle}>{title}</h2>
      {children}
    </section>
  );
}

function Toggle({ selected, onChange }) {
  return (
    <div style={{ display: "inline-flex" }}>
      {["Yes", "No"].map((option) => (
        <button
          key={option}
          type="button"
          onClick={() => onChange(option)}
          style={{
            minWidth: 38,
            height: 28,
            border: `1px solid ${colors.borderStrong}`,
            borderLeftWidth: option === "No" ? 0 : 1,
            background: selected === option ? "#4b5563" : "#fff",
            color: selected === option ? "#fff" : "#374151",
            fontSize: 12,
            fontWeight: 600,
            cursor: "pointer",
            borderRadius: option === "Yes" ? "4px 0 0 4px" : "0 4px 4px 0",
          }}
        >
          {option}
        </button>
      ))}
    </div>
  );
}

function ApplicationForm({ form, setForm, onScroll }) {
  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <div onScroll={onScroll} style={{ flex: 1, background: colors.page, padding: "24px 32px", overflowY: "auto" }}>
      <div style={{ width: "100%" }}>
        <h1 id="application" style={{ scrollMarginTop: 18, fontSize: 21, color: colors.text, fontWeight: 650, margin: "0 0 16px" }}>Application</h1>
        <SelectField label="Submission type" value={form.submissionType} onChange={(value) => updateField("submissionType", value)} style={{ width: 220, marginBottom: 20 }} />

        <Section title="Originator details">
          <div style={{ display: "grid", gridTemplateColumns: "250px 320px 1fr", gap: "10px 14px", alignItems: "end" }}>
            <Field label="Broker number" value={form.brokerNumber} onChange={(value) => updateField("brokerNumber", value)} style={{ gridColumn: "1 / 2" }} />
            <SelectField label="Broker group" value={form.brokerGroup} onChange={(value) => updateField("brokerGroup", value)} style={{ gridColumn: "1 / 3" }} />
            <Field label="Company Name" value={form.companyName} onChange={(value) => updateField("companyName", value)} style={{ gridColumn: "1 / 3" }} />
            <Field label="Company ABN" value={form.companyAbn} onChange={(value) => updateField("companyAbn", value)} />
            <SelectField label="Title" value={form.title} onChange={(value) => updateField("title", value)} style={{ width: 76 }} />
            <Field label="First name" value={form.firstName} onChange={(value) => updateField("firstName", value)} style={{ width: 170 }} />
            <Field label="Last name" value={form.lastName} onChange={(value) => updateField("lastName", value)} style={{ width: 170 }} />
            <Field label="Mobile number" value={form.mobileNumber} onChange={(value) => updateField("mobileNumber", value)} style={{ width: 170 }} />
            <Field label="Phone number" value={form.phoneNumber} onChange={(value) => updateField("phoneNumber", value)} style={{ width: 200 }} />
            <Field label="Email" value={form.email} onChange={(value) => updateField("email", value)} style={{ width: 230 }} />
            <div style={{ gridColumn: "1 / -1", position: "relative" }}>
              <Field label="Address" value={form.address} onChange={(value) => updateField("address", value)} />
              <span style={{ position: "absolute", right: 12, bottom: 7, color: "#1f2937", fontSize: 13 }}></span>
            </div>
          </div>
        </Section>

        <Section title="Legal representation">
          <div style={{ color: colors.muted, fontSize: 12, marginBottom: 8, fontWeight: 500 }}>Will the applicant(s) be representing themselves?</div>
          <Toggle selected={form.represented} onChange={(value) => updateField("represented", value)} />
        </Section>

        <Section title="Loan documents">
          <div style={{ display: "grid", gridTemplateColumns: "235px 315px", gap: 24 }}>
            <SelectField label="Documents delivery method" value={form.documentsDeliveryMethod} onChange={(value) => updateField("documentsDeliveryMethod", value)} />
            <SelectField
              label="Receive loan offer documentation"
              value={form.receiveLoanOfferDocumentation}
              onChange={(value) => updateField("receiveLoanOfferDocumentation", value)}
            />
          </div>
        </Section>

        <Section title="Originator comments">
          <label style={{ display: "flex", flexDirection: "column", gap: 3 }}>
            <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>Comments</span>
            <textarea
              value={form.comments}
              onChange={(event) => updateField("comments", event.target.value)}
              style={{
                minHeight: 60,
                border: `1px solid ${colors.borderStrong}`,
                borderRadius: 4,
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
      </div>
    </div>
  );
}

function ApplicationSidebar({ active, setActive }) {
  return (
    <Sidebar title="Application">
      <div style={{ padding: "14px 12px" }}>
        {menuItems.map((item) => (
          <SidebarButton
            key={item}
            label={item}
            active={active === item}
            onClick={() => {
              setActive(item);
              scrollToSection(item);
            }}
          />
        ))}
      </div>
    </Sidebar>
  );
}

function TodoPanel() {
  return (
    <aside style={{ width: 380, height: "100%", background: colors.page, borderLeft: `1px solid ${colors.border}`, padding: "14px 18px", overflowY: "auto", flexShrink: 0 }}>
      <Dropdown
        value="Show more"
        options={["Show more", "Application notes", "Audit history", "Serviceability details"]}
        buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, margin: "0 0 18px", padding: 0, justifyContent: "flex-start", gap: 6 }}
        menuStyle={{ minWidth: 170 }}
      />
      <div style={{ ...sectionCardStyle, padding: "16px 14px", marginBottom: 14 }}>
        <h2 style={{ margin: "0 0 18px", fontSize: 19, fontWeight: 650, color: colors.text }}>To do</h2>
        <div style={{ borderTop: "3px solid #16a34a", padding: "8px 0 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <strong style={{ color: colors.text, fontSize: 14 }}>Policy check</strong>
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
          <div style={{ textAlign: "right", color: "#2563eb", fontSize: 11, marginTop: 8 }}>Show less</div>
        </div>
      </div>

      <div style={{ ...sectionCardStyle, padding: "16px 14px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: colors.muted }}>Validation check</h3>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: colors.text, fontSize: 13, fontWeight: 600 }}>
            Applicants <b style={{ color: "#dc2626" }}>!</b>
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

function ComingSoon({ title }) {
  return (
    <div style={{ flex: 1, background: "#fff", padding: "26px 28px 18px", overflowY: "auto" }}>
      <div
        style={{
          minHeight: "55vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: "#687383",
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 8px", color: "#344054", fontSize: 20, fontWeight: 500 }}>{title}</h2>
          <div style={{ fontSize: 13 }}>Coming soon</div>
        </div>
      </div>
    </div>
  );
}

export default function ApplicationPage({ form, setForm }) {
  const [activeSection, setActiveSection] = useState("Application");

  return (
    <>
      <ApplicationSidebar active={activeSection} setActive={setActiveSection} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <ApplicationForm
            form={form}
            setForm={setForm}
            onScroll={(event) => setActiveSection(getActiveSection(menuItems, event.currentTarget))}
          />
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
