import { useState } from "react";
import ActivityPage from "./ActivityPage";
import ApplicantsPage from "./ApplicantsPage";
import ApplicationPage from "./ApplicationPage";
import CompliancePage from "./CompliancePage";
import DocumentsPage from "./DocumentsPage";
import Dropdown from "./Dropdown";
import FinancialsPage from "./FinancialsPage";
import LoansPage from "./LoansPage";
import NextUpdatePage from "./NextUpdatePage";
import SecuritiesPage from "./SecuritiesPage";
import SummaryPage from "./SummaryPage";

const icons = {
  Application: (
    <path d="M6 3.5h8.2L18 7.3V20H6V3.5Zm8 0V8h4M8.5 11h7M8.5 14h7M8.5 17h4" />
  ),
  Applicants: (
    <path d="M8.5 10.5a3 3 0 1 0 0-6 3 3 0 0 0 0 6ZM3.5 19a5 5 0 0 1 10 0M16 11a2.5 2.5 0 1 0 0-5M15 14.5a4.4 4.4 0 0 1 5 4.5" />
  ),
  Loans: <path d="M3.5 10.5 12 4l8.5 6.5M6 9v10h12V9M10 19v-5h4v5" />,
  Securities: <path d="M12 3.5 19 6v5.5c0 4.3-2.8 7.1-7 8.8-4.2-1.7-7-4.5-7-8.8V6l7-2.5Z" />,
  Financials: <path d="M12 3v18M16 7.5c-.8-1.1-2.1-1.7-3.9-1.7-2 0-3.6.9-3.6 2.6 0 3.7 7.6 1.8 7.6 5.8 0 1.8-1.6 3-4 3-1.9 0-3.5-.7-4.4-2" />,
  Summary: <path d="M5 6h14M5 12h14M5 18h14M3 6h.1M3 12h.1M3 18h.1" />,
  Compliance: <path d="m4.5 12.5 4.6 4.6L19.5 6.8" />,
  Documents: <path d="M7 3.5h7l4 4V20H7V3.5Zm7 0V8h4M9.5 12h5M9.5 15h5" />,
  Activity: <path d="M6.5 3.5h11M8 3.5v4.8L12 12l4 3.7v4.8M6.5 20.5h11" />,
};

const navItems = [
  { label: "Application", icon: icons.Application, badge: "ok", badgeColor: "#38a169" },
  { label: "Applicants", icon: icons.Applicants, badge: "!", badgeColor: "#e53e3e" },
  { label: "Loans", icon: icons.Loans, badge: "ok", badgeColor: "#38a169" },
  { label: "Securities", icon: icons.Securities, badge: "ok", badgeColor: "#38a169" },
  { label: "Financials", icon: icons.Financials, badge: "ok", badgeColor: "#38a169" },
  { label: "Summary", icon: icons.Summary, badge: null },
  { label: "Compliance", icon: icons.Compliance, badge: "ok", badgeColor: "#38a169" },
  { label: "Documents", icon: icons.Documents, badge: null },
  { label: "Activity", icon: icons.Activity, badge: null },
];

const topMenus = {
  View: ["Application", "Applicants", "Loans", "Securities", "Financials", "Summary"],
  New: ["New application", "New applicant", "New loan", "Upload document"],
  Learn: ["Help centre", "Product guide", "Policy guide", "Contact support"],
  Report: ["Validation report", "Policy report", "Application summary"],
};

export default function App() {
  const [activeNav, setActiveNav] = useState("Application");
  const [searchText, setSearchText] = useState("");
  const [applicationForm, setApplicationForm] = useState({
    submissionType: "New Loan Application",
    brokerNumber: "",
    brokerGroup: "Specialist Finance Group",
    companyName: "",
    companyAbn: "",
    title: "Mr",
    firstName: "",
    lastName: "",
    mobileNumber: "",
    phoneNumber: "",
    email: "",
    address: "",
    represented: "Yes",
    documentsDeliveryMethod: "E-Sign",
    receiveLoanOfferDocumentation: "All applicants",
    comments: "",
  });
  const [applicantsForm, setApplicantsForm] = useState({
    applicantType: "Person",
    applicantRole: "Primary applicant",
    title: "Ms",
    firstName: "",
    middleName: "",
    familyName: "",
    legalNameConfirmed: "Yes",
    previousFirstName: "",
    previousMiddleName: "",
    previousFamilyName: "",
    dateOfBirth: "",
    gender: "Female",
    maritalStatus: "De Facto",
    spouse: "Paul Mitchell",
    dependantAge: "",
    permanentResident: "Yes",
    residencyStatus: "Australian Citizen",
    countryOfResidence: "",
    firstHomeBuyer: "No",
    employeeOfLender: "No",
    customerOfLender: "No",
    mobilePhone: "",
    homePhone: "",
    businessPhone: "",
    contactEmail: "",
    preferredContactMethod: "Mobile Phone",
    currentResidentialAddress: "",
    currentHousingSituation: "Own Home - Mortgage",
    addressSince: "",
    currentMailingAddress: "",
    postSettlementResidentialAddress: "",
    incomeAmount: "$76,000.00",
    incomeFrequency: "Yearly",
  });

  return (
    <div style={{ fontFamily: "'Segoe UI', sans-serif", fontSize: 13, background: "#f3f4f6", height: "100vh", display: "flex", flexDirection: "column", overflow: "hidden" }}>
      <header
        style={{
          background: "#fff",
          borderBottom: "1px solid #d8dde4",
          height: 44,
          display: "flex",
          alignItems: "center",
          padding: "0 10px",
          gap: 28,
          position: "sticky",
          top: 0,
          zIndex: 100,
        }}
      >
        <span style={{ fontWeight: 800, fontSize: 13, color: "#23a5e4", letterSpacing: "-0.3px", minWidth: 120 }}>
          MY LOCAL BROKER
        </span>
        {Object.entries(topMenus).map(([label, options]) => (
          <Dropdown
            key={label}
            value={label}
            options={options}
            onChange={(option) => {
              if (navItems.some((item) => item.label === option)) {
                setActiveNav(option);
              }
            }}
            buttonStyle={{
              border: 0,
              background: "transparent",
              color: "#475467",
              padding: "0 4px",
              gap: 7,
              height: 28,
            }}
            menuStyle={{ minWidth: 150 }}
          />
        ))}
        <div style={{ marginLeft: "auto", display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ position: "relative" }}>
            <span style={{ position: "absolute", left: 10, top: "50%", transform: "translateY(-50%)", color: "#98a2b3", display: "flex", alignItems: "center" }}>
              <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
              </svg>
            </span>
            <input
              placeholder="Search ID and surname"
              value={searchText}
              onChange={(event) => setSearchText(event.target.value)}
              style={{
                border: "1px solid #d8dde4",
                borderRadius: 2,
                padding: "7px 12px 7px 34px",
                fontSize: 12,
                width: 230,
                outline: "none",
                background: "#fff",
              }}
            />
          </div>
          <div
            style={{
              width: 28,
              height: 28,
              borderRadius: "50%",
              background: "#d8dde4",
              color: "#fff",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              fontWeight: 700,
              fontSize: 12,
            }}
          >
            B
          </div>
        </div>
      </header>

      <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
        <nav
          style={{
            width: 68,
            height: "calc(100vh - 44px)",
            position: "sticky",
            top: 44,
            background: "#1f3a56",
            display: "flex",
            flexDirection: "column",
            alignItems: "stretch",
            paddingTop: 8,
            gap: 4,
            minHeight: "calc(100vh - 44px)",
            flexShrink: 0,
            overflowY: "auto",
            zIndex: 45,
          }}
        >
          {navItems.map((item) => (
            <button
              key={item.label}
              type="button"
              onClick={() => setActiveNav(item.label)}
              style={{
                width: "100%",
                padding: "10px 0",
                border: "none",
                borderLeft: activeNav === item.label ? "3px solid #38bdf8" : "3px solid transparent",
                cursor: "pointer",
                background: activeNav === item.label ? "rgba(255,255,255,0.1)" : "transparent",
                borderRadius: "0 4px 4px 0",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                position: "relative",
                transition: "all 0.15s ease",
              }}
            >
              <span
                style={{
                  width: 20,
                  height: 20,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  color: "#fff",
                  position: "relative",
                }}
              >
                <svg
                  viewBox="0 0 24 24"
                  width="18"
                  height="18"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  {item.icon}
                </svg>
                {item.badge && (
                  <span
                    style={{
                      position: "absolute",
                      top: -8,
                      right: -8,
                      background: item.badgeColor,
                      color: "#fff",
                      borderRadius: "50%",
                      width: 13,
                      height: 13,
                      fontSize: item.badge === "ok" ? 7 : 9,
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                      fontWeight: 700,
                    }}
                  >
                    {item.badge === "ok" ? "" : item.badge}
                  </span>
                )}
              </span>
              <span style={{ fontSize: 8.5, color: "#bfdbfe", lineHeight: 1.2, textAlign: "center" }}>{item.label}</span>
            </button>
          ))}
        </nav>

        {activeNav === "Application" ? (
          <ApplicationPage form={applicationForm} setForm={setApplicationForm} />
        ) : activeNav === "Applicants" ? (
          <ApplicantsPage form={applicantsForm} setForm={setApplicantsForm} />
        ) : activeNav === "Loans" ? (
          <LoansPage />
        ) : activeNav === "Securities" ? (
          <SecuritiesPage />
        ) : activeNav === "Financials" ? (
          <FinancialsPage />
        ) : activeNav === "Summary" ? (
          <SummaryPage />
        ) : activeNav === "Compliance" ? (
          <CompliancePage />
        ) : activeNav === "Documents" ? (
          <DocumentsPage />
        ) : activeNav === "Activity" ? (
          <ActivityPage />
        ) : (
          <NextUpdatePage title={activeNav} />
        )}
      </div>
    </div>
  );
}
