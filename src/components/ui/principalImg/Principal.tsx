import { RiVerifiedBadgeFill } from "react-icons/ri";
import useGithubData from "../../../services/github";
import { RepoCountSkeleton } from "../skeleton/RepoCountSkeleton";

type StatProps = {
  label: string;
  value: number;
  loading: boolean;
  error: string | null;
  className?: string;
};

function Stat({ label, value, loading, error, className = "" }: StatProps) {
  return (
    <div className={`flex w-20 flex-col items-center gap-1 ${className}`}>
      {loading ? (
        <RepoCountSkeleton />
      ) : (
        <span
          className="text-xl font-semibold tabular-nums text-fg"
          title={error ? "Métricas no disponibles" : undefined}
        >
          {error ? "—" : value}
        </span>
      )}
      <span className="text-xs font-medium text-faint">{label}</span>
    </div>
  );
}

export default function Principal() {
  const { repoCount, commitCount, loading, error } =
    useGithubData("tomigonzalez");

  return (
    <header className="relative z-10 flex flex-col items-center px-5 text-center sm:px-8">
      <div className="-mt-12 flex w-full items-end justify-center gap-6 sm:-mt-16 sm:gap-12">
        <Stat
          label="Repositorios"
          value={repoCount}
          loading={loading}
          error={error}
          className="hidden sm:flex"
        />

        <div className="relative shrink-0">
          <div
            className="absolute -inset-4 rounded-[2.25rem] bg-accent/15 blur-2xl"
            aria-hidden="true"
          />
          <div
            className="absolute -right-3 -top-2 h-10 w-10 rounded-full bg-[#e7c77a]/10 blur-xl"
            aria-hidden="true"
          />
          <div className="relative h-28 w-28 overflow-hidden rounded-[1.75rem] border border-line-strong bg-surface-2 shadow-glow sm:h-32 sm:w-32">
            <img
              src="/este.png"
              alt="Retrato de Tomás González"
              className="h-full w-full object-cover"
            />
          </div>
          <span
            className="pointer-events-none absolute -right-2 -top-3 text-[#f0d37a] drop-shadow-[0_0_10px_rgba(240,211,122,0.45)]"
            aria-hidden="true"
          >
            <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2l1.9 5.3L19.5 9l-5.6 1.7L12 16l-1.9-5.3L4.5 9l5.6-1.7L12 2z" />
            </svg>
          </span>
          <span
            className="pointer-events-none absolute -right-5 top-2 text-[#e86a6a] drop-shadow-[0_0_8px_rgba(232,106,106,0.35)]"
            aria-hidden="true"
          >
            <svg width="9" height="9" viewBox="0 0 10 10" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <circle cx="5" cy="5" r="4.5" />
            </svg>
          </span>
          <span
            className="pointer-events-none absolute -left-3 -bottom-1 text-[#6fcb8f] drop-shadow-[0_0_8px_rgba(111,203,143,0.3)]"
            aria-hidden="true"
          >
            <svg width="12" height="12" viewBox="0 0 24 24" fill="currentColor" xmlns="http://www.w3.org/2000/svg">
              <path d="M12 2l1.8 5.2L19 9l-5.2 1.8L12 16l-1.8-5.2L5 9l5.2-1.8L12 2z" />
            </svg>
          </span>
        </div>

        <Stat
          label="Commits"
          value={commitCount}
          loading={loading}
          error={error}
          className="hidden sm:flex"
        />
      </div>

      <div className="mt-5 flex flex-col items-center">
        <div className="flex items-center gap-2">
          <h1 className="font-display text-[2rem] leading-[0.95] tracking-tightest text-fg sm:text-[2.7rem]">
            Tomás González
          </h1>
          <RiVerifiedBadgeFill
            className="text-lg text-accent"
            role="img"
            aria-label="Perfil verificado"
          />
        </div>
        <p className="mt-2 text-sm font-medium text-muted">
          Desarrollador front-end · Full-stack
        </p>
        <p className="mt-2 inline-flex items-center gap-2 rounded-full border border-[#d6a85a]/20 bg-[#d6a85a]/[0.06] px-3 py-1 text-[0.72rem] font-medium tracking-[0.04em] text-[#efcf7a]">
          <span aria-hidden="true" className="text-[#6fcb8f]">✦</span>
          Felices fiestas
          <span aria-hidden="true" className="text-[#e86a6a]">✦</span>
        </p>
      </div>

      <div className="mt-4 flex items-center gap-5 sm:hidden">
        <Stat
          label="Repositorios"
          value={repoCount}
          loading={loading}
          error={error}
        />
        <span className="h-8 w-px bg-line" aria-hidden="true" />
        <Stat
          label="Commits"
          value={commitCount}
          loading={loading}
          error={error}
        />
      </div>
    </header>
  );
}
