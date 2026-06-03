import React from "react";

const colors = {
  page: "#f8fafc",
  border: "#e2e8f0",
  blue: "#1976d2",
  blueSoft: "#eff6ff",
  muted: "#64748b",
  text: "#1f2937",
};

export function SidebarButton({ label, active, onClick }) {
  return (
    <button
      type="button"
      onClick={onClick}
      style={{
        display: "block",
        width: "100%",
        textAlign: "left",
        border: "none",
        borderLeft: active ? `3px solid ${colors.blue}` : "3px solid transparent",
        borderRadius: "0 4px 4px 0",
        background: active ? colors.blueSoft : "transparent",
        color: active ? "#0f3f7a" : colors.muted,
        padding: active ? "7px 9px 7px 11px" : "7px 9px",
        fontSize: 12,
        fontWeight: active ? 650 : 400,
        cursor: "pointer",
        marginBottom: 2,
        transition: "background-color 0.2s ease, border-left-color 0.2s ease, color 0.2s ease, padding 0.2s ease",
      }}
    >
      {label}
    </button>
  );
}

export default function Sidebar({ title, children, showClose = false }) {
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
      <div
        style={{
          minHeight: 46,
          padding: "0 16px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          borderBottom: `1px solid ${colors.border}`,
          background: "#fff",
          fontWeight: 650,
          fontSize: 14,
          color: colors.text,
        }}
      >
        <span>{title}</span>
        {showClose && (
          <button 
            type="button" 
            style={{ 
              border: 0, 
              background: "transparent", 
              fontSize: 20, 
              color: colors.muted, 
              cursor: "pointer",
              lineHeight: 1 
            }}
          >
            {"\u00D7"}
          </button>
        )}
      </div>
      {children}
    </aside>
  );
}
