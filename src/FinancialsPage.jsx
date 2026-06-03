import { useState } from "react";
import Dropdown from "./Dropdown";
import SummaryHeader from "./SummaryHeader";
import Sidebar, { SidebarButton } from "./Sidebar";
import SharedTodoPanel from "./TodoPanel";

const financialMenu = ["Financial Passport", "Real estate assets", "Other assets", "Income", "Liabilities", "Expenses"];

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
];

const realEstateAssets = [
  {
    address: "30 FAIRVIEW STREET DUBBO NSW 2830",
    value: "$569,099.00",
    purpose: "Investment Residential",
    zoning: "Residential",
    rows: [
      ["CBA", "$180,967.57", "$183,007.12", "$1,128.40"],
      ["CBA", "$171,649.01", "$180,908.73", "$1,048.11"],
    ],
    total: ["$352,616.58", "$363,915.85", "$2,176.51"],
  },
  {
    address: "11 BLUNDEMAR STREET WONGARBON NSW 2831",
    value: "$618,047.00",
    purpose: "Owner Occupied",
    zoning: "Residential",
    rows: [["CBA", "$522,237.67", "$523,423.67", "$3,457.00"]],
    total: ["$522,237.67", "$523,423.67", "$3,457.00"],
  },
];

const otherAssets = [
  ["Savings Account", "Paul Mitchell", "(100%)", "$4,219.00"],
  ["Savings Account", "Paul Mitchell", "(100%)", "$18,000.00"],
  ["Savings Account", "Annette Judd", "(100%)", "$1,343.00"],
  ["Savings Account", "Annette Judd", "(100%)", "$924.00"],
  ["Superannuation\nOther", "Paul Mitchell", "(100%)", "$350,000.00"],
  ["Superannuation\nOther", "Annette Judd", "(100%)", "$155,887.00"],
  ["Other\nHome Contents", "Paul Mitchell\nAnnette Judd", "(50%)\n(50%)", "$50,000.00"],
  ["Other\nHome Contents", "Paul Mitchell\nAnnette Judd", "(50%)\n(50%)", "$1,000.00"],
  ["Vehicle", "Paul Mitchell", "(100%)", "$35,000.00"],
  ["Vehicle", "Annette Judd", "(100%)", "$8,000.00"],
  ["Vehicle", "Paul Mitchell", "(100%)", "$6,000.00"],
  ["Superannuation\nOther", "Annette Judd", "(100%)", "$11,986.00"],
  ["Savings Account", "Annette Judd\nPaul Mitchell", "(50%)\n(50%)", "$3,168.00"],
];

const incomeRows = [
  ["Gross Salary", "Annette Judd", "(100%)", "$76,000.00"],
  ["Gross Salary", "Paul Mitchell", "(100%)", "$209,920.08"],
];

const liabilityRows = [
  ["Personal Loan", "$9,153.94", "$9,153.94", "$893.75"],
  ["Credit Card", "$8,679.05", "$10,000.00", "$1.00"],
  ["Credit Card", "$2,602.67", "$3,000.00", "$56.00"],
  ["Personal Loan", "$8,944.01", "$8,944.01", "$488.32"],
];

const expenseRows = [
  ["Household", "Medical & health\nMedical Health", "$200.00"],
  ["Household", "Recreation and Entertainment\nRecreation", "$1,800.00"],
  ["Household", "Telephone, Internet, Pay Tv & Media Streaming Subscriptions\nTelephone Internet", "$350.00"],
  ["Household", "Clothing and personal care\nClothing And Personal Care", "$550.00"],
  ["Household", "Groceries\nGroceries", "$1,200.00"],
  ["Housing", "Primary Residence Ongoing Running Costs\nprimaryResidenceOngoingCosts", "$600.00"],
  ["Housing", "Investment Property Running Costs\nInvestment Utilities", "$400.00"],
  ["Education", "Private Schooling and Tuition\neducationPrivate", "$208.33"],
  ["Other", "General Basic Insurances\ninsuranceGeneral", "$500.00"],
  ["Other", "Health Insurance\ninsuranceMedical", "$428.68"],
];

const colors = {
  page: "#f8fafc",
  panel: "#fff",
  border: "#e2e8f0",
  borderStrong: "#cbd5e1",
  text: "#1f2937",
  muted: "#64748b",
  blue: "#1976d2",
};

const sectionCardStyle = {
  background: colors.panel,
  border: `1px solid ${colors.border}`,
  borderRadius: 6,
  marginBottom: 18,
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)",
};

function toSectionId(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function scrollToSection(label) {
  document.getElementById(toSectionId(label))?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getActiveSection(labels, container) {
  const containerTop = container.getBoundingClientRect().top;
  return labels.reduce((current, label) => {
    const section = document.getElementById(toSectionId(label));
    if (!section) return current;

    return section.getBoundingClientRect().top - containerTop <= 96 ? label : current;
  }, labels[0]);
}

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

function totalCurrency(rows, index) {
  return formatCurrency(rows.reduce((total, row) => total + parseCurrency(row[index]), 0));
}

function EditableText({ value, onChange, link = false, multiline = false }) {
  const inputStyle = {
    width: "calc(100% - 8px)",
    border: `1px solid ${colors.border}`,
    borderRadius: 3,
    padding: "5px 7px",
    fontSize: 12,
    fontFamily: "inherit",
    color: link ? "#1d4ed8" : colors.text,
    background: "#fff",
    outline: "none",
  };

  if (multiline) {
    return (
      <textarea
        value={value}
        onChange={(event) => onChange(event.target.value)}
        rows={String(value).includes("\n") ? 2 : 1}
        style={{ ...inputStyle, resize: "vertical", minHeight: 30 }}
      />
    );
  }

  return <input value={value} onChange={(event) => onChange(event.target.value)} style={inputStyle} />;
}

function EditableMoney({ value, onChange }) {
  return (
    <input
      value={value}
      onChange={(event) => onChange(event.target.value)}
      onBlur={(event) => onChange(formatCurrency(parseCurrency(event.target.value)))}
      style={{
        width: "calc(100% - 8px)",
        border: `1px solid ${colors.border}`,
        borderRadius: 3,
        padding: "5px 7px",
        textAlign: "right",
        fontSize: 12,
        fontWeight: 700,
        color: colors.text,
        outline: "none",
        background: "#fff",
      }}
    />
  );
}

function EyeIcon() {
  return (
    <svg viewBox="0 0 20 20" width="14" height="14" aria-hidden="true" focusable="false">
      <path
        d="M10 5.5c3.5 0 6.2 3.4 7 4.5-.8 1.1-3.5 4.5-7 4.5S3.8 11.1 3 10c.8-1.1 3.5-4.5 7-4.5Zm0 2a2.5 2.5 0 1 0 0 5 2.5 2.5 0 0 0 0-5Z"
        fill="currentColor"
      />
    </svg>
  );
}

function PencilIcon() {
  return (
    <svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true" focusable="false">
      <path d="M4 13.7V16h2.3L14 8.3 11.7 6 4 13.7Zm11.8-7.2c.3-.3.3-.8 0-1.1l-1.2-1.2c-.3-.3-.8-.3-1.1 0l-.9.9 2.3 2.3.9-.9Z" fill="currentColor" />
    </svg>
  );
}

function TrashIcon() {
  return (
    <svg viewBox="0 0 20 20" width="13" height="13" aria-hidden="true" focusable="false">
      <path d="M7 4h6l.7 1.5H17V7H3V5.5h3.3L7 4Zm-1.5 4h9l-.7 8H6.2l-.7-8Zm2 1.3.3 5.2h1.3l-.3-5.2H7.5Zm3.7 0-.3 5.2h1.3l.3-5.2h-1.3Z" fill="currentColor" />
    </svg>
  );
}

function ActionIcons() {
  return (
    <span style={{ display: "inline-flex", gap: 10, color: colors.text, justifyContent: "flex-end" }}>
      <PencilIcon />
      <TrashIcon />
    </span>
  );
}

function MultiLine({ value, linkFirstLine = false }) {
  const lines = String(value).split("\n");

  return (
    <span>
      {lines.map((line, index) => (
        <span key={`${line}-${index}`} style={{ display: "block", color: linkFirstLine && index === 0 ? "#1d4ed8" : index === 0 ? colors.text : colors.muted }}>
          {line}
        </span>
      ))}
    </span>
  );
}

function FinancialsSidebar({ activeSection, setActiveSection }) {
  return (
    <Sidebar title="Financials" showClose>
      <div style={{ padding: "14px 12px" }}>
        {financialMenu.map((item) => (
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

function PassportTile({ name }) {
  return (
    <div style={{ marginBottom: 18 }}>
      <h3 style={{ margin: "0 0 9px", fontSize: 13, fontWeight: 600, color: colors.text }}>{name}</h3>
      <div style={{ background: "#e8f5e9", borderLeft: "3px solid #16a34a", color: "#166534", padding: "8px 12px", fontSize: 12, marginBottom: 10 }}>
        <strong>NextGenID:</strong> Request is now complete. A report will be sent to the lender.
        <span style={{ float: "right", color: "#64748b" }}>x</span>
      </div>
      <div style={{ width: 280, border: `1px solid ${colors.border}`, borderRadius: 4, padding: "13px 16px", display: "flex", alignItems: "center", gap: 12 }}>
        <span style={{ width: 28, height: 28, borderRadius: "50%", background: "#e0f2fe", color: "#0369a1", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
          N
        </span>
        <div>
          <strong style={{ color: colors.text, fontSize: 12 }}>NextGenID</strong>
          <div style={{ marginTop: 7 }}>
            <span style={{ background: "#16a34a", color: "#fff", borderRadius: 8, padding: "2px 8px", fontSize: 9, fontWeight: 800 }}>COMPLETED</span>
          </div>
        </div>
      </div>
    </div>
  );
}

function FinancialPassportSection() {
  return (
    <section id="financial-passport" style={{ ...sectionCardStyle, scrollMarginTop: 18, overflow: "hidden" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "14px 16px", borderBottom: `1px solid ${colors.border}` }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span style={{ width: 26, height: 26, borderRadius: 4, background: colors.blue, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontWeight: 800 }}>
            i
          </span>
          <div>
            <h2 style={{ margin: 0, color: colors.text, fontSize: 14 }}>Financial Passport</h2>
            <div style={{ color: colors.muted, fontSize: 11, marginTop: 2 }}>Get data and insights from a verified Trusted Data source.</div>
          </div>
        </div>
        <span style={{ color: colors.text, fontSize: 18, lineHeight: 1 }}>^</span>
      </div>
      <div style={{ padding: "14px 16px 4px" }}>
        <PassportTile name="Annette Judd" />
        <PassportTile name="Paul Mitchell" />
      </div>
    </section>
  );
}

function MortgageTable({ rows, updateMortgage }) {
  const total = [totalCurrency(rows, 1), totalCurrency(rows, 2), totalCurrency(rows, 3)];

  return (
    <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden" }}>
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr 70px", color: colors.muted, fontSize: 11, padding: "8px 12px", background: "#fff" }}>
        <span>Creditor</span>
        <span>Balance</span>
        <span>Limit</span>
        <span>Repayment (monthly)</span>
        <span>Actions</span>
      </div>
      {rows.map(([creditor, balance, limit, repayment], index) => (
        <div key={`${creditor}-${balance}`} style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr 70px", alignItems: "center", borderTop: `1px solid ${colors.border}`, padding: "9px 12px", fontSize: 12 }}>
          <EditableText value={creditor} link onChange={(value) => updateMortgage(index, 0, value)} />
          <EditableMoney value={balance} onChange={(value) => updateMortgage(index, 1, value)} />
          <EditableMoney value={limit} onChange={(value) => updateMortgage(index, 2, value)} />
          <EditableMoney value={repayment} onChange={(value) => updateMortgage(index, 3, value)} />
          <span style={{ color: colors.text }}>
            <EyeIcon />
          </span>
        </div>
      ))}
      <div style={{ display: "grid", gridTemplateColumns: "1.3fr 1fr 1fr 1.2fr 70px", alignItems: "center", borderTop: `1px solid ${colors.border}`, padding: "9px 12px", fontSize: 12, fontWeight: 800 }}>
        <span>Total</span>
        <span>{total[0]}</span>
        <span>{total[1]}</span>
        <span>{total[2]}</span>
        <span />
      </div>
    </div>
  );
}

function RealEstateSection({ assets, setAssets }) {
  function updateAsset(assetIndex, field, value) {
    setAssets((current) => current.map((asset, index) => (index === assetIndex ? { ...asset, [field]: value } : asset)));
  }

  function updateMortgage(assetIndex, mortgageIndex, fieldIndex, value) {
    setAssets((current) =>
      current.map((asset, index) => {
        if (index !== assetIndex) return asset;

        return {
          ...asset,
          rows: asset.rows.map((row, rowIndex) => (rowIndex === mortgageIndex ? row.map((field, index) => (index === fieldIndex ? value : field)) : row)),
        };
      })
    );
  }

  return (
    <section id="real-estate-assets" style={{ scrollMarginTop: 18, marginBottom: 18 }}>
      <h2 style={{ margin: "0 0 10px", fontSize: 15, color: colors.text, fontWeight: 650 }}>Real estate assets</h2>
      <div style={{ ...sectionCardStyle, padding: 0, overflow: "hidden" }}>
        {assets.map((asset, assetIndex) => (
          <div key={`${asset.address}-${assetIndex}`} style={{ padding: "14px 16px", borderTop: assetIndex === 0 ? 0 : `1px solid ${colors.border}` }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 8 }}>
              <div style={{ flex: 1 }}>
                <div style={{ display: "grid", gridTemplateColumns: "1.7fr 160px 190px 150px", gap: 10, alignItems: "center" }}>
                  <EditableText value={asset.address} link onChange={(value) => updateAsset(assetIndex, "address", value)} />
                  <EditableMoney value={asset.value} onChange={(value) => updateAsset(assetIndex, "value", value)} />
                  <EditableText value={asset.purpose} onChange={(value) => updateAsset(assetIndex, "purpose", value)} />
                  <EditableText value={asset.zoning} onChange={(value) => updateAsset(assetIndex, "zoning", value)} />
                </div>
              </div>
              <span style={{ color: colors.text }}>
                <EyeIcon />
              </span>
            </div>
            <h3 style={{ margin: "12px 0 8px", color: colors.text, fontSize: 13, fontWeight: 700 }}>Existing mortgages</h3>
            <MortgageTable rows={asset.rows} updateMortgage={(mortgageIndex, fieldIndex, value) => updateMortgage(assetIndex, mortgageIndex, fieldIndex, value)} />
          </div>
        ))}
      </div>
      <button type="button" style={{ border: `1px solid ${colors.blue}`, background: "#fff", color: "#1d4ed8", padding: "5px 10px", borderRadius: 3, fontSize: 12, cursor: "pointer", marginTop: 10 }}>
        + Real estate asset
      </button>
    </section>
  );
}

function DataTable({ headers, rows, columns, total, actionLabel, rowRenderer, gap = 0 }) {
  return (
    <>
      <div style={{ border: `1px solid ${colors.border}`, borderRadius: 4, overflow: "hidden", background: "#fff" }}>
        <div style={{ display: "grid", gridTemplateColumns: columns, gap, color: colors.muted, fontSize: 11, padding: "9px 14px", borderBottom: `1px solid ${colors.border}` }}>
          {headers.map((header) => (
            <span key={header}>{header}</span>
          ))}
        </div>
        {rows.map((row, index) => (
          <div key={`${row[0]}-${index}`} style={{ display: "grid", gridTemplateColumns: columns, gap, alignItems: "center", padding: "9px 14px", borderBottom: `1px solid ${colors.border}`, fontSize: 12, minHeight: 36 }}>
            {rowRenderer(row, index)}
          </div>
        ))}
        <div style={{ display: "grid", gridTemplateColumns: columns, gap, alignItems: "center", padding: "10px 14px", fontSize: 12, fontWeight: 800 }}>
          {total}
        </div>
      </div>
      <button type="button" style={{ border: `1px solid ${colors.blue}`, background: "#fff", color: "#1d4ed8", padding: "5px 10px", borderRadius: 3, fontSize: 12, cursor: "pointer", marginTop: 10 }}>
        + {actionLabel}
      </button>
    </>
  );
}

function OtherAssetsSection({ rows, setRows }) {
  function updateRow(rowIndex, fieldIndex, value) {
    setRows((current) => current.map((row, index) => (index === rowIndex ? row.map((field, fieldIndexCurrent) => (fieldIndexCurrent === fieldIndex ? value : field)) : row)));
  }

  return (
    <section id="other-assets" style={{ scrollMarginTop: 18, marginBottom: 18 }}>
      <h2 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 650 }}>Other assets</h2>
      <DataTable
        headers={["Type", "Ownership", "", "Value", "Actions"]}
        columns="1.3fr 1fr .8fr 1fr 80px"
        rows={rows}
        actionLabel="Other asset"
        total={<><span>Total</span><span /><span /><span>{totalCurrency(rows, 3)}</span><span /></>}
        rowRenderer={(row, rowIndex) => (
          <>
            <EditableText value={row[0]} link multiline onChange={(value) => updateRow(rowIndex, 0, value)} />
            <EditableText value={row[1]} multiline onChange={(value) => updateRow(rowIndex, 1, value)} />
            <EditableText value={row[2]} multiline onChange={(value) => updateRow(rowIndex, 2, value)} />
            <EditableMoney value={row[3]} onChange={(value) => updateRow(rowIndex, 3, value)} />
            <ActionIcons />
          </>
        )}
      />
    </section>
  );
}

function IncomeSection({ rows, setRows }) {
  function updateRow(rowIndex, fieldIndex, value) {
    setRows((current) => current.map((row, index) => (index === rowIndex ? row.map((field, fieldIndexCurrent) => (fieldIndexCurrent === fieldIndex ? value : field)) : row)));
  }

  return (
    <section id="income" style={{ scrollMarginTop: 18, marginBottom: 18 }}>
      <h2 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 650 }}>Income</h2>
      <DataTable
        headers={["Type", "Ownership", "", "Amount (yearly)", "Actions"]}
        columns="1.3fr 1fr .8fr 1fr 80px"
        rows={rows}
        actionLabel="Income"
        total={<><span>Total</span><span /><span /><span>{totalCurrency(rows, 3)}</span><span /></>}
        rowRenderer={(row, rowIndex) => (
          <>
            <EditableText value={row[0]} link onChange={(value) => updateRow(rowIndex, 0, value)} />
            <EditableText value={row[1]} onChange={(value) => updateRow(rowIndex, 1, value)} />
            <EditableText value={row[2]} onChange={(value) => updateRow(rowIndex, 2, value)} />
            <EditableMoney value={row[3]} onChange={(value) => updateRow(rowIndex, 3, value)} />
            <span />
          </>
        )}
      />
      <div style={{ color: colors.text, fontSize: 12, marginTop: 10 }}>Have the applicants confirmed that there are no incomes for this application?</div>
      <div style={{ display: "inline-flex", marginTop: 5 }}>
        {["Yes", "No"].map((option) => (
          <button key={option} type="button" style={{ minWidth: 36, height: 26, border: `1px solid ${colors.borderStrong}`, borderLeftWidth: option === "No" ? 0 : 1, background: option === "No" ? "#4b5563" : "#fff", color: option === "No" ? "#fff" : colors.text, fontSize: 12, fontWeight: 700 }}>
            {option}
          </button>
        ))}
      </div>
    </section>
  );
}

function LiabilitiesSection({ rows, setRows }) {
  function updateRow(rowIndex, fieldIndex, value) {
    setRows((current) => current.map((row, index) => (index === rowIndex ? row.map((field, fieldIndexCurrent) => (fieldIndexCurrent === fieldIndex ? value : field)) : row)));
  }

  return (
    <section id="liabilities" style={{ scrollMarginTop: 18, marginBottom: 18 }}>
      <h2 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 650 }}>Liabilities</h2>
      <DataTable
        headers={["Type", "Balance", "Limit", "Repayment (monthly)", "Actions"]}
        columns="1.3fr 1fr 1fr 1.2fr 80px"
        rows={rows}
        actionLabel="Liability"
        total={<><span>Total</span><span>{totalCurrency(rows, 1)}</span><span>{totalCurrency(rows, 2)}</span><span>{totalCurrency(rows, 3)}</span><span /></>}
        rowRenderer={(row, rowIndex) => (
          <>
            <EditableText value={row[0]} link onChange={(value) => updateRow(rowIndex, 0, value)} />
            <EditableMoney value={row[1]} onChange={(value) => updateRow(rowIndex, 1, value)} />
            <EditableMoney value={row[2]} onChange={(value) => updateRow(rowIndex, 2, value)} />
            <EditableMoney value={row[3]} onChange={(value) => updateRow(rowIndex, 3, value)} />
            <ActionIcons />
          </>
        )}
      />
    </section>
  );
}

function ExpensesSection({ rows, setRows }) {
  function updateRow(rowIndex, fieldIndex, value) {
    setRows((current) => current.map((row, index) => (index === rowIndex ? row.map((field, fieldIndexCurrent) => (fieldIndexCurrent === fieldIndex ? value : field)) : row)));
  }

  return (
    <section id="expenses" style={{ scrollMarginTop: 18, marginBottom: 18 }}>
      <h2 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 650 }}>Expenses</h2>
      <DataTable
        headers={["Type", "Ownership", "Amount (monthly)", "Actions"]}
        columns="1.4fr 1fr 1fr 80px"
        rows={rows}
        gap={16}
        actionLabel="Expense"
        total={<><span>Total</span><span /><span>{totalCurrency(rows, 2)}</span><span /></>}
        rowRenderer={(row, rowIndex) => (
          <>
            <div>
              <EditableText value={row[0]} onChange={(value) => updateRow(rowIndex, 0, value)} />
              <div style={{ height: 6 }} />
              <EditableText value={row[1]} link multiline onChange={(value) => updateRow(rowIndex, 1, value)} />
            </div>
            <button type="button" style={{ border: `1px solid ${colors.border}`, background: "#fff", color: colors.text, borderRadius: 3, padding: "5px 28px 5px 8px", textAlign: "left", fontSize: 12 }}>
              Annette Judd (50%)<br />Paul Mitchell (50%)
            </button>
            <EditableMoney value={row[2]} onChange={(value) => updateRow(rowIndex, 2, value)} />
            <ActionIcons />
          </>
        )}
      />
    </section>
  );
}

function FinancialsContent({ onScroll }) {
  const [assets, setAssets] = useState(realEstateAssets);
  const [assetRows, setAssetRows] = useState(otherAssets);
  const [income, setIncome] = useState(incomeRows);
  const [liabilities, setLiabilities] = useState(liabilityRows);
  const [expenses, setExpenses] = useState(expenseRows);

  return (
    <div onScroll={onScroll} style={{ flex: 1, minWidth: 0, background: colors.page, padding: "24px 32px", overflowY: "auto" }}>
      <div style={{ maxWidth: 1120 }}>
        <h1 style={{ margin: "0 0 18px", fontSize: 21, color: colors.text, fontWeight: 650 }}>Financials</h1>
        <FinancialPassportSection />
        <RealEstateSection assets={assets} setAssets={setAssets} />
        <OtherAssetsSection rows={assetRows} setRows={setAssetRows} />
        <IncomeSection rows={income} setRows={setIncome} />
        <LiabilitiesSection rows={liabilities} setRows={setLiabilities} />
        <ExpensesSection rows={expenses} setRows={setExpenses} />
        <div style={{ color: colors.muted, fontSize: 12, padding: "28px 0 8px" }}>
          (c) NextGen.Net Pty Ltd. All rights reserved. ApplyOnline is a registered trademark of NextGen.Net Pty Ltd.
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
        options={["Show more", "Financial summary", "Audit history", "Validation details"]}
        buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, margin: "0 0 18px", padding: 0, justifyContent: "flex-start", gap: 6 }}
        menuStyle={{ minWidth: 160 }}
      />
      <div style={{ ...sectionCardStyle, padding: "16px 14px", marginBottom: 14 }}>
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
                <div style={{ color: colors.muted, fontSize: 11, fontWeight: 700 }}>{label}</div>
                <div style={{ color: "#334155", fontSize: 12, marginTop: 3 }}>{value}</div>
              </div>
            ))}
          </div>
          <div style={{ textAlign: "right", color: "#2563eb", fontSize: 11, marginTop: 8 }}>Show less ^</div>
        </div>
      </div>
      <div style={{ ...sectionCardStyle, padding: "16px 14px" }}>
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

export default function FinancialsPage() {
  const [activeSection, setActiveSection] = useState(financialMenu[0]);

  return (
    <>
      <FinancialsSidebar activeSection={activeSection} setActiveSection={setActiveSection} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ display: "flex", flex: 1, minHeight: 0 }}>
          <FinancialsContent onScroll={(event) => setActiveSection(getActiveSection(financialMenu, event.currentTarget))} />
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
