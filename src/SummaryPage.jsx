import { useState } from "react";
import Dropdown from "./Dropdown";
import Sidebar, { SidebarButton } from "./Sidebar";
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
  blueSoft: "#eff6ff",
  green: "#16a34a",
  greenSoft: "#ebfbee",
  red: "#dc2626",
};

const summaryItems = ["Application", "Applicants", "Loans", "Securities", "Financials"];

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
];

const overviewCards = [
  {
    title: "Applicants",
    rows: [
      ["Total loan parties", "2"],
      ["Total dependants", "1"],
    ],
  },
  {
    title: "Loans",
    rows: [
      ["Total Base Amount", "$894,000.00"],
      ["Total Capitalised Fees", "$0.00"],
      ["Total Amount (Including Capitalised Fees)", "$894,000.00"],
    ],
  },
  {
    title: "Securities",
    rows: [
      ["Total Value", "$1,187,146.00"],
      ["Total Current Balance", "$874,854.25"],
      ["Total Current Limit", "$887,339.52"],
      ["Total Ongoing Limit", "$0.00"],
    ],
  },
  {
    title: "Financials",
    rows: [
      ["Total Assets", "+ $645,527.00"],
      ["Total Liabilities", "- $31,097.95"],
      ["Total Incomes", "+ $23,826.67 /month"],
      ["Total Expenses", "- $6,837.01 /month"],
    ],
  },
];

const applicants = [
  {
    name: "Annette Judd",
    role: "Primary applicant",
    rows: [
      ["Type", "Person"],
      ["Marital Status", "De Facto"],
      ["Dependants", "1 (6 years)"],
      ["Residential Address", "30 FAIRVIEW STREET DUBBO NSW 2830"],
      ["Post-Settlement Address", "11 BLUNDEMAR STREET WONGARBON NSW 2831"],
      ["Contact Info.", "0448235687 (Mobile Phone)"],
    ],
  },
  {
    name: "Paul Mitchell",
    role: "Co-applicant",
    rows: [
      ["Type", "Person"],
      ["Marital Status", "De Facto"],
      ["Dependants", "-"],
      ["Residential Address", "30 FAIRVIEW STREET DUBBO NSW 2830"],
      ["Post-Settlement Address", "11 BLUNDEMAR STREET WONGARBON NSW 2831"],
      ["Contact Info.", "paul.mc01@outlook.com (Email)"],
    ],
  },
];

const loans = [
  {
    name: "Bendigo Flex Fixed - 2 Years",
    amount: "$527,000.00",
    rows: [
      ["Primary Purpose", "Owner Occupied"],
      ["Base Amount", "$527,000.00"],
      ["Total Loan Term", "30 years"],
      ["Repayment Type", "Principal & Interest"],
      ["Capitalised Fees", "$0.00"],
      ["Amount (Including capitalised fees)", "$527,000.00"],
    ],
  },
  {
    name: "Bendigo Flex Fixed - 2 Years",
    amount: "$367,000.00",
    rows: [
      ["Primary Purpose", "Investment Residential"],
      ["Base Amount", "$367,000.00"],
      ["Total Loan Term", "30 years"],
      ["Repayment Type", "Principal & Interest"],
      ["Capitalised Fees", "$0.00"],
      ["Amount (Including capitalised fees)", "$367,000.00"],
    ],
  },
];

const securities = [
  ["30 FAIRVIEW STREET DUBBO NSW 2830", "Owns - Existing Mortgage", "$569,099.00", "Certified Valuation", "Investment Residential", "CBA", "6.41%", "$180,967.57", "Full", "$183,007.12", "$0.00"],
  ["", "", "", "", "", "CBA", "6.22%", "$171,649.01", "Full", "$180,908.73", "$0.00"],
  ["11 BUNDEMAR STREET WONGARBON NSW 2831", "Owns - Existing Mortgage", "$618,047.00", "Certified Valuation", "Owner Occupied", "CBA", "6.91%", "$522,237.67", "Full", "$523,423.67", "$0.00"],
];

const assetRows = [
  ["Savings Account / Beyond Bank Australia", "$4,219.00"],
  ["Savings Account / Beyond Bank Australia", "$18,000.00"],
  ["Savings Account / CBA", "$1,343.00"],
  ["Savings Account / CBA", "$924.00"],
  ["Superannuation", "$350,000.00"],
  ["Superannuation", "$155,887.00"],
  ["Other", "$50,000.00"],
  ["Other", "$1,000.00"],
  ["Vehicle", "$35,000.00"],
  ["Vehicle", "$8,000.00"],
  ["Vehicle", "$6,000.00"],
  ["Superannuation", "$11,986.00"],
  ["Savings Account / CBA", "$3,168.00"],
];

const incomeRows = [
  ["Annette Judd", "NSW BUSINESS CHAMBER LIMITED | Full Time | Gross Salary", "$6,333.33"],
  ["Paul Mitchell", "Metals acquisition Corp - Casey Piggott | Full Time | Gross Salary", "$17,493.34"],
];

const liabilityRows = [
  ["Existing Mortgage / CBA", "468483423", "Annette Judd", "(100%)", "$183,007.12", "$180,967.57", "Full", "6.41%"],
  ["Existing Mortgage / CBA", "789066196", "Annette Judd", "(100%)", "$180,908.73", "$171,649.01", "Full", "6.22%"],
  ["Existing Mortgage / CBA", "569563916", "Paul Mitchell / Annette Judd", "(50%) / (50%)", "$523,423.67", "$522,237.67", "Full", "6.91%"],
  ["Personal Loan / Beyond Bank", "501002321", "Paul Mitchell", "(100%)", "$9,153.94", "$9,153.94", "No", "7.99%"],
  ["Credit Card / NAB", "-", "Paul Mitchell", "(100%)", "$10,000.00", "$8,679.05", "No", "-"],
  ["Credit Card / CBA", "-", "Annette Judd", "(100%)", "$3,000.00", "$2,602.67", "No", "-"],
  ["Personal Loan / Other", "315733", "Annette Judd", "(100%)", "$8,944.01", "$8,944.01", "No", "7.50%"],
];

const repaymentRows = [
  ["Personal Loan / Beyond Bank", "$893.75"],
  ["Credit Card / NAB", "$1.00"],
  ["Credit Card / CBA", "$56.00"],
  ["Personal Loan / Other", "$488.32"],
];

const expenseRows = [
  ["General Basic Insurances", "No", "$500.00"],
  ["Medical & health", "No", "$200.00"],
  ["Recreation and Entertainment", "Yes", "$1,800.00"],
  ["Transport", "No", "$600.00"],
  ["Telephone, Internet, Pay Tv & Media Streaming", "No", "$350.00"],
  ["Private Schooling and Tuition", "Yes", "$208.33"],
  ["Clothing and personal care", "No", "$550.00"],
  ["Groceries", "No", "$1,200.00"],
  ["Primary Residence Ongoing Running Costs", "No", "$600.00"],
  ["Health Insurance", "Yes", "$428.68"],
  ["Investment Property Running Costs", "Yes", "$400.00"],
];

function scrollToSection(label) {
  document.getElementById(label.toLowerCase())?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getActiveSection(container) {
  const containerTop = container.getBoundingClientRect().top;

  return summaryItems.reduce((current, item) => {
    const section = document.getElementById(item.toLowerCase());
    if (!section) return current;

    const distanceFromTop = section.getBoundingClientRect().top - containerTop;
    return distanceFromTop <= 96 ? item : current;
  }, summaryItems[0]);
}

function StatusIcon({ color = colors.green }) {
  return (
    <span
      style={{
        width: 18,
        height: 18,
        borderRadius: "50%",
        background: color,
        color: "#fff",
        display: "inline-flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: 11,
        fontWeight: 800,
        flexShrink: 0,
      }}
    >
      <svg viewBox="0 0 16 16" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d="M3.5 8.2 6.7 11 12.5 4.6" />
      </svg>
    </span>
  );
}

function ExternalIcon() {
  return (
    <svg viewBox="0 0 20 20" width="15" height="15" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="M7 7h6v6" />
      <path d="m13 7-7 7" />
    </svg>
  );
}

function ChevronDownIcon() {
  return (
    <svg viewBox="0 0 20 20" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
      <path d="m5 7.5 5 5 5-5" />
    </svg>
  );
}

function SummarySidebar({ activeItem, setActiveItem }) {
  return (
    <Sidebar title="Summary" showClose>
      <div style={{ padding: "14px 12px" }}>
        {summaryItems.map((item) => (
          <SidebarButton
            key={item}
            label={item}
            active={activeItem === item}
            onClick={() => {
              setActiveItem(item);
              scrollToSection(item);
            }}
          />
        ))}
      </div>
    </Sidebar>
  );
}

function ViewToggle() {
  return (
    <div style={{ display: "inline-flex", background: "#f1f5f9", padding: 2, borderRadius: 6 }}>
      {["Compact", "Expanded"].map((label, index) => {
        const active = index === 1; // Expanded active by default
        return (
        <button
          key={label}
          type="button"
          style={{
            minWidth: 70,
            height: 28,
            border: 0,
            background: active ? "#fff" : "transparent",
            color: active ? colors.text : colors.muted,
            fontSize: 12,
            fontWeight: active ? 650 : 500,
            cursor: "pointer",
            borderRadius: 4,
            boxShadow: active ? "0 1px 2px rgba(0,0,0,0.1)" : "none",
            transition: "all 0.2s ease",
          }}
        >{label}</button>
        );
      })}
    </div>
  );
}

function OverviewCard({ title, rows }) {
  return (
    <div
      style={{
        background: colors.panel,
        border: `1px solid ${colors.border}`,
        borderRadius: 8,
        minHeight: 180,
        display: "flex",
        flexDirection: "column",
        boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)",
      }}
    >
      <h3 style={{ margin: 0, padding: "12px 16px", fontSize: 13, color: colors.muted, borderBottom: `1px solid ${colors.border}`, fontWeight: 700, textTransform: "uppercase", letterSpacing: "0.025em" }}>
        {title}
      </h3>
      <div style={{ padding: "16px", display: "grid", gap: 12 }}>
        {rows.map(([label, value]) => (
          <div key={label}>
            <div style={{ color: colors.muted, fontSize: 11, marginBottom: 2 }}>{label}</div>
            <div style={{ color: colors.text, fontSize: 14, fontWeight: 600 }}>{value}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

function DetailSummary({ item, amountLabel }) {
  return (
    <section style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 8, marginBottom: 16, overflow: "hidden", boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: `1px solid ${colors.border}`, background: "#fcfcfd" }}>
        <div>
          <h3 style={{ margin: 0, color: colors.text, fontSize: 15, fontWeight: 700 }}>{item.name}</h3>
          <div style={{ color: "#9ca3af", fontSize: 12, marginTop: 3 }}>{amountLabel || item.role || item.amount}</div>
        </div>
        <div style={{ display: "inline-flex", gap: 18, color: colors.muted }}>
          <ExternalIcon />
          <ChevronDownIcon />
        </div>
      </div>
      <div>
        {item.rows.map(([label, value]) => (
          <div
            key={label}
            style={{
              display: "grid",
              gridTemplateColumns: "280px 1fr",
              borderBottom: `1px solid ${colors.border}`,
              minHeight: 34,
              alignItems: "center",
              fontSize: 12,
            }}
          >
            <span style={{ color: colors.muted, padding: "10px 20px", fontWeight: 500 }}>{label}</span>
            <span style={{ color: colors.text, padding: "10px 20px", borderLeft: `1px solid ${colors.border}`, fontWeight: 500 }}>{value}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function SectionCard({ title, amount, children, extraAction = false }) {
  return (
    <section style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 8, marginBottom: 20, overflow: "hidden", boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "14px 16px", borderBottom: `1px solid ${colors.border}`, background: "#fcfcfd" }}>
        <div>
          <h3 style={{ margin: 0, color: colors.text, fontSize: 15, fontWeight: 700 }}>{title}</h3>
          {amount && <div style={{ color: colors.blue, fontSize: 13, fontWeight: 600, marginTop: 2 }}>{amount}</div>}
        </div>
        <div style={{ display: "inline-flex", alignItems: "center", gap: 18, color: colors.muted }}>
          {extraAction && <span style={{ color: colors.blue, fontSize: 12 }}>Show/hide columns</span>}
          <ExternalIcon />
          <ChevronDownIcon />
        </div>
      </div>
      {children}
    </section>
  );
}

function SecuritiesTable() {
  const columns = [
    "",
    "Transaction",
    "Value",
    "Value Basis",
    "Primary Purpose",
    "Existing Mortgage",
    "Interest Rate",
    "Current Balance",
    "Clearing",
    "Current Limit",
    "Ongoing Limit",
  ];

  return (
    <SectionCard title="Securities" amount="$1,187,146.00" extraAction>
      <div style={{ overflowX: "auto" }}>
        <div style={{ minWidth: 1040 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "270px 150px 92px 104px 112px 82px 82px 118px 78px 112px 98px",
              background: "#f8fafc",
              borderBottom: `1px solid ${colors.border}`,
              color: colors.muted,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {columns.map((column) => (
              <span key={column || "address"} style={{ padding: "12px 12px" }}>
                {column}
              </span>
            ))}
          </div>
          {securities.map((row, rowIndex) => (
            <div
              key={`${row[0]}-${rowIndex}`}
              style={{
                display: "grid",
                gridTemplateColumns: "270px 150px 92px 104px 112px 82px 82px 118px 78px 112px 98px",
                borderBottom: `1px solid ${colors.border}`,
                alignItems: "start",
                color: colors.text,
                fontSize: 12,
                minHeight: 56,
              }}
            >
              {row.map((value, index) => (
                <span key={`${value}-${index}`} style={{ padding: "10px 12px", lineHeight: 1.35 }}>
                  {value}
                </span>
              ))}
            </div>
          ))}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "270px 150px 92px 104px 112px 82px 82px 118px 78px 112px 98px",
              borderBottom: `1px solid ${colors.border}`,
              background: "#fcfcfd",
              color: colors.blue,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <span style={{ padding: "14px 12px" }}>Total Securities</span>
            <span />
            <span style={{ padding: "14px 12px" }}>$1,187,146.00</span>
            <span />
            <span />
            <span />
            <span />
            <span style={{ padding: "14px 12px" }}>$874,854.25</span>
            <span />
            <span style={{ padding: "14px 12px" }}>$887,339.52</span>
            <span style={{ padding: "14px 12px" }}>$0.00</span>
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function SimpleRows({ rows, totalLabel, totalValue, columns = "300px 1fr" }) {
  return (
    <div>
      {rows.map(([label, value], index) => (
        <div
          key={`${label}-${index}`}
          style={{
            display: "grid",
            gridTemplateColumns: columns,
            borderBottom: `1px solid ${colors.border}`,
            minHeight: 34,
            alignItems: "center",
            fontSize: 12,
          }}
        >
          <span style={{ color: colors.muted, padding: "10px 20px" }}>{label}</span>
          <span style={{ color: colors.text, padding: "10px 20px", fontWeight: 600 }}>{value}</span>
        </div>
      ))}
      {totalLabel && (
        <div
          style={{
            display: "grid",
            gridTemplateColumns: columns,
            minHeight: 34,
            alignItems: "center",
            fontSize: 12,
            fontWeight: 700,
            background: "#fcfcfd",
          }}
        >
          <span style={{ color: colors.text, padding: "12px 20px" }}>{totalLabel}</span>
          <span style={{ color: colors.blue, padding: "12px 20px" }}>{totalValue}</span>
        </div>
      )}
    </div>
  );
}

function IncomeRows() {
  return (
    <div>
      {incomeRows.map(([name, detail, value]) => (
        <div key={name}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 1fr",
              borderBottom: `1px solid ${colors.border}`,
              minHeight: 54,
              alignItems: "center",
              fontSize: 12,
            }}
          >
            <span style={{ color: colors.text, padding: "10px 20px", fontWeight: 700 }}>
              {name}
              <span style={{ display: "block", color: colors.muted, fontSize: 11, marginTop: 2, fontWeight: 400 }}>{detail}</span>
            </span>
            <span />
          </div>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "300px 1fr",
              borderBottom: `1px solid ${colors.border}`,
              minHeight: 34,
              alignItems: "center",
              fontSize: 12,
            }}
          >
            <span style={{ color: colors.muted, padding: "8px 40px" }}>Gross Salary</span>
            <span style={{ color: colors.text, padding: "8px 20px", fontWeight: 600 }}>{value}</span>
          </div>
        </div>
      ))}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "300px 1fr",
          minHeight: 34,
          alignItems: "center",
          fontSize: 12,
          fontWeight: 750,
          background: "#fcfcfd",
        }}
      >
        <span style={{ color: colors.text, padding: "12px 20px" }}>Total Incomes (Per Month)</span>
        <span style={{ color: colors.blue, padding: "12px 20px" }}>$23,826.67</span>
      </div>
    </div>
  );
}

function LiabilitiesTable() {
  const columns = ["", "Account Number", "Ownership", "", "Limit", "Balance", "Clearing", "Interest Rate"];

  return (
    <SectionCard title="Liabilities" amount="$31,097.95" extraAction>
      <div style={{ overflowX: "auto" }}>
        <div style={{ minWidth: 930 }}>
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "250px 136px 150px 80px 112px 112px 82px 108px",
              background: "#f8fafc",
              borderBottom: `1px solid ${colors.border}`,
              color: colors.muted,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            {columns.map((column, index) => (
              <span key={`${column}-${index}`} style={{ padding: "10px 12px" }}>
                {column}
              </span>
            ))}
          </div>
          {liabilityRows.map((row, rowIndex) => (
            <div
              key={`${row[0]}-${rowIndex}`}
              style={{
                display: "grid",
                gridTemplateColumns: "250px 136px 150px 80px 112px 112px 82px 108px",
                borderBottom: `1px solid ${colors.border}`,
                alignItems: "center",
                color: colors.text,
                fontSize: 12,
                minHeight: 38,
              }}
            >
              {row.map((value, index) => (
                <span key={`${value}-${index}`} style={{ padding: "8px 12px", lineHeight: 1.35 }}>
                  {value}
                </span>
              ))}
            </div>
          ))}
          <div
            style={{
              display: "grid",
              gridTemplateColumns: "250px 136px 150px 80px 112px 112px 82px 108px",
              background: "#fcfcfd",
              color: colors.blue,
              fontSize: 12,
              fontWeight: 700,
            }}
          >
            <span style={{ padding: "14px 12px" }}>Total Liabilities</span>
            <span />
            <span />
            <span />
            <span style={{ padding: "14px 12px" }}>$918,437.47</span>
            <span style={{ padding: "14px 12px" }}>$904,233.92</span>
            <span />
            <span />
          </div>
        </div>
      </div>
    </SectionCard>
  );
}

function ExpensesTable() {
  return (
    <div>
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "300px 170px 1fr",
          background: "#f8fafc",
          borderBottom: `1px solid ${colors.border}`,
          color: colors.muted,
          fontSize: 12,
          fontWeight: 700,
        }}
      >
        <span />
        <span style={{ padding: "12px 16px" }}>Discretionary</span>
        <span style={{ padding: "12px 16px", textAlign: "right" }}>Monthly Living Expenses</span>
      </div>
      {expenseRows.map(([label, discretionary, value]) => (
        <div
          key={label}
          style={{
            display: "grid",
            gridTemplateColumns: "300px 170px 1fr",
            borderBottom: `1px solid ${colors.border}`,
            minHeight: 38,
            alignItems: "center",
            fontSize: 12,
          }}
        >
          <span style={{ color: colors.muted, padding: "10px 16px", overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{label}</span>
          <span style={{ color: colors.text, padding: "8px 12px" }}>{discretionary}</span>
          <span style={{ color: colors.text, padding: "8px 16px", fontWeight: 600, textAlign: "right" }}>{value}</span>
        </div>
      ))}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "300px 170px 1fr",
          minHeight: 38,
          alignItems: "center",
          fontSize: 12,
          fontWeight: 750,
          background: "#fcfcfd",
        }}
      >
        <span style={{ color: colors.text, padding: "12px 16px" }}>Total Declared Expenses (Per Month)</span>
        <span />
        <span style={{ color: colors.blue, padding: "12px 16px", textAlign: "right" }}>$6,837.01</span>
      </div>
    </div>
  );
}

function FinancialsSection() {
  return (
    <section id="financials" style={{ scrollMarginTop: 18, maxWidth: 1180 }}>
      <h2 style={{ color: colors.text, fontSize: 18, fontWeight: 700, margin: "32px 0 16px" }}>Financials</h2>
      <SectionCard title="Real Estate Assets" amount="$0.00" />
      <SectionCard title="Other Assets">
        <SimpleRows rows={assetRows} totalLabel="Total Other Assets" totalValue="$645,527.00" />
      </SectionCard>
      <SectionCard title="Deposits And Contributions" amount="$0.00" />
      <SectionCard title="Incomes (Per Month)">
        <IncomeRows />
      </SectionCard>
      <LiabilitiesTable />
      <SectionCard title="Declared Repayments (Per Month)">
        <SimpleRows rows={repaymentRows} totalLabel="Total Declared Repayments (Per Month)" totalValue="$1,439.07" />
      </SectionCard>
      <SectionCard title="Other Expenses (Per Month)" extraAction>
        <ExpensesTable />
      </SectionCard>
    </section>
  );
}

function SummaryContent({ onActiveSectionChange }) {
  return (
    <div
      onScroll={(event) => onActiveSectionChange(getActiveSection(event.currentTarget))}
      style={{ flex: 1, minWidth: 0, overflowY: "auto", background: colors.page, padding: "26px 32px 42px" }}
    >
      <div id="application" style={{ scrollMarginTop: 18, maxWidth: 1180 }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `2px solid ${colors.borderStrong}`, paddingTop: 18, marginBottom: 20 }}>
          <h1 style={{ margin: 0, color: colors.text, fontSize: 21, fontWeight: 500 }}>Summary</h1>
          <ViewToggle />
        </div>
        <p style={{ margin: "0 0 16px", color: "#475467", fontSize: 13, fontWeight: 600 }}>
          Before submitting your application, here is a summary of your loan and what you've told us.
        </p>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(4, minmax(180px, 1fr))", gap: 16, marginBottom: 32 }}>
          {overviewCards.map((card) => (
            <OverviewCard key={card.title} {...card} />
          ))}
        </div>
      </div>

      <section id="applicants" style={{ scrollMarginTop: 18, maxWidth: 1180 }}>
        <h2 style={{ color: colors.text, fontSize: 15, fontWeight: 700, margin: "0 0 12px" }}>Applicants</h2>
        {applicants.map((applicant) => (
          <DetailSummary key={applicant.name} item={applicant} />
        ))}
      </section>

      <section id="loans" style={{ scrollMarginTop: 18, maxWidth: 1180 }}>
        <h2 style={{ color: colors.text, fontSize: 15, fontWeight: 700, margin: "22px 0 12px" }}>Loans</h2>
        {loans.map((loan) => (
          <DetailSummary key={loan.name} item={loan} amountLabel={loan.amount} />
        ))}
      </section>

      <section id="securities" style={{ scrollMarginTop: 18, maxWidth: 1180 }}>
        <h2 style={{ color: colors.text, fontSize: 15, fontWeight: 700, margin: "22px 0 12px" }}>Securities</h2>
        <SecuritiesTable />
      </section>

      <FinancialsSection />
    </div>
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
      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 4, padding: "16px 14px", marginBottom: 14 }}>
        <h2 style={{ margin: "0 0 18px", fontSize: 19, fontWeight: 650, color: colors.text }}>To do</h2>
        <div style={{ borderTop: `3px solid ${colors.green}`, padding: "8px 0 14px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 10 }}>
            <span style={{ display: "inline-flex", alignItems: "center", gap: 8 }}>
              <StatusIcon />
              <strong style={{ color: colors.text, fontSize: 14 }}>Policy check</strong>
            </span>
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

      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
        <div style={{ padding: "14px 14px", display: "flex", alignItems: "center", gap: 8, borderBottom: `1px solid ${colors.border}` }}>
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

export default function SummaryPage() {
  const [activeSummaryItem, setActiveSummaryItem] = useState("Application");

  return (
    <>
      <SummarySidebar activeItem={activeSummaryItem} setActiveItem={setActiveSummaryItem} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          <SummaryContent onActiveSectionChange={setActiveSummaryItem} />
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
