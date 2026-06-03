export default function NextUpdatePage({ title }) {
  return (
    <main
      style={{
        flex: 1,
        background: "#ffffff",
        minHeight: "calc(100vh - 44px)",
      }}
    >
      <div
        style={{
          height: "100%",
          minHeight: "calc(100vh - 44px)",
        }}
      >
        <span style={{ position: "absolute", left: "-9999px" }}>
          {title} page coming in the next update
        </span>
      </div>
    </main>
  );
}