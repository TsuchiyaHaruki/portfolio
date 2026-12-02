import { ProjectRepo, formatDateJa, languageColor } from "@/lib/github";

export default function RepoCard({
  repo,
  index,
}: {
  repo: ProjectRepo;
  index: number;
}) {
  const { project, team } = repo;

  return (
    <a
      href={repo.html_url}
      target="_blank"
      rel="noopener noreferrer"
      className="mission-card hud-panel hud-corner flex flex-col p-5"
    >
      <div className="flex items-center justify-between text-[10px] tracking-[0.25em] text-muted">
        <span>
          MISSION {String(index + 1).padStart(2, "0")}
          {repo.fork && <span className="ml-2 text-amber">[FORK]</span>}
          {team && <span className="ml-2 text-blue">[TEAM]</span>}
        </span>
        <span>{formatDateJa(repo.pushed_at)} 更新</span>
      </div>

      <h3 className="mt-3 break-all font-[family-name:var(--font-orbitron)] text-lg text-ink">
        {repo.name}
      </h3>
      {team && (
        <p className="mt-0.5 text-[10px] tracking-[0.2em] text-muted">
          OWNER: {project.owner} — チーム開発
        </p>
      )}

      <p className="mt-2 text-sm leading-relaxed text-muted">
        {project.description}
      </p>

      {project.role && (
        <div className="mt-4">
          <p className="text-[10px] tracking-[0.3em] text-muted">MY ROLE</p>
          <ul className="mt-1.5 space-y-1 text-sm text-ink">
            {project.role.map((r) => (
              <li key={r}>
                <span className="mr-2 text-neon">▸</span>
                {r}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="mt-3 flex flex-wrap gap-2 text-xs">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="border border-[rgba(0,168,255,0.4)] px-2 py-0.5 text-blue"
          >
            {tech}
          </span>
        ))}
      </div>

      {/* 同じ段のカードと下端を揃える */}
      <div className="mt-auto flex flex-wrap items-center gap-4 pt-4 text-xs">
        {repo.language && (
          <span className="flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-full"
              style={{ backgroundColor: languageColor(repo.language) }}
            />
            {repo.language}
          </span>
        )}
        <span className="text-muted">★ {repo.stargazers_count}</span>
        <span className="text-muted">⑂ {repo.forks_count}</span>
        <span className="ml-auto tracking-widest text-neon">
          OPEN MISSION →
        </span>
      </div>
    </a>
  );
}
