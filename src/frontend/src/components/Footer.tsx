export function Footer() {
  const year = new Date().getFullYear();
  const utmLink = `https://caffeine.ai?utm_source=caffeine-footer&utm_medium=referral&utm_content=${encodeURIComponent(window.location.hostname)}`;

  return (
    <footer
      className="px-5 py-10 text-center"
      style={{
        background: "oklch(0.08 0.008 278)",
        borderTop: "1px solid oklch(0.20 0.03 280 / 0.5)",
      }}
    >
      {/* Logo / brand */}
      <img
        src="/assets/generated/amir-ads-logo-transparent.dim_400x120.png"
        alt="Amir Ads"
        className="h-8 w-auto mx-auto mb-5 opacity-70"
      />

      {/* Links */}
      <div className="flex items-center justify-center gap-6 mb-6">
        {["Home", "Services", "Case Studies", "Contact"].map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => {
              if (item === "Case Studies") {
                document.getElementById("case-studies")?.scrollIntoView({ behavior: "smooth" });
              } else {
                window.scrollTo({ top: 0, behavior: "smooth" });
              }
            }}
            className="text-xs transition-colors"
            style={{ color: "oklch(0.50 0.025 260)" }}
          >
            {item}
          </button>
        ))}
      </div>

      {/* Attribution */}
      <p
        className="text-xs"
        style={{ color: "oklch(0.38 0.02 260)" }}
      >
        © {year}{" "}
        <span style={{ color: "oklch(0.55 0.025 260)" }}>Amir Ads</span>
        {" · "}
        Built with ❤️ using{" "}
        <a
          href={utmLink}
          target="_blank"
          rel="noopener noreferrer"
          className="underline underline-offset-2 transition-colors hover:text-current"
          style={{ color: "oklch(0.50 0.04 240)" }}
        >
          caffeine.ai
        </a>
      </p>
    </footer>
  );
}
