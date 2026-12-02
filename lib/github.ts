import "server-only";
import { USERNAME } from "./site";

export { USERNAME };

const GH = "https://api.github.com";

const headers: HeadersInit = {
  Accept: "application/vnd.github+json",
  ...(process.env.GITHUB_TOKEN
    ? { Authorization: `Bearer ${process.env.GITHUB_TOKEN}` }
    : {}),
};

async function gh<T>(path: string): Promise<T | null> {
  try {
    const res = await fetch(`${GH}${path}`, {
      headers,
      next: { revalidate: 3600 },
    });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export type GhUser = {
  login: string;
  avatar_url: string;
  html_url: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  created_at: string;
};

export type GhRepo = {
  id: number;
  name: string;
  html_url: string;
  description: string | null;
  fork: boolean;
  language: string | null;
  stargazers_count: number;
  forks_count: number;
  watchers_count: number;
  open_issues_count: number;
  size: number;
  topics: string[];
  created_at: string;
  updated_at: string;
  pushed_at: string;
  default_branch: string;
};

export type GhEvent = {
  id: string;
  type: string;
  created_at: string;
  repo: { name: string };
  payload: {
    commits?: { message: string }[];
    ref_type?: string;
    ref?: string | null;
    action?: string;
  };
};

const FALLBACK_USER: GhUser = {
  login: USERNAME,
  avatar_url: `https://avatars.githubusercontent.com/u/190569687?v=4`,
  html_url: `https://github.com/${USERNAME}`,
  name: null,
  bio: null,
  public_repos: 2,
  followers: 1,
  following: 1,
  created_at: "2024-12-04T04:45:15Z",
};

export async function getUser(): Promise<GhUser> {
  return (await gh<GhUser>(`/users/${USERNAME}`)) ?? FALLBACK_USER;
}

export async function getRepos(): Promise<GhRepo[]> {
  return (
    (await gh<GhRepo[]>(`/users/${USERNAME}/repos?per_page=100&sort=updated`)) ?? []
  );
}

export type FeaturedProject = {
  owner: string;
  name: string;
  /** GitHub の description より優先して表示する */
  description: string;
  /** チーム開発での自分の担当 */
  role?: string[];
  stack: string[];
};

/** PROJECTS に載せるリポジトリ。チーム開発を先頭に、それぞれこの順で表示する */
const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    owner: "OhmuraYuta",
    name: "team-d",
    description:
      "授業で架空の企業「フロンティア精機」から依頼を受け、ウォーターフォール開発で制作している社内向け Web システム。" +
      "社員情報の一元管理・社員検索・座席フロア表示・サンクスメッセージ送信の機能を提供します。",
    role: [
      "開発環境の構築とコーディングルールの作成",
      "フロントエンド基盤の実装",
      "ログイン画面・トップ画面の実装（Figma のデザインに準拠）",
      "共通レイアウト（サイドバー / ハンバーガーメニュー）の実装",
    ],
    stack: ["Next.js", "TypeScript", "Tailwind CSS", "PostgreSQL", "Docker"],
  },
  {
    owner: USERNAME,
    name: "seichi-map",
    description:
      "ノベルゲーム・ノベルゲーム原作アニメの聖地を、地図上で検索・閲覧・投稿できる Web アプリ。" +
      "一般利用者の投稿は管理者の承認後に公開され、信頼性ラベル付きで表示されます。",
    stack: [
      "Next.js",
      "TypeScript",
      "Tailwind CSS",
      "Java",
      "Spring Boot",
      "PostgreSQL",
      "Docker",
    ],
  },
  {
    owner: USERNAME,
    name: "valorant-tracker",
    description:
      "Riot ID から VALORANT の戦績・ランクを検索できる Web アプリ。" +
      "React の授業課題として、外部 API 連携を題材に制作しました。",
    stack: ["Next.js", "React", "TypeScript", "HenrikDev API"],
  },
  {
    owner: "junpei-chan",
    name: "rizap-app",
    description:
      "Next.js のフロントエンドと Laravel の API で構成したチーム開発の Web アプリ。" +
      "家事の開始・終了の記録、カレンダー表示、食事頻度の登録などの機能があります。",
    role: [
      "ルーム作成 API の実装",
      "食事頻度の登録 API の実装",
      "カレンダー・家事 API の不具合修正と Feature テストの作成",
    ],
    stack: ["Laravel", "PHP", "Next.js", "TypeScript", "Docker"],
  },
];

export type ProjectRepo = GhRepo & {
  project: FeaturedProject;
  /** 自分以外がオーナーのリポジトリ */
  team: boolean;
};

export async function getProjects(): Promise<ProjectRepo[]> {
  const repos = await Promise.all(
    FEATURED_PROJECTS.map(async (project) => {
      const repo = await gh<GhRepo>(`/repos/${project.owner}/${project.name}`);
      return repo
        ? { ...repo, project, team: project.owner !== USERNAME }
        : null;
    })
  );
  return repos
    .filter((r): r is ProjectRepo => r !== null)
    .sort((a, b) => Number(b.team) - Number(a.team));
}

export async function getEvents(): Promise<GhEvent[]> {
  return (
    (await gh<GhEvent[]>(`/users/${USERNAME}/events/public?per_page=100`)) ?? []
  );
}

/** リポジトリ横断で言語ごとのバイト数を集計する */
export async function getLanguageTotals(
  repos: GhRepo[]
): Promise<Record<string, number>> {
  const totals: Record<string, number> = {};
  await Promise.all(
    repos.map(async (repo) => {
      const langs = await gh<Record<string, number>>(
        `/repos/${USERNAME}/${repo.name}/languages`
      );
      if (!langs) return;
      for (const [lang, bytes] of Object.entries(langs)) {
        totals[lang] = (totals[lang] ?? 0) + bytes;
      }
    })
  );
  return totals;
}

export const LANGUAGE_COLORS: Record<string, string> = {
  Blade: "#f7523f",
  PHP: "#4F5D95",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
  SCSS: "#c6538c",
  Python: "#3572A5",
  Ruby: "#701516",
  Go: "#00ADD8",
  Rust: "#dea584",
  Shell: "#89e051",
  Dockerfile: "#384d54",
  Vue: "#41b883",
};

export function languageColor(lang: string | null): string {
  if (!lang) return "#6b7280";
  return LANGUAGE_COLORS[lang] ?? "#8b949e";
}

export type PlayerStats = {
  level: number;
  xp: number;
  xpIntoLevel: number;
  xpForNext: number;
  ageDays: number;
};

/** アカウント歴・リポジトリ数などから遊びの「プレイヤーレベル」を算出する */
export function calcPlayerStats(user: GhUser, repos: GhRepo[]): PlayerStats {
  const ageDays = Math.max(
    1,
    Math.floor((Date.now() - new Date(user.created_at).getTime()) / 86400000)
  );
  const sizeKb = repos.reduce((sum, r) => sum + r.size, 0);
  const stars = repos.reduce((sum, r) => sum + r.stargazers_count, 0);
  const xp =
    repos.length * 150 +
    user.followers * 80 +
    stars * 200 +
    Math.floor(ageDays * 1.5) +
    Math.floor(sizeKb / 4);

  // レベル n 到達に必要な累計XP = 100 * n^2
  const level = Math.max(1, Math.floor(Math.sqrt(xp / 100)));
  const currentFloor = 100 * level * level;
  const nextFloor = 100 * (level + 1) * (level + 1);
  return {
    level,
    xp,
    xpIntoLevel: xp - currentFloor,
    xpForNext: nextFloor - currentFloor,
    ageDays,
  };
}

export function formatDateJa(iso: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    year: "numeric",
    month: "short",
    day: "numeric",
    timeZone: "Asia/Tokyo",
  }).format(new Date(iso));
}

export function formatDateTimeJa(iso: string): string {
  return new Intl.DateTimeFormat("ja-JP", {
    month: "numeric",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
    timeZone: "Asia/Tokyo",
  }).format(new Date(iso));
}
