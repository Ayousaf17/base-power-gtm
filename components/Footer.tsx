export default function Footer() {
  return (
    <footer
      style={{
        background: "var(--bg-base)",
        borderTop: "1px solid var(--border)",
        padding: "2rem 0",
      }}
    >
      <div
        style={{
          maxWidth: "72rem",
          margin: "0 auto",
          padding: "0 1.5rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <span
          style={{
            color: "var(--text-secondary)",
            fontSize: "0.8rem",
          }}
        >
          Ayub Yousaf · Austin, TX · github.com/Ayousaf17
        </span>

        <span />
      </div>
    </footer>
  );
}
