import { useState } from "react";
import Dropdown from "./Dropdown";
import Sidebar, { SidebarButton } from "./Sidebar";
import SummaryHeader from "./SummaryHeader";
import SharedTodoPanel from "./TodoPanel";

const menuItems = [
  "Annette Judd",
  "Paul Mitchell",
  "Applicant declared purpose",
  "Refinance and/or debt consolidation",
  "Rate type",
  "Repayment type",
  "Product features",
  "Other",
  "Conflicts",
  "Product selection",
];

const declarationMenuItems = ["Annette Judd", "Paul Mitchell", "Originator declarations"];

const metrics = [
  ["LVR", "75.31%"],
  ["Base LVR", "75.31%"],
  ["NMS", "$871"],
  ["NSR", "1 : 1.09"],
  ["Funds", "$894,000.00"],
  ["Surplus", "$17,345"],
  ["DTI", "3.24:1"],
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

const sectionCardStyle = {
  background: colors.panel,
  border: `1px solid ${colors.border}`,
  borderRadius: 8,
  padding: "24px 28px",
  marginBottom: 24,
  boxShadow: "0 1px 2px rgba(15, 23, 42, 0.03)",
};

function toSectionId(label) {
  return label.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
}

function scrollToSection(label) {
  document.getElementById(toSectionId(label))?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function toDeclarationSectionId(label) {
  return `declarations-${toSectionId(label)}`;
}

function scrollToDeclarationSection(label) {
  document.getElementById(toDeclarationSectionId(label))?.scrollIntoView({ behavior: "smooth", block: "start" });
}

function getActiveSection(labels, container) {
  const containerTop = container.getBoundingClientRect().top;
  return labels.reduce((current, label) => {
    const section = document.getElementById(toSectionId(label));
    if (!section) return current;
    return section.getBoundingClientRect().top - containerTop <= 96 ? label : current;
  }, labels[0]);
}

function getActiveDeclarationSection(labels, container) {
  const containerTop = container.getBoundingClientRect().top;
  return labels.reduce((current, label) => {
    const section = document.getElementById(toDeclarationSectionId(label));
    if (!section) return current;
    return section.getBoundingClientRect().top - containerTop <= 96 ? label : current;
  }, labels[0]);
}

function Toggle({ selected: initialSelected, options = ["Yes", "No"], onChange }) {
  const [selected, setSelected] = useState(initialSelected);

  return (
    <div style={{ display: "inline-flex", background: "#f1f5f9", padding: 2, borderRadius: 6 }}>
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
            minWidth: options.length > 2 || option.length > 3 ? 80 : 44,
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
        >{option}</button>
        );
      })}
    </div>
  );
}

function CheckboxRow({ label, checked: initialChecked, onChange }) {
  const [checked, setChecked] = useState(!!initialChecked);

  return (
    <label 
      onClick={() => {
        const next = !checked;
        setChecked(next);
        onChange?.(next);
      }}
      style={{ display: "flex", alignItems: "center", gap: 10, color: colors.text, fontSize: 13, marginBottom: 10, cursor: "pointer", userSelect: "none" }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          border: checked ? `1px solid ${colors.blue}` : `1px solid ${colors.borderStrong}`,
          borderRadius: 4,
          display: "grid",
          placeItems: "center",
          background: checked ? colors.blue : "#fff",
          color: "#fff",
          fontSize: 12,
          transition: "all 0.15s ease",
        }}
      >
        {checked ? "\u2713" : ""}
      </span>
      {label}
    </label>
  );
}

function RadioRow({ label, checked, onClick }) {
  return (
    <label 
      onClick={onClick}
      style={{ display: "flex", alignItems: "flex-start", gap: 10, color: colors.text, fontSize: 13, marginBottom: 10, lineHeight: 1.4, cursor: "pointer", userSelect: "none" }}
    >
      <span
        style={{
          width: 18,
          height: 18,
          border: `1px solid ${colors.borderStrong}`,
          borderRadius: "50%",
          display: "grid",
          placeItems: "center",
          background: "#fff",
          flexShrink: 0,
          marginTop: 1,
          transition: "all 0.15s ease",
        }}
      >
        {checked && <span style={{ width: 8, height: 8, borderRadius: "50%", background: colors.blue }} />}
      </span>
      {label}
    </label>
  );
}

function DetailsBox({ value, minHeight = 92 }) {
  return (
    <textarea
      readOnly
      value={value}
      style={{
        width: "100%",
        minHeight,
        border: `1px solid ${colors.border}`,
        borderRadius: 4,
        padding: "10px 12px",
        color: colors.text,
        fontSize: 12,
        lineHeight: 1.45,
        resize: "vertical",
        fontFamily: "inherit",
        outline: "none",
        background: "#fff",
      }}
    />
  );
}

function SelectBox({ value, width = 126 }) {
  return (
    <button
      type="button"
      style={{
        width,
        height: 30,
        border: `1px solid ${colors.border}`,
        borderRadius: 3,
        background: "#fff",
        color: colors.text,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "0 9px",
        fontSize: 12,
        cursor: "pointer",
      }}
    >
      <span>{value}</span>
      <span style={{ color: colors.muted, fontSize: 10 }}>v</span>
    </button>
  );
}

function ApplicantRetirementSection({ name }) {
  return (
    <section id={toSectionId(name)} style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 24px", color: colors.text, fontSize: 18, fontWeight: 700 }}>{name}</h3>

      <div style={{ marginBottom: 28, paddingBottom: 28, borderBottom: `1px solid ${colors.border}` }}>
        <h4 style={{ margin: "0 0 12px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Anticipated changes</h4>
        <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>
          Does the applicant plan or anticipate changes (other than retirement) to their future financial circumstances that could ADVERSELY impact their ability to repay the loan?
          <span style={{ color: colors.muted, fontWeight: 700, marginLeft: 5 }}>i</span>
        </div>
        <Toggle selected="No" />
      </div>

      <div>
        <h4 style={{ margin: "0 0 12px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Retirement planning</h4>
        <label style={{ display: "block", color: colors.text, fontSize: 13, marginBottom: 8 }}>
          <span style={{ display: "block", marginBottom: 5 }}>At what age is the applicant planning to retire?</span>
          <input
            value="70"
            readOnly
            style={{
              width: 64,
              height: 32,
              border: `1px solid ${colors.border}`,
              borderRadius: 3,
              padding: "5px 9px",
              color: colors.text,
              background: "#fff",
              outline: "none",
            }}
          />
        </label>

        <div style={{ color: colors.text, fontSize: 13, margin: "14px 0 6px" }}>Will the applicant reach their planned retirement age during the term of the loan?</div>
        <Toggle selected="No" />

        <div style={{ color: colors.text, fontSize: 13, margin: "14px 0 6px" }}>Will the applicant's age reach 67 during the term of the loan?</div>
        <Toggle selected="Yes" />

        <div style={{ color: colors.text, fontSize: 13, margin: "20px 0 10px" }}>How would the applicant propose to repay the loan?</div>
        <CheckboxRow label="Repayment of loan prior to retirement" />
        <CheckboxRow label="Downsizing of home" />
        <CheckboxRow label="Sale of assets" checked />

        <div style={{ marginLeft: 28, marginTop: 12 }}>
          <div style={{ color: colors.muted, fontSize: 11, marginBottom: 4 }}>Details</div>
          <DetailsBox
            minHeight={238}
            value={`The eldest applicant has 16 years remaining until retirement.\n\nThe amortised loan balances after 16 years are as follows:\nOwner-Occupied loan: Based on a $527,000 loan at 6.54% fixed for 2 years, reverting to a variable rate of 6.18%, the projected balance after 16 years is $362,130.39\nInvestment loan: Based on a $367,000 loan at 6.69% fixed for 2 years, reverting to a variable rate of 6.28%, the projected balance after 16 years is $253,387.81\n\nTotal remaining debt at retirement: $615,518.20\n\nAt retirement they plan to sell Blundemar Street currently worth $618,047 as per the lenders AVM, and move into Fairview Street. This will allow them to pay out both of their home loans for a debt-free retirement.`}
          />
        </div>

        <div style={{ marginTop: 12 }}>
          <CheckboxRow label="Recurring income from superannuation" />
          <CheckboxRow label="Superannuation lump sum following retirement" />
          <CheckboxRow label="Income from other investments" />
          <CheckboxRow label="Savings" />
          <CheckboxRow label="Co-applicant's income" />
          <CheckboxRow label="Other" />
        </div>
      </div>
    </section>
  );
}

function RiskPanel({ children }) {
  return (
    <div style={{ background: "#f8fafc", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px", marginTop: 16, maxWidth: 940 }}>
      <strong style={{ display: "block", color: colors.text, fontSize: 13, marginBottom: 8, fontWeight: 700 }}>Risks discussed</strong>
      <ul style={{ margin: "0 0 16px 20px", padding: 0, color: colors.muted, fontSize: 12, lineHeight: 1.6 }}>{children}</ul>
      <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 12, margin: "0 -4px" }}>
        <CheckboxRow label="The applicant(s) appeared to understand and wants to proceed" checked />
      </div>
    </div>
  );
}

function AcknowledgementPanel({ children, label }) {
  return (
    <div style={{ background: "#f8fafc", border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px", marginTop: 16, maxWidth: 940 }}>
      <strong style={{ display: "block", color: colors.text, fontSize: 13, marginBottom: 8, fontWeight: 700 }}>Risk Acknowledgment</strong>
      <div style={{ color: colors.muted, fontSize: 12, lineHeight: 1.6, marginBottom: 16 }}>{children}</div>
      <div style={{ borderTop: `1px solid ${colors.border}`, paddingTop: 12, margin: "0 -4px" }}>
        <CheckboxRow label={label} checked />
      </div>
    </div>
  );
}

function ApplicantDeclaredPurposeSection() {
  return (
    <section id="applicant-declared-purpose" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 8px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Applicant declared purpose</h3>
      <p style={{ margin: "0 0 16px", color: colors.muted, fontSize: 13, lineHeight: 1.5 }}>
        Where loan purpose includes Refinance, Debt Consolidation and/or Purchase a motor vehicle, boat, trailer, etc. the following declaration would need to be made by the broker and acknowledged by the applicant(s).
      </p>

      <RiskPanel>
        <li>I have discussed that the goods being financed / refinanced may not hold their value for as long as the remaining term of the loan and so the applicant(s) may be paying for those goods beyond their useful lifespan and value. Additionally, I have discussed that the applicant(s) may not be in a position to finance the replacement of those goods if the term exceeds the lifespan of the original goods.</li>
        <li>I have discussed with the applicant(s) that they may end up paying more interest compared to taking the loan over a shorter term more in line with the useful life of the goods.</li>
        <li>I have discussed with the applicant the option of a separate loan with a shorter term for the part of the loan required for the purpose of the goods.</li>
      </RiskPanel>

      <div style={{ color: colors.text, fontSize: 13, margin: "24px 0 10px" }}>Will existing credit card limits be reduced or cancelled?</div>
      <Toggle selected="No" />

      <RiskPanel>
        <li>I have discussed with the applicant(s) that they may end up paying more interest, particularly if the applicant(s) incurs further credit card, personal loan or car loan debt after consolidating existing debts.</li>
      </RiskPanel>
    </section>
  );
}

function RefinanceSection() {
  return (
    <section id="refinance-and-or-debt-consolidation" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Refinance and/or debt consolidation</h3>
      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>Applicant(s) are refinancing and/or consolidating debts?</div>
      <Toggle selected="Applicable" options={["Applicable", "Not applicable"]} />

      <div style={{ color: colors.text, fontSize: 13, margin: "24px 0 12px" }}>What are the reason(s) for the applicant(s) wanting to refinance the existing loan?</div>
      <CheckboxRow label="Reduced repayments" />
      <CheckboxRow label="Low interest rate" />
      <CheckboxRow label="Increase total loan amount" />
      <CheckboxRow label="Greater flexibility / extra or specific loan features under new loan" checked />

      <div style={{ marginLeft: 28, marginTop: 12 }}>
        <div style={{ color: colors.muted, fontSize: 11, marginBottom: 4 }}>Details</div>
        <DetailsBox value="Fix both interest rates while obtaining 100% offset accounts to store surplus savings to reduce interest" />
      </div>

      <div style={{ marginTop: 12 }}>
        <CheckboxRow label="Wants to reduce number of lenders / consolidate debt" />
        <CheckboxRow label="Dissatisfied with other financial institution" />
        <CheckboxRow label="Close to end of current loan term" />
        <CheckboxRow label="Other" />
      </div>
    </section>
  );
}

function RateTypeSection() {
  return (
    <section id="rate-type" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 14px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Rate type</h3>
      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>Which product rate type is most important to the applicant(s)?</div>
      <Toggle selected="Fixed" options={["Fixed", "Variable", "Fixed and variable"]} />

      <h4 style={{ margin: "26px 0 8px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Fixed rate</h4>
      <ul style={{ margin: "0 0 14px 22px", padding: 0, color: colors.text, fontSize: 12, lineHeight: 1.55 }}>
        <li>Rate is fixed for a specified term giving certainty of interest and repayments for that term</li>
      </ul>

      <div style={{ color: colors.text, fontSize: 13, marginBottom: 8 }}>Preferred duration of the fixed rate period?</div>
      <SelectBox value="2 years" />

      <div style={{ color: colors.text, fontSize: 13, margin: "20px 0 10px" }}>Why is fixed rate important to the applicant(s)?</div>
      <CheckboxRow label="Certainty of repayments" checked />
      <CheckboxRow label="Make budgeting easier" checked />
      <CheckboxRow label="Other" />

      <AcknowledgementPanel label="I have ensured each applicant has understood the risks outlined above">
        <ul style={{ margin: "0 0 0 20px", padding: 0 }}>
          <li>Rate is fixed at a point in time and applicant(s) will not benefit from subsequent market interest rate reduction during fixed rate period</li>
          <li>Rate may change between the time of approval and the time of drawdown if rate guarantee has not been obtained (where available)</li>
          <li>Limited or no ability to make additional repayments when the interest rate is fixed</li>
          <li>May not have the ability to redraw or utilise an offset account to reduce interest</li>
          <li>
            Possibility of expensive break costs if, during the fixed interest rate period applicant(s):
            <div style={{ marginLeft: 18 }}>- Repay loan in full;</div>
            <div style={{ marginLeft: 18 }}>- Switch to another product or loan type;</div>
            <div style={{ marginLeft: 18 }}>- Make additional repayments;</div>
            <div style={{ marginLeft: 18 }}>- Sell the property; or</div>
            <div style={{ marginLeft: 18 }}>- Seek further funds</div>
          </li>
        </ul>
      </AcknowledgementPanel>
    </section>
  );
}

function RepaymentTypeSection() {
  return (
    <section id="repayment-type" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 18px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Repayment type</h3>
      <h4 style={{ margin: "0 0 8px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Principal and interest</h4>
      <ul style={{ margin: "0 0 14px 22px", padding: 0, color: colors.text, fontSize: 12, lineHeight: 1.55 }}>
        <li>Repayments cover loan principal and interest so that the loan is paid in full by the end of the loan term</li>
        <li>Applicant(s) could pay less interest over the life of the loan as compared with a loan which features a period of interest only repayments</li>
        <li>Interest rates on principal and interest repayments are generally lower than interest only</li>
      </ul>

      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>How important is principal and interest to the applicant(s)?</div>
      <Toggle selected="Important" options={["Important", "Not important", "Don't want"]} />

      <div style={{ color: colors.text, fontSize: 13, margin: "14px 0 6px" }}>Preferred repayment frequency?</div>
      <SelectBox value="Monthly" />

      <div style={{ color: colors.text, fontSize: 13, margin: "20px 0 10px" }}>Why is principal and interest important to the applicant(s)?</div>
      <CheckboxRow label="Minimise interest paid over life of loan" checked />
      <CheckboxRow label="Higher lending limit" />
      <CheckboxRow label="Lower deposit required" />
      <CheckboxRow label="Build up equity from the start" />
      <CheckboxRow label="Other" />

      <h4 style={{ margin: "28px 0 8px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Interest only</h4>
      <ul style={{ margin: "0 0 14px 22px", padding: 0, color: colors.text, fontSize: 12, lineHeight: 1.55 }}>
        <li>
          Allows smaller repayments during the interest only period enabling:
          <div style={{ marginLeft: 18 }}>- Higher cash on hand for other purposes</div>
          <div style={{ marginLeft: 18 }}>- Flexibility to manage cash flow</div>
          <div style={{ marginLeft: 18 }}>- Smaller initial payments on investment home loans may serve a tax purpose</div>
        </li>
      </ul>

      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>How important is interest only to the applicant(s)?</div>
      <Toggle selected="Don't want" options={["Important", "Not important", "Don't want"]} />
    </section>
  );
}

function ProductFeaturesSection() {
  return (
    <section id="product-features" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 18px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Product features</h3>
      <h4 style={{ margin: "0 0 8px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Offset account</h4>
      <ul style={{ margin: "0 0 14px 22px", padding: 0, color: colors.text, fontSize: 12, lineHeight: 1.55 }}>
        <li>Allows applicant(s) to link a savings account in their name to a loan account to reduce amount of interest payable under loan</li>
        <li>Will only be of benefit where the applicant expects to have sufficient funds in the offset account so that the interest savings on the loan will exceed additional costs related to the offset account</li>
      </ul>

      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>How important is having an offset account to the applicant(s)?</div>
      <Toggle selected="Important" options={["Important", "Not important", "Don't want"]} />

      <div style={{ color: colors.text, fontSize: 13, margin: "20px 0 10px" }}>Why is having an offset account important to the applicant(s)?</div>
      <CheckboxRow label="Allows paying off loan sooner" checked />
      <CheckboxRow label="Allows access to funds" checked />
      <CheckboxRow label="For tax purposes (no tax advice is being given)" />
      <CheckboxRow label="Other" />

      <AcknowledgementPanel label="I have ensured each applicant has understood the risks outlined above">
        <ul style={{ margin: "0 0 0 20px", padding: 0 }}>
          <li>Feature may not be available when the loan is on a fixed rate</li>
          <li>May only be a partial interest rate offset</li>
          <li>Fees may apply</li>
          <li>Explain any different risks applicable to specific lender products, including a higher interest rate on the loan</li>
        </ul>
      </AcknowledgementPanel>
    </section>
  );
}

function OtherSection() {
  return (
    <section id="other" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Other</h3>
      <p style={{ margin: "0 0 16px", color: colors.muted, fontSize: 13, lineHeight: 1.5 }}>
        Do the applicant(s) have any other requirements and objectives not already stated which may affect whether the loan is suitable, including whether there are any particular personal circumstances of the applicant(s) not documented in any previous responses in this interview guide that are relevant to the loan features that have been identified as 'Important'?
      </p>
      <Toggle selected="No" />
    </section>
  );
}

function ConflictsSection() {
  return (
    <section id="conflicts" style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 8px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Conflicts</h3>
      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>Are there any conflicts between any of the loan features selected in the application?</div>
      <Toggle selected="No" />
    </section>
  );
}

function ProductSelectionSection() {
  return (
    <section id="product-selection" style={{ ...sectionCardStyle, scrollMarginTop: 18, paddingBottom: 32 }}>
      <h3 style={{ margin: "0 0 10px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Product selection</h3>
      <p style={{ margin: "0 0 16px", color: colors.muted, fontSize: 13, lineHeight: 1.5 }}>
        Product selection needs to take place having regard to the outcome of the requirements and objectives' enquiries set out above. The broker must give a concise narrative summary of the applicant(s)'s requirements and objectives and why the particular type of loan product was chosen to meet those requirements and objectives.
      </p>
      <DetailsBox
        minHeight={640}
        value={`I met with you to discuss your needs and objectives, which are to re-fix your home loan for 2 years while securing 100% offset accounts.\n\nYou want to refinance both your owner-occupied and investment properties currently held with Commonwealth Bank. You have recently come off fixed rates, with the owner-occupied loan splits reverting to variable rates of 6.22% and 6.41%, and the investment loan now at 6.91%. You want to re-fix both loans for two years while having access to 100% offset. As part of this restructure, you want to combine the two home loans currently linked to 30 Fairview Street into one. This will leave you with just two home loans in total, consisting of one for the owner-occupied property and one for the investment property.\n\nAnother key driver for this refinance is a change in living arrangements. Your property at 11 Bundemar Street will transition to owner-occupied, and 30 Fairview Street, which is currently owner-occupied, will transition to an investment property. Outside of this property use swap, there are no personal, employment, family, or financial changes that will affect your ability to service the requested debt.\n\nYou value the flexibility of using your savings and surplus funds, including salaries and rental income, to reduce interest on the loans. You want to store these funds in an offset account, which will allow you to minimise interest cost without needing to manually transfer funds in and out of the home loan, or worry about exceeding fixed rate extra repayment limits and incurring fees. Currently, you hold approximately $27,653 in savings across your bank accounts, along with $12,455 in redraw, totalling around $40,000. You want to retain and transfer these funds into the new offset account immediately after settlement to maximise interest savings from day one. You prefer to continue utilising the offset accounts to build up emergency savings, while ensuring funds remain accessible if required.\n\nYou are seeking a loan amount of $527,000 for the new owner-occupied property and $367,000 for the investment property. Both loans will be set with a 30-year term, as this structure is explicitly chosen to reduce your minimum monthly repayments across both loans as much as possible, while still providing the certainty of fixed rates and flexibility to make extra repayments via the offset structure.\n\nYou want a lender that offers a fixed interest rate with a 100% offset account. You also require a lender that will accept the security location of Wongarbon NSW 2831, as this is a regional village that not all lenders accept. After discussing various lender options, Bendigo Bank was presented as a viable option that accommodates both the regional security location and the fixed-offset feature. You recognised the brand and prefer to proceed with them rather than an unknown bank, even if another lender were cheaper. You understand that your interest rate may be higher on the fixed rates and that your payments may still increase, however your priority and preference is the certainty of the rate and repayments over the next two years.\n\nWe discussed your preference for a fixed-rate loan, which offers the certainty of set repayments and aligns with your goal of having a set budget for your home loan repayments. You are concerned about future rate increases and desire to lock in a rate with a set repayment for budgeting purposes. You value the stability of a fixed rate to ensure consistent repayments and to avoid stress over fluctuating rates.\n\nWe discussed the features, benefits, and risks of variable versus fixed interest rates. Based on our discussion, a fixed-rate loan product suits your needs. You appreciate the security in repayments, which will give you a set amount for budgeting over the fixed period without worrying about interest rate fluctuations. Additionally, the 100% offset account allows you to reduce interest while having the option to withdraw funds when required.\n\nYou understand that a 100% offset account with a fixed-rate loan is a niche product which not many lenders have available, and you have confirmed that, by obtaining a fixed interest rate and 100% offset account, you essentially get the best of both features for your stated requirements.`}
      />
    </section>
  );
}

function ComplianceForm({ onScroll }) {
  return (
    <div onScroll={onScroll} style={{ flex: 1, background: colors.page, padding: "26px 32px", overflowY: "auto" }}>
      <h1 style={{ margin: "0 0 4px", color: colors.text, fontSize: 22, fontWeight: 700 }}>Compliance</h1>
      <h2 style={{ margin: "0 0 28px", color: colors.text, fontSize: 20, fontWeight: 500 }}>Requirements & objectives</h2>

      <ApplicantRetirementSection name="Annette Judd" />
      <ApplicantRetirementSection name="Paul Mitchell" />
      <ApplicantDeclaredPurposeSection />
      <RefinanceSection />
      <RateTypeSection />
      <RepaymentTypeSection />
      <ProductFeaturesSection />
      <OtherSection />
      <ConflictsSection />
      <ProductSelectionSection />
    </div>
  );
}

function DeclarationApplicantSection({ name }) {
  const [selectedRadio, setSelectedRadio] = useState(0);

  return (
    <section id={toDeclarationSectionId(name)} style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 24px", color: colors.text, fontSize: 18, fontWeight: 700 }}>{name}</h3>
      <h4 style={{ margin: "0 0 10px", color: colors.text, fontSize: 14, fontWeight: 700 }}>Co-borrower declarations</h4>
      <p style={{ margin: "0 0 20px", color: colors.muted, fontSize: 12, lineHeight: 1.6 }}>
        A 'substantial benefit' is determined by either the applicant obtains a minimum 30% interest in the assets purchased with the loan funds; or a minimum 30% interest of the loan funds are used to repay debts or obligations on behalf of the applicant. If there are 4 borrowers, then minimum interest is 20% and if more than 4 borrowers there needs to be equal shares with all other property owners.
        <br /><br />
        Please note there is no minimum ownership applicable for Spouses (including defacto) borrowing for the purchase of owner occupied property; purchase of assets for joint use (e.g. car, furniture, renovations, etc); payment of joint expenses; or Refinancing/consolidation of debt originally used to finance any of the previously noted purposes.
      </p>

      <div style={{ color: colors.text, fontSize: 13, marginBottom: 12 }}>Please ensure the co-borrower has confirmed one of the following</div>
      <RadioRow label="The co-borrower will receive a substantial benefit from the loan" checked={selectedRadio === 0} onClick={() => setSelectedRadio(0)} />
      <RadioRow label="The co-borrower who will not receive a substantial benefit from the loan, however, is in a married or defacto relationship with the other co-borrower and have confirmed they still want to proceed as a co-borrower" checked={selectedRadio === 1} onClick={() => setSelectedRadio(1)} />
      <RadioRow label="The co-borrower will not receive a substantial benefit from the loan" checked={selectedRadio === 2} onClick={() => setSelectedRadio(2)} />

      <div style={{ color: colors.muted, fontSize: 11, margin: "24px 0 10px" }}>The co-borrower has indicated they will receive a substantial benefit. Please select an option from below:</div>
      <CheckboxRow label="Co-borrower will acquire a reasonably proportionate legal or equitable interest in assets purchased with the loan funds" checked />
      <CheckboxRow label="A reasonable portion of the loan funds are used to repay the co-borrower's debts or other obligations" />
      <CheckboxRow label="Other" />
    </section>
  );
}

function OriginatorDeclarationsSection() {
  return (
    <section id={toDeclarationSectionId("Originator declarations")} style={{ ...sectionCardStyle, scrollMarginTop: 18 }}>
      <h3 style={{ margin: "0 0 14px", color: colors.text, fontSize: 15, fontWeight: 700 }}>Originator declarations</h3>
      <p style={{ margin: "0 0 10px", color: colors.text, fontSize: 12, lineHeight: 1.45 }}>
        I confirm the requirements and objectives information recorded for this application reflects the discussions held with the applicants and the declarations selected above.
      </p>
      <CheckboxRow label="Originator has reviewed and confirmed the declarations" checked />
    </section>
  );
}

function DeclarationsForm({ onScroll }) {
  return (
    <div onScroll={onScroll} style={{ flex: 1, background: colors.page, padding: "26px 32px", overflowY: "auto" }}>
      <h1 style={{ margin: "0 0 4px", color: colors.text, fontSize: 22, fontWeight: 700 }}>Compliance</h1>
      <h2 style={{ margin: "0 0 32px", color: colors.text, fontSize: 20, fontWeight: 500 }}>Declarations</h2>
      <DeclarationApplicantSection name="Annette Judd" />
      <DeclarationApplicantSection name="Paul Mitchell" />
      <OriginatorDeclarationsSection />
    </div>
  );
}

function ComplianceSidebar({ active, setActive, mode, setMode }) {
  return (
    <Sidebar title="Compliance (2)" showClose>
      <div style={{ borderBottom: `1px solid ${colors.border}` }}>
        <button
          type="button"
          onClick={() => {
            setMode("requirements");
            setActive("Annette Judd");
            setTimeout(() => scrollToSection("Annette Judd"), 0);
          }}
          style={{
            width: "100%",
            height: 46,
            border: 0,
            borderBottom: mode === "requirements" ? `2px solid ${colors.blue}` : "1px solid transparent",
            background: "transparent",
            textAlign: "left",
            color: colors.text,
            fontSize: 14,
            fontWeight: 500,
            padding: "0 16px",
            cursor: "pointer",
          }}
        >
          Requirements & objectives
        </button>
        {mode === "requirements" && (
          <div style={{ padding: "6px 12px 14px" }}>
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
        )}
      </div>
      <button
        type="button"
        onClick={() => {
          setMode("declarations");
          setActive("Annette Judd");
          setTimeout(() => scrollToDeclarationSection("Annette Judd"), 0);
        }}
        style={{
          width: "100%",
          height: 46,
          border: 0,
          borderBottom: mode === "declarations" ? `2px solid ${colors.blue}` : "1px solid transparent",
          background: "transparent",
          textAlign: "left",
          padding: "0 16px",
          color: colors.text,
          fontSize: 14,
          fontWeight: 500,
          cursor: "pointer",
        }}
      >
        Declarations
      </button>
      {mode === "declarations" && (
        <div style={{ padding: "6px 12px 14px" }}>
          {declarationMenuItems.map((item) => (
            <SidebarButton
              key={item}
              label={item}
              active={active === item}
              onClick={() => {
                setActive(item);
                scrollToDeclarationSection(item);
              }}
            />
          ))}
        </div>
      )}
    </Sidebar>
  );
}

function TodoPanel() {
  return (
    <aside style={{ width: 380, height: "100%", background: colors.page, borderLeft: `1px solid ${colors.border}`, padding: "14px 18px", overflowY: "auto", flexShrink: 0 }}>
      <Dropdown
        value="Show more"
        options={["Show more", "Compliance notes", "Audit history", "Policy details"]}
        buttonStyle={{ border: 0, background: "transparent", color: "#2563eb", fontSize: 12, margin: "0 0 18px", padding: 0, justifyContent: "flex-start", gap: 6 }}
        menuStyle={{ minWidth: 160 }}
      />
      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 14px", marginBottom: 14, boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)" }}>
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

      <div style={{ background: colors.panel, border: `1px solid ${colors.border}`, borderRadius: 6, padding: "16px 14px", boxShadow: "0 1px 2px rgba(15, 23, 42, 0.04)" }}>
        <h3 style={{ margin: "0 0 16px", fontSize: 14, color: colors.muted }}>Validation check</h3>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: 12 }}>
          <span style={{ color: colors.text, fontSize: 13, fontWeight: 600 }}>
            Applicants <b style={{ color: "#dc2626" }}>!</b>
          </span>
          <Dropdown value="" options={["Collapse", "Show errors", "Show all"]} align="right" buttonStyle={{ border: 0, background: "transparent", color: colors.text, padding: 0, width: 24 }} menuStyle={{ minWidth: 130 }} />
        </div>
      </div>
    </aside>
  );
}

export default function CompliancePage() {
  const [activeSection, setActiveSection] = useState("Annette Judd");
  const [mode, setMode] = useState("requirements");

  return (
    <>
      <ComplianceSidebar active={activeSection} setActive={setActiveSection} mode={mode} setMode={setMode} />
      <main style={{ flex: 1, minWidth: 0, display: "flex", flexDirection: "column", height: "calc(100vh - 44px)", overflow: "hidden" }}>
        <SummaryHeader />
        <div style={{ flex: 1, minHeight: 0, display: "flex" }}>
          {mode === "requirements" ? (
            <ComplianceForm onScroll={(event) => setActiveSection(getActiveSection(menuItems, event.currentTarget))} />
          ) : (
            <DeclarationsForm onScroll={(event) => setActiveSection(getActiveDeclarationSection(declarationMenuItems, event.currentTarget))} />
          )}
          <SharedTodoPanel />
        </div>
      </main>
    </>
  );
}
