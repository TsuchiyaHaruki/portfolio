const PROFILE = [
  { label: "AFFILIATION", value: "KADOKAWAドワンゴ情報工科学院", ja: true },
  { label: "CLASS", value: "Backend Developer" },
  { label: "HOBBY", value: "ゲーム / サッカー" },
];

const LOADOUT = [
  { slot: "BACKEND", items: ["PHP", "Laravel", "Java", "Spring Boot"] },
  {
    slot: "FRONTEND",
    items: [
      "TypeScript",
      "JavaScript",
      "Next.js",
      "React",
      "jQuery",
      "Tailwind CSS",
      "HTML / CSS",
    ],
  },
  { slot: "DATA / INFRA", items: ["PostgreSQL", "MySQL", "Docker"] },
  { slot: "CMS / TOOLS", items: ["WordPress", "Git", "GitHub"] },
];

const CCUBE_STACK = [
  "WordPress（オリジナルテーマ）",
  "PHP",
  "JavaScript（jQuery）",
  "HTML",
  "CSS",
];

export default function Briefing() {
  return (
    <section id="briefing" className="pt-16">
      <div className="mb-8">
        <p className="text-xs tracking-[0.4em] text-blue">PLAYER BRIEFING</p>
        <h2 className="mt-1 font-[family-name:var(--font-orbitron)] text-2xl text-ink md:text-3xl">
          ABOUT
        </h2>
      </div>

      <div className="grid gap-4 md:grid-cols-5">
        {/* ---- プロフィール ---- */}
        <div className="hud-panel hud-corner p-6 md:col-span-2">
          <h3 className="text-xs tracking-[0.3em] text-blue">PROFILE</h3>
          <dl className="mt-4 space-y-3 text-sm">
            {PROFILE.map((p) => (
              <div key={p.label}>
                <dt className="text-[10px] tracking-[0.3em] text-muted">
                  {p.label}
                </dt>
                <dd className={`mt-0.5 text-ink ${p.ja ? "font-ja" : ""}`}>
                  {p.value}
                </dd>
              </div>
            ))}
          </dl>
          <p className="font-ja mt-5 border-t border-[rgba(179,255,0,0.15)] pt-4 text-sm leading-relaxed text-ink">
            {"KADOKAWAドワンゴ情報工科学院で Web 開発を学んでいます。" +
              "バックエンドを軸に、フロントエンドからインフラまで自分の手で動かしながら開発しています。"}
          </p>
        </div>

        {/* ---- スキル ---- */}
        <div className="hud-panel hud-corner p-6 md:col-span-3">
          <h3 className="text-xs tracking-[0.3em] text-blue">
            LOADOUT — スキル
          </h3>
          <div className="mt-4 space-y-4">
            {LOADOUT.map((l) => (
              <div key={l.slot}>
                <p className="text-[10px] tracking-[0.3em] text-muted">
                  {l.slot}
                </p>
                <ul className="mt-1.5 flex flex-wrap gap-2">
                  {l.items.map((item) => (
                    <li
                      key={item}
                      className="border border-[rgba(179,255,0,0.3)] bg-[rgba(179,255,0,0.05)] px-2.5 py-1 text-xs text-ink"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* ---- 実績 ---- */}
        <a
          href="https://www.c-cube-field.co.jp/"
          target="_blank"
          rel="noopener noreferrer"
          className="mission-card hud-panel hud-corner block p-6 md:col-span-5"
        >
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h3 className="text-xs tracking-[0.3em] text-blue">
              ACHIEVEMENT — 制作実績
            </h3>
            <span className="border border-neon px-2 py-0.5 text-[10px] tracking-widest text-neon">
              MISSION COMPLETE
            </span>
          </div>
          <p className="mt-3 font-[family-name:var(--font-orbitron)] text-lg text-ink md:text-xl">
            株式会社シーキューブフィールド 公式サイト
          </p>
          <p className="mt-2 text-sm leading-relaxed text-muted">
            {"愛知県春日井市で電気通信設備工事の設計・施工・保守を行う企業のコーポレートサイトを制作しました。" +
              "既製テーマは使わず、WordPress のオリジナルテーマを PHP で開発。" +
              "HTML / CSS によるレイアウトから、JavaScript（jQuery）を使ったフロント側の実装まで担当しています。"}
          </p>
          <p className="mt-4 text-[10px] tracking-[0.3em] text-muted">
            TECH STACK
          </p>
          <div className="mt-1.5 flex flex-wrap items-center gap-2 text-xs">
            {CCUBE_STACK.map((tech) => (
              <span
                key={tech}
                className="border border-[rgba(0,168,255,0.4)] px-2 py-0.5 text-blue"
              >
                {tech}
              </span>
            ))}
            <span className="ml-auto tracking-widest text-neon">
              VISIT SITE ↗
            </span>
          </div>
        </a>
      </div>
    </section>
  );
}
