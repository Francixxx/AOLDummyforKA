import { useState } from "react";

export default function Dropdown({
  label,
  value,
  options,
  onChange,
  style,
  buttonStyle,
  menuStyle,
  align = "left",
}) {
  const [open, setOpen] = useState(false);
  const [internalValue, setInternalValue] = useState(value || options[0] || "");
  const selectedValue = onChange ? value ?? internalValue : internalValue;

  function selectOption(option) {
    setInternalValue(option);
    onChange?.(option);
    setOpen(false);
  }

  return (
    <div style={{ display: "flex", flexDirection: "column", gap: 3, position: "relative", ...style }}>
      {label && <span style={{ fontSize: 11, color: "#687383" }}>{label}</span>}
      <button
        type="button"
        onClick={() => setOpen((current) => !current)}
        style={{
          height: 28,
          border: "1px solid #d8dde4",
          borderRadius: 2,
          padding: "4px 8px",
          background: "#fff",
          color: "#2f3a46",
          fontSize: 12,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          cursor: "pointer",
          width: "100%",
          ...buttonStyle,
        }}
      >
        <span>{selectedValue}</span>
        <svg
          viewBox="0 0 20 20"
          width="14"
          height="14"
          fill="none"
          stroke={buttonStyle?.color || "#7b8794"}
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
          style={{
            flexShrink: 0,
            transform: open ? "rotate(180deg)" : "rotate(0deg)",
            transition: "transform 120ms ease",
          }}
        >
          <path d="m5 7.5 5 5 5-5" />
        </svg>
      </button>

      {open && (
        <>
          <button
            type="button"
            aria-label="Close dropdown"
            onClick={() => setOpen(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 199,
              border: 0,
              background: "transparent",
              cursor: "default",
            }}
          />
          <div
            style={{
              position: "absolute",
              top: label ? 47 : 32,
              left: align === "left" ? 0 : "auto",
              right: align === "right" ? 0 : "auto",
              minWidth: "100%",
              background: "#fff",
              border: "1px solid #d8dde4",
              boxShadow: "0 8px 18px rgba(15, 23, 42, 0.14)",
              zIndex: 200,
              padding: 4,
              ...menuStyle,
            }}
          >
            {options.map((option) => (
              <button
                key={option}
                type="button"
                onClick={() => selectOption(option)}
                style={{
                  width: "100%",
                  border: 0,
                  background: option === selectedValue ? "#eef6ff" : "#fff",
                  color: "#344054",
                  textAlign: "left",
                  padding: "7px 9px",
                  fontSize: 12,
                  cursor: "pointer",
                  whiteSpace: "nowrap",
                }}
              >
                {option}
              </button>
            ))}
          </div>
        </>
      )}
    </div>
  );
}
