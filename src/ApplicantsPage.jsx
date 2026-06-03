import { useState } from "react";
import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import Sidebar, { SidebarButton } from "./Sidebar";
import SharedTodoPanel from "./TodoPanel";

const applicantMenu = [
  "Type of applicant",
  "Personal details",
  "Contact details",
  "Addresses",
  "Employment details",
  "Financial Passport",
  "Identification documents",
  "Declarations",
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
  "Applicant type": ["Person", "Company", "Trust", "Partnership"],
  "Applicant role": ["Primary applicant", "Co-applicant", "Guarantor"],
  Title: ["Mr", "Mrs", "Ms", "Miss", "Dr"],
  Gender: ["Female", "Male", "Non-binary", "Prefer not to say"],
  "Marital status": ["De Facto", "Single", "Married", "Separated", "Divorced"],
  Spouse: ["Paul Mitchell", "None"],
  "Residency status": ["Australian Citizen", "Permanent Resident", "Temporary Resident"],
  "Preferred contact method": ["Mobile Phone", "Home Phone", "Business Phone", "Email"],
  "Current housing situation": ["Own Home - Mortgage", "Own Home - No Mortgage", "Renting", "Boarding", "Living with parents"],
  Frequency: ["Yearly", "Monthly", "Fortnightly", "Weekly"],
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

const pageStyle = {
  flex: 1,
  background: colors.page,
  padding: "24px 32px",
  overflowY: "auto",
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

const addButtonStyle = {
  border: `1px solid ${colors.blue}`,
  background: "#fff",
  color: "#1d4ed8",
  padding: "5px 10px",
  borderRadius: 4,
  fontSize: 12,
  cursor: "pointer",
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

function SelectField({ label, value, onChange, options, style }) {
  return <Dropdown label={label} value={value} onChange={onChange} options={options || selectOptions[label] || [value]} style={style} />;
}

function Toggle({ label, active = "No", onChange }) {
  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
      <span style={{ color: colors.muted, fontSize: 11, fontWeight: 500 }}>{label}</span>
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
              background: active === option ? "#4b5563" : "#fff",
              color: active === option ? "#fff" : "#374151",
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

function ActionIcons({ editLabel, deleteLabel }) {
  return (
    <span style={{ display: "inline-flex", gap: 6 }}>
      <IconButton label={editLabel}>
        <PencilIcon />
      </IconButton>
      <IconButton label={deleteLabel}>
        <TrashIcon />
      </IconButton>
    </span>
  );
}

function AddModal({ title, onClose }) {
  const [name, setName] = useState("");
  const [details, setDetails] = useState("");

  if (!title) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="add-modal-title"
      style={{
        position: "fixed",
        inset: 0,
        background: "rgba(15, 23, 42, 0.35)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        zIndex: 1000,
        padding: 20,
      }}
    >
      <div style={{ width: 440, maxWidth: "100%", background: "#fff", borderRadius: 8, boxShadow: "0 18px 45px rgba(15, 23, 42, 0.25)" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "16px 18px", borderBottom: `1px solid ${colors.border}` }}>
          <h2 id="add-modal-title" style={{ margin: 0, color: colors.text, fontSize: 16, fontWeight: 650 }}>
            {title}
          </h2>
          <button type="button" onClick={onClose} aria-label="Close modal" style={{ border: 0, background: "transparent", color: "#4b5563", fontSize: 18, cursor: "pointer" }}>
            x
          </button>
        </div>
        <div style={{ padding: 18, display: "grid", gap: 14 }}>
          <Field label="Name" value={name} onChange={setName} />
          <Field label="Details" value={details} onChange={setDetails} />
        </div>
        <div style={{ display: "flex", justifyContent: "flex-end", gap: 8, padding: "14px 18px", borderTop: `1px solid ${colors.border}`, background: "#f8fafc", borderRadius: "0 0 8px 8px" }}>
          <button
            type="button"
            onClick={onClose}
            style={{ border: `1px solid ${colors.borderStrong}`, background: "#fff", color: colors.text, padding: "7px 13px", borderRadius: 4, fontSize: 12, cursor: "pointer" }}
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={onClose}
            style={{ border: `1px solid ${colors.blue}`, background: colors.blue, color: "#fff", padding: "7px 13px", borderRadius: 4, fontSize: 12, cursor: "pointer" }}
          >
            Add
          </button>
        </div>
      </div>
    </div>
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

function ApplicantsSidebar({ activeSection, setActiveSection }) {
  return (
    <Sidebar title="Applicants (2)">
      <div style={{ padding: "14px 12px 12px", borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ fontWeight: 700, fontSize: 13, color: "#374151" }}>Annette Judd</div>
        <div style={{ color: "#6b7280", fontSize: 11, marginBottom: 8 }}>Primary applicant</div>
        {applicantMenu.map((item) => (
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
      <div style={{ padding: "14px 12px", color: "#374151" }}>
        <div style={{ fontWeight: 700, fontSize: 13 }}>Paul Mitchell</div>
        <div style={{ color: "#6b7280", fontSize: 11 }}>Co-applicant</div>
      </div>
    </Sidebar>
  );
}

function ApplicantsForm({ form, setForm, openAddModal }) {
  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <div style={pageStyle}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 16 }}>
        <h1 style={{ fontSize: 21, color: colors.text, fontWeight: 650, margin: 0 }}>Applicants</h1>
      <button
        type="button"
        onClick={() => openAddModal("Add Applicant")}
        style={addButtonStyle}
      >
        + Applicant
      </button>
      </div>

      <div style={sectionCardStyle}>
        <div style={{ display: "flex", alignItems: "center", gap: 10, marginBottom: 20 }}>
          <h2 style={{ margin: 0, fontSize: 19, fontWeight: 650, color: colors.text }}>Annette Judd</h2>
          <span style={{ color: "#111827", fontSize: 14 }}>#</span>
        </div>

        <section id="type-of-applicant" style={{ scrollMarginTop: 18, borderBottom: `1px solid ${colors.border}`, paddingBottom: 20, marginBottom: 18 }}>
          <h3 style={sectionTitleStyle}>Type of applicant</h3>
          <div style={{ display: "grid", gridTemplateColumns: "120px 160px", gap: 14 }}>
            <SelectField label="Applicant type" value={form.applicantType} onChange={(value) => updateField("applicantType", value)} />
            <SelectField label="Applicant role" value={form.applicantRole} onChange={(value) => updateField("applicantRole", value)} />
          </div>
        </section>

        <section id="personal-details" style={{ scrollMarginTop: 18 }}>
          <h3 style={sectionTitleStyle}>Personal details</h3>
          <div style={{ display: "grid", gridTemplateColumns: "72px 160px 160px 160px", gap: 14 }}>
            <SelectField label="Title" value={form.title} onChange={(value) => updateField("title", value)} />
            <Field label="First name" value={form.firstName} onChange={(value) => updateField("firstName", value)} />
            <Field label="Middle name" value={form.middleName} onChange={(value) => updateField("middleName", value)} />
            <Field label="Family name" value={form.familyName} onChange={(value) => updateField("familyName", value)} />
          </div>

          <p style={{ color: "#6b7280", fontSize: 12, margin: "8px 0 4px" }}>
            Applicant's name on some Identification Documents differs from the applicant name entered here. Please confirm this is the applicant's legal name.
          </p>
          <Toggle label="" active={form.legalNameConfirmed} onChange={(value) => updateField("legalNameConfirmed", value)} />

          <div style={{ display: "grid", gridTemplateColumns: "150px 150px 150px", gap: 14, marginTop: 12 }}>
            <Field label="Previous first name" value={form.previousFirstName} onChange={(value) => updateField("previousFirstName", value)} />
            <Field label="Previous middle name" value={form.previousMiddleName} onChange={(value) => updateField("previousMiddleName", value)} />
            <Field label="Previous family name" value={form.previousFamilyName} onChange={(value) => updateField("previousFamilyName", value)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "110px 120px 120px", gap: 14, marginTop: 12 }}>
            <Field label="Date of birth" value={form.dateOfBirth} onChange={(value) => updateField("dateOfBirth", value)} />
            <SelectField label="Gender" value={form.gender} onChange={(value) => updateField("gender", value)} />
            <SelectField label="Marital status" value={form.maritalStatus} onChange={(value) => updateField("maritalStatus", value)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "130px", gap: 14, marginTop: 12 }}>
            <SelectField label="Spouse" value={form.spouse} onChange={(value) => updateField("spouse", value)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "110px", gap: 8, marginTop: 12 }}>
            <Field label="Dependant 1 age" value={form.dependantAge} onChange={(value) => updateField("dependantAge", value)} />
            <button
              type="button"
              onClick={() => openAddModal("Add Dependant")}
              style={{
                ...addButtonStyle,
                width: 104,
              }}
            >
              + Dependant
            </button>
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "130px 170px 300px", gap: 16, marginTop: 14 }}>
            <Toggle label="Is permanent Australian resident?" active={form.permanentResident} onChange={(value) => updateField("permanentResident", value)} />
            <SelectField label="Residency status" value={form.residencyStatus} onChange={(value) => updateField("residencyStatus", value)} />
            <Field label="Country of residence" value={form.countryOfResidence} onChange={(value) => updateField("countryOfResidence", value)} />
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "150px 150px 150px", gap: 16, marginTop: 14 }}>
            <Toggle label="First home buyer" active={form.firstHomeBuyer} onChange={(value) => updateField("firstHomeBuyer", value)} />
              </div>
              <div style={{ display: "grid", gridTemplateColumns: "150px 150px 150px", gap: 16, marginTop: 14 }}>
            <Toggle label="Is employee of lender?" active={form.employeeOfLender} onChange={(value) => updateField("employeeOfLender", value)} />
            <Toggle label="Is customer of lender?" active={form.customerOfLender} onChange={(value) => updateField("customerOfLender", value)} />
          </div>
        </section>
      </div>
    </div>
  );
}

function VerifiedBadge() {
  return (
    <span
      style={{
        display: "inline-flex",
        alignItems: "center",
        height: 16,
        borderRadius: 3,
        background: "#0f9f6e",
        color: "#fff",
        fontSize: 9,
        fontWeight: 800,
        padding: "0 6px",
        marginLeft: 7,
      }}
    >
      VERIFIED
    </span>
  );
}

function AddressBlock({ label, value, onChange, showButton = false, openAddModal }) {
  return (
    <div style={{ marginTop: 18 }}>
      <div style={{ color: "#6b7280", fontSize: 11, marginBottom: 6 }}>
        {label}
        <VerifiedBadge />
      </div>
      <div style={{ position: "relative" }}>
        <Field label="" value={value} onChange={onChange} />
        <span style={{ position: "absolute", right: 8, bottom: 1 }}>
          <button
            type="button"
            aria-label={`Edit ${label}`}
            title={`Edit ${label}`}
            style={{
              width: 26,
              height: 26,
              display: "inline-flex",
              alignItems: "center",
              justifyContent: "center",
              border: 0,
              background: "transparent",
              color: "#374151",
              cursor: "pointer",
              padding: 0,
            }}
          >
            <PencilIcon />
          </button>
        </span>
      </div>
      {showButton && (
        <button
          type="button"
          onClick={() => openAddModal("Add Previous Address")}
          style={{
            marginTop: 12,
            ...addButtonStyle,
            cursor: "pointer",
          }}
        >
          + Previous address
        </button>
      )}
    </div>
  );
}

function ContactDetailsForm({ form, setForm, openAddModal }) {
  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  return (
    <div style={pageStyle}>
      <section id="contact-details" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
        <h2 style={sectionTitleStyle}>Contact details</h2>
        <div style={{ display: "grid", gridTemplateColumns: "150px 190px 190px 210px", gap: 14, alignItems: "end" }}>
          <Field label="Mobile phone" value={form.mobilePhone} onChange={(value) => updateField("mobilePhone", value)} />
          <Field label="Home phone number" value={form.homePhone} onChange={(value) => updateField("homePhone", value)} />
          <Field label="Business phone number" value={form.businessPhone} onChange={(value) => updateField("businessPhone", value)} />
          <Field label="Email" value={form.contactEmail} onChange={(value) => updateField("contactEmail", value)} />
          <SelectField
            label="Preferred contact method"
            value={form.preferredContactMethod}
            onChange={(value) => updateField("preferredContactMethod", value)}
            style={{ width: 135 }}
          />
        </div>
      </section>

      <section id="addresses" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
        <h2 style={sectionTitleStyle}>Addresses</h2>
        <AddressBlock
          label="Current residential address"
          value={form.currentResidentialAddress}
          onChange={(value) => updateField("currentResidentialAddress", value)}
          openAddModal={openAddModal}
        />
        <div style={{ display: "grid", gridTemplateColumns: "170px 110px", gap: 14, marginTop: 10 }}>
          <SelectField
            label="Current housing situation"
            value={form.currentHousingSituation}
            onChange={(value) => updateField("currentHousingSituation", value)}
          />
          <Field label="Address since" value={form.addressSince} onChange={(value) => updateField("addressSince", value)} />
        </div>
        <button
          type="button"
          onClick={() => openAddModal("Add Previous Address")}
          style={{
            marginTop: 12,
            ...addButtonStyle,
          }}
        >
          + Previous address
        </button>
        <AddressBlock
          label="Current mailing address"
          value={form.currentMailingAddress}
          onChange={(value) => updateField("currentMailingAddress", value)}
          openAddModal={openAddModal}
        />
        <AddressBlock
          label="Post settlement residential address"
          value={form.postSettlementResidentialAddress}
          onChange={(value) => updateField("postSettlementResidentialAddress", value)}
          openAddModal={openAddModal}
        />
      </section>
    </div>
  );
}

function EmploymentDetailsForm({ form, setForm, openAddModal }) {
  function updateField(field, value) {
    setForm((current) => ({ ...current, [field]: value }));
  }

  const incomeAmount = form.incomeAmount;
  const incomeFrequency = form.incomeFrequency || "Yearly";

  return (
    <div style={pageStyle}>
      <section style={{ width: "100%" }}>
        <h1 style={{ margin: "0 0 16px", fontSize: 21, color: colors.text, fontWeight: 650 }}>Employment details</h1>
        <div id="employment-details" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", marginBottom: 12 }}>
            <div>
              <strong style={{ color: "#4b5563", fontSize: 13 }}>NSW BUSINESS CHAMBER LIMITED</strong>
              <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 4 }}>
                $76,000 yearly <span style={{ margin: "0 12px" }}>|</span> Training and development professional Full Time{" "}
                <span style={{ margin: "0 12px" }}>|</span> 07 / 2025 to present
              </div>
            </div>
            <ActionIcons editLabel="Edit employment" deleteLabel="Delete employment" />
          </div>
          <div style={{ fontWeight: 700, color: colors.text, fontSize: 13, marginBottom: 8 }}>Income</div>
          <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 150px 150px 86px",
                columnGap: 12,
                color: colors.muted,
                fontSize: 11,
                padding: "8px 15px",
                background: "#f8fafc",
              }}
            >
              <span>Type</span>
              <span style={{ paddingLeft: 4 }}>Amount</span>
              <span style={{ paddingLeft: 4 }}>Frequency</span>
              <span>Actions</span>
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 150px 150px 86px",
                columnGap: 12,
                alignItems: "center",
                padding: "8px 12px",
                borderTop: `1px solid ${colors.border}`,
              }}
            >
              <span style={{ color: colors.blue, fontSize: 12 }}>Gross Salary</span>
              <Field label="" value={incomeAmount} onChange={(value) => updateField("incomeAmount", value)} />
              <SelectField label="" value={incomeFrequency} onChange={(value) => updateField("incomeFrequency", value)} options={selectOptions.Frequency} />
              <ActionIcons editLabel="Edit income" deleteLabel="Delete income" />
            </div>
            <div
              style={{
                display: "grid",
                gridTemplateColumns: "1fr 150px 150px 86px",
                columnGap: 12,
                padding: "8px 12px",
                borderTop: `1px solid ${colors.border}`,
                fontWeight: 700,
                fontSize: 12,
              }}
            >
              <span>Total</span>
              <span style={{ paddingLeft: 4 }}>{incomeAmount}</span>
              <span style={{ paddingLeft: 4 }}>{incomeFrequency}</span>
              <span />
            </div>
          </div>
          <button
            type="button"
            onClick={() => openAddModal("Add Income")}
            style={{
              ...addButtonStyle,
              marginTop: 10,
            }}
          >
            + Income
          </button>
        </div>

        {[
          ["MAS NATIONAL LIMITED", "Vocational education teacher / polytechnic teacher Full Time", "(Previous) 07 / 2023 to 06 / 2025"],
          ["Histopath", "Health and welfare services managers nec Full Time", "(Previous) 01 / 2021 to 07 / 2023"],
        ].map(([employer, role, dates]) => (
          <div
            key={employer}
            style={{
              background: "#fff",
              border: `1px solid ${colors.border}`,
              borderRadius: 6,
              padding: "14px 16px",
              marginBottom: 10,
              boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
              display: "flex",
              justifyContent: "space-between",
              alignItems: "center",
            }}
          >
            <div>
              <strong style={{ color: colors.text, fontSize: 13 }}>{employer}</strong>
              <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 4 }}>
                {role} <span style={{ margin: "0 12px" }}>|</span> {dates}
              </div>
            </div>
            <ActionIcons editLabel={`Edit ${employer}`} deleteLabel={`Delete ${employer}`} />
          </div>
        ))}

        <button
          type="button"
          onClick={() => openAddModal("Add Employment")}
          style={{
            ...addButtonStyle,
            marginBottom: 18,
          }}
        >
          + Employment
        </button>

        <section id="financial-passport" style={{ ...sectionCardStyle, padding: 0, overflow: "hidden", scrollMarginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: `1px solid ${colors.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 26, height: 26, borderRadius: 2, background: "#1d4ed8", color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700 }}>
                i
              </span>
              <div>
                <h3 style={{ margin: 0, color: "#374151", fontSize: 14 }}>Financial Passport</h3>
                <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>Get data and insights from a verified Trusted Data source.</div>
              </div>
            </div>
            <span style={{ color: "#111827", fontSize: 18, lineHeight: 1 }}></span>
          </div>
          <div style={{ background: "#e8f5e9", color: "#166534", fontSize: 12, padding: "9px 12px", borderBottom: "1px solid #d6ead8" }}>
            <strong>NextGenID:</strong> Request is now complete. A report will be sent to the lender.
          </div>
          <div style={{ padding: "12px 14px" }}>
            <div style={{ width: 260, border: `1px solid ${colors.border}`, borderRadius: 6, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#e0f2fe", color: "#0369a1", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                N
              </span>
              <div>
                <strong style={{ color: "#374151", fontSize: 12 }}>NextGenID</strong>
                <div style={{ marginTop: 8 }}>
                  <span style={{ background: "#16a34a", color: "#fff", borderRadius: 8, padding: "2px 8px", fontSize: 9, fontWeight: 700 }}>COMPLETED</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="identification-documents" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
          <h2 style={sectionTitleStyle}>Identification documents</h2>
          <div style={{ display: "grid", gridTemplateColumns: "170px 140px 190px 280px", gap: 14, maxWidth: 760 }}>
            <SelectField label="Had face to face identity check?" value="Yes" options={["Yes", "No"]} onChange={() => {}} />
            <SelectField label="Is existing customer?" value="No" options={["No", "Yes"]} onChange={() => {}} />
            <SelectField label="Verification option" value="NextGenID" options={["NextGenID", "Manual"]} onChange={() => {}} />
            <Field label="Date identification document(s) verified" value="21 May 2026" onChange={() => {}} />
          </div>
        </section>
      </section>
    </div>
  );
}

function DeclarationToggle({ label, active = "Yes" }) {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "260px auto", alignItems: "center", marginBottom: 7 }}>
      <span style={{ color: "#374151", fontSize: 12 }}>{label}</span>
      <div style={{ display: "inline-flex" }}>
        {["Yes", "No"].map((option) => (
          <button
            key={option}
            type="button"
            style={{
              minWidth: 40,
              height: 26,
              border: "1px solid #cfd6df",
              borderLeftWidth: option === "No" ? 0 : 1,
              background: active === option ? "#4b5563" : "#fff",
              color: active === option ? "#fff" : "#374151",
              fontSize: 12,
              fontWeight: 600,
              cursor: "pointer",
            }}
          >
            {option}
          </button>
        ))}
      </div>
    </div>
  );
}

function FinancialPassportForm({ openAddModal }) {
  return (
    <div style={pageStyle}>
      <section style={{ width: "100%" }}>
        <section id="financial-passport" style={{ ...sectionCardStyle, padding: 0, overflow: "hidden", scrollMarginTop: 18 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: `1px solid ${colors.border}` }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 26, height: 26, borderRadius: 4, background: colors.blue, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700 }}>
                i
              </span>
              <div>
                <h2 style={{ margin: 0, color: colors.text, fontSize: 14 }}>Financial Passport</h2>
                <div style={{ color: "#6b7280", fontSize: 11, marginTop: 2 }}>Get data and insights from a verified Trusted Data source.</div>
              </div>
            </div>
            <span style={{ color: "#111827", fontSize: 18, lineHeight: 1 }}></span>
          </div>
          <div style={{ background: "#e8f5e9", color: "#166534", fontSize: 12, padding: "9px 12px", borderBottom: "1px solid #d6ead8" }}>
            <strong>NextGenID:</strong> Request is now complete. A report will be sent to the lender.
          </div>
          <div style={{ padding: "12px 14px" }}>
            <div style={{ width: 300, border: `1px solid ${colors.border}`, borderRadius: 6, padding: "12px 14px", display: "flex", alignItems: "center", gap: 12 }}>
              <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#e0f2fe", color: "#0369a1", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 700 }}>
                N
              </span>
              <div>
                <strong style={{ color: "#374151", fontSize: 12 }}>NextGenID</strong>
                <div style={{ marginTop: 8 }}>
                  <span style={{ background: "#16a34a", color: "#fff", borderRadius: 8, padding: "2px 8px", fontSize: 9, fontWeight: 700 }}>COMPLETED</span>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="identification-documents" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
          <h2 style={sectionTitleStyle}>Identification documents</h2>
          <div style={{ display: "grid", gridTemplateColumns: "170px 140px 190px 280px", gap: 14, marginBottom: 12 }}>
            <SelectField label="Had face to face identity check?" value="Yes" options={["Yes", "No"]} onChange={() => {}} />
            <SelectField label="Is existing customer?" value="No" options={["No", "Yes"]} onChange={() => {}} />
            <SelectField label="Verification option" value="NextGenID" options={["NextGenID", "Manual"]} onChange={() => {}} />
            <Field label="Date identification document(s) verified" value="21 May 2026" onChange={() => {}} />
          </div>
          <p style={{ color: "#374151", fontSize: 12, lineHeight: 1.45, margin: "0 0 8px" }}>
            Electronic ID verification: Provide two types of supported identification, one of which must be an Australian driver's licence or a passport.
            Supported ID types are passport, driver's licence, Medicare card, birth certificate, marriage certificate, citizenship certificate.
          </p>
          <p style={{ color: "#374151", fontSize: 12, lineHeight: 1.45, margin: "0 0 8px" }}>
            Paper based ID verification: Provide one Primary Photographic identification document OR one Primary Non-Photographic identification document and one Secondary identification document.
          </p>
          <p style={{ color: "#374151", fontSize: 12, lineHeight: 1.45, margin: "0 0 12px" }}>
            Certified Identification Form: Provide a copy of the CID form and identification documents.
          </p>

          <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
            <div style={{ display: "grid", gridTemplateColumns: "1fr 190px 190px 90px", color: colors.muted, fontSize: 11, padding: "8px 14px", background: "#f8fafc" }}>
              <span>Document type</span>
              <span>Document number</span>
              <span>Financial passport</span>
              <span>Actions</span>
            </div>
            {[
              ["Primary Photographic - Driver's Licence - Australian", "14422491"],
              ["Secondary - Medicare Card", "2893926211"],
            ].map(([type, number], index) => (
              <div
                key={type}
                style={{
                  display: "grid",
                  gridTemplateColumns: "1fr 190px 190px 90px",
                  alignItems: "center",
                  borderTop: `1px solid ${colors.border}`,
                  padding: "8px 14px",
                  fontSize: 12,
                }}
              >
                <span style={{ color: colors.blue }}>{type}</span>
                <span style={{ color: colors.text }}>{number}</span>
                <span>
                  <span style={{ background: "#0f9f6e", color: "#fff", borderRadius: 8, padding: "2px 8px", fontSize: 9, fontWeight: 800 }}>
                    VERIFIED
                  </span>
                </span>
                <span style={{ position: "relative", display: "inline-flex", alignItems: "center", gap: 4 }}>
                  <button
                    type="button"
                    aria-label={`Edit ${type}`}
                    title={`Edit ${type}`}
                    style={{ border: 0, background: "transparent", color: colors.text, cursor: "pointer", padding: 0, width: 24, height: 24 }}
                  >
                    <PencilIcon />
                  </button>
                  {index === 1 && (
                    <span style={{ background: "#dc2626", color: "#fff", borderRadius: "50%", width: 15, height: 15, display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: 10, fontWeight: 700 }}>
                      !
                    </span>
                  )}
                </span>
              </div>
            ))}
          </div>
          <button
            type="button"
            onClick={() => openAddModal("Add Identification Document")}
            style={{
              marginTop: 10,
              ...addButtonStyle,
            }}
          >
            + Identification document
          </button>
        </section>

        <section id="declarations" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
          <h2 style={sectionTitleStyle}>Declarations</h2>
          <DeclarationToggle label="Is credit authority signed?" active="Yes" />
          <DeclarationToggle label="Allow third party disclosure?" active="Yes" />
          <DeclarationToggle label="Has the applicant ever been declared bankrupt or had any judgements or defaults issued against them by a court or tribunal?" active="No" />
        </section>
      </section>
    </div>
  );
}

function ComingSoon({ title }) {
  return (
    <div style={pageStyle}>
      <div
        style={{
          minHeight: "55vh",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          textAlign: "center",
          color: colors.muted,
        }}
      >
        <div>
          <h2 style={{ margin: "0 0 8px", color: colors.text, fontSize: 20, fontWeight: 650 }}>{title}</h2>
          <div style={{ fontSize: 13 }}>Coming soon</div>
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
        options={["Show more", "Applicant summary", "Audit history", "Validation details"]}
        buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, margin: "0 0 18px", padding: 0, justifyContent: "flex-start", gap: 6 }}
        menuStyle={{ minWidth: 160 }}
      />
      <div style={{ ...sectionCardStyle, padding: "16px 14px", marginBottom: 14 }}>
        <h2 style={{ margin: "0 0 18px", fontSize: 19, fontWeight: 650, color: colors.text }}>To do</h2>
        <div style={{ borderTop: "3px solid #16a34a", padding: "8px 0 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <strong style={{ fontSize: 14, color: colors.text }}>Policy check</strong>
            <Dropdown
              value="View details"
              options={["View details", "Policy history", "Re-run policy check"]}
              align="right"
              buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 11, padding: 0, gap: 5 }}
              menuStyle={{ minWidth: 150 }}
            />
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

      <div style={{ ...sectionCardStyle, padding: "16px 14px" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: colors.muted }}>Validation check</h3>
        <div style={{ display: "flex", justifyContent: "space-between", fontSize: 13, color: colors.text, marginBottom: 12 }}>
          <span>Applicants</span>
          <Dropdown
            value=""
            options={["Collapse", "Show errors", "Show all"]}
            align="right"
            buttonStyle={{ border: 0, background: "transparent", color: colors.text, padding: 0, width: 24 }}
            menuStyle={{ minWidth: 120 }}
          />
        </div>
        <div style={{ display: "flex", gap: 20, borderBottom: `1px solid ${colors.border}`, marginBottom: 12 }}>
          <span style={{ borderBottom: "2px solid #334155", paddingBottom: 7, fontSize: 12 }}>
            Errors <b style={{ color: "#dc2626" }}>2</b>
          </span>
          <span style={{ color: colors.muted, fontSize: 12 }}>Warnings</span>
          <span style={{ color: colors.muted, fontSize: 12 }}>All</span>
        </div>
        <div style={{ background: "#fde8e8", color: "#991b1b", padding: "8px 10px", fontSize: 12, marginBottom: 10 }}>
          Resolve the errors below to submit the application.
        </div>
        <p style={{ color: colors.text, fontSize: 12, lineHeight: 1.4 }}>
          Expiry date is invalid for Identification Document 2 of Annette Judd.
        </p>
        <p style={{ color: colors.text, fontSize: 12, lineHeight: 1.4 }}>
          Expiry date cannot be before today's date for Identification Document 2 of Annette Judd.
        </p>
      </div>
    </aside>
  );
}

export default function ApplicantsPage({ form, setForm }) {
  const [addModalTitle, setAddModalTitle] = useState("");
  const [activeSection, setActiveSection] = useState(applicantMenu[0]);

  return (
    <>
      <ApplicantsSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <div
            onScroll={(event) => setActiveSection(getActiveSection(applicantMenu, event.currentTarget))}
            style={{ flex: 1, minWidth: 0, overflowY: "auto", background: colors.page }}
          >
            <ApplicantsForm form={form} setForm={setForm} openAddModal={setAddModalTitle} />
            <ContactDetailsForm form={form} setForm={setForm} openAddModal={setAddModalTitle} />
            <EmploymentDetailsForm form={form} setForm={setForm} openAddModal={setAddModalTitle} />
            <div id="declarations" style={{ scrollMarginTop: 18 }}>
              <ComingSoon title="Declarations" />
            </div>
          </div>
          <SharedTodoPanel />
        </div>
      </main>
      <AddModal title={addModalTitle} onClose={() => setAddModalTitle("")} />
    </>
  );
}
