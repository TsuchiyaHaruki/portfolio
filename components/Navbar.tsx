export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-[rgba(0,168,255,0.25)] bg-[rgba(3,10,20,0.85)] backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center px-4 py-3">
        <a
          href="#"
          className="font-[family-name:var(--font-orbitron)] text-sm tracking-[0.3em] text-neon"
        >
          TUTTI<span className="text-blue">.SYS</span>
        </a>
      </nav>
    </header>
  );
}
