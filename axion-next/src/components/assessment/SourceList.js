import { CAREER_SOURCES, CONTENT_STATUS, SOURCES } from "@/data/sources";

// Shows where a career description comes from, or says plainly that no source is attached yet.
export default function SourceList({ careerId }) {
  const links = CAREER_SOURCES[careerId] ?? [];

  return (
    <>
      <h4>Sources</h4>
      {links.length === 0 ? (
        <p className="axa-muted">
          Source pending: this description has not yet been checked against an official source.
        </p>
      ) : (
        <ul className="axa-sources">
          {links.map(({ sourceId, match }) => {
            const s = SOURCES.find((x) => x.id === sourceId);
            if (!s) return null;
            return (
              <li key={sourceId}>
                <a href={s.url} target="_blank" rel="noopener noreferrer">
                  {s.title}
                </a>
                <span className="axa-muted">
                  {s.publisher} · {s.geography} · accessed {s.accessedAt}
                  {match === "closest" ? " · closest official occupation, not an exact match" : ""}
                </span>
                {match === "closest" && <span className="axa-muted">{s.limitations}</span>}
              </li>
            );
          })}
        </ul>
      )}
      <p className="axa-muted axa-draft">{CONTENT_STATUS}</p>
    </>
  );
}
