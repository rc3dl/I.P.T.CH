import { useId } from "react";

type PatchArtworkProps = {
  id: string;
  kind: "personal" | "academic";
};

const line = {
  fill: "none",
  stroke: "currentColor",
  strokeWidth: 4,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const
};

function PersonalMark({ id }: { id: string }) {
  switch (id) {
    case "personal-01":
      return <g {...line}><path d="M25 78C16 55 19 34 35 17M75 78C84 55 81 34 65 17"/><path d="M23 61l-13-5 4 15M27 45L14 36l2 16M34 30L24 18l-2 15M77 61l13-5-4 15M73 45l13-9-2 16M66 30l10-12 2 15"/><path d="M39 80h22"/></g>;
    case "personal-02":
      return <g {...line}><path d="M50 8l10 27 29 1-22 18 8 28-25-16-25 16 8-28-22-18 29-1z"/><circle cx="50" cy="50" r="8"/></g>;
    case "personal-03":
      return <g {...line}><path d="M42 10h16l3 11 10 4 9-6 11 11-6 10 4 10 11 4v16l-11 3-4 10 6 9-11 11-9-6-10 4-3 11H42l-3-11-10-4-9 6-11-11 6-9-4-10-11-3V52l11-4 4-10-6-10 11-11 9 6 10-4z" transform="translate(0 -4) scale(1 .92)"/><circle cx="50" cy="50" r="17"/></g>;
    case "personal-04":
      return <g {...line}><path d="M14 22c13-6 25-4 36 4 11-8 23-10 36-4v58c-13-6-25-4-36 4-11-8-23-10-36-4z"/><path d="M50 26v58M23 34c8-2 14-1 20 3M23 46c8-2 14-1 20 3M60 37c6-4 12-5 18-3M60 49c6-4 12-5 18-3"/></g>;
    case "personal-05":
      return <g {...line}><ellipse cx="50" cy="50" rx="39" ry="15"/><ellipse cx="50" cy="50" rx="39" ry="15" transform="rotate(60 50 50)"/><ellipse cx="50" cy="50" rx="39" ry="15" transform="rotate(120 50 50)"/><circle cx="50" cy="50" r="7" fill="currentColor"/></g>;
    case "personal-06":
      return <g {...line}><path d="M62 19a23 23 0 0 0-28 28L13 68a9 9 0 0 0 13 13l21-21a23 23 0 0 0 28-28L61 49 50 38z"/><path d="M17 75l8 8"/></g>;
    case "personal-07":
      return <g {...line}><circle cx="50" cy="53" r="18"/><circle cx="50" cy="53" r="7"/><path d="M31 43L12 27l5 22 14 9M69 43l19-16-5 22-14 9M31 63L12 79l5-22 14-4M69 63l19 16-5-22-14-4"/><path d="M50 35V18M50 71v12"/></g>;
    case "personal-08":
      return <g {...line}><path d="M25 15l26 26M18 22l16-16 18 18-16 16zM47 43l-7 7 26 26a9 9 0 0 0 13-13L53 37z"/><path d="M63 69l8-8"/></g>;
    case "personal-09":
      return <g {...line}><circle cx="50" cy="50" r="37"/><circle cx="50" cy="50" r="28"/><path d="M57 43L74 25 55 61 26 76z"/><path d="M50 8v10M50 82v10M8 50h10M82 50h10"/></g>;
    case "personal-10":
      return <g {...line}><path d="M50 7c-5 14-18 21-18 36a18 18 0 0 0 36 0C68 28 55 20 50 7z"/><path d="M50 33c-2 8-10 11-10 20a10 10 0 0 0 20 0c0-9-8-12-10-20z"/><path d="M34 67h32l-5 9H39zM41 76v12h18V76M30 90h40"/></g>;
    default:
      return <path {...line} d="M50 12l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z"/>;
  }
}

function AcademicMark({ id }: { id: string }) {
  switch (id) {
    case "electronica":
      return <g {...line}><path d="M14 25h26v18h20V25h26M14 75h20V57h32v18h20"/><circle cx="14" cy="25" r="5"/><circle cx="86" cy="25" r="5"/><circle cx="14" cy="75" r="5"/><circle cx="86" cy="75" r="5"/><path d="M44 50l8-12-1 13 10-3-12 18 1-13z"/></g>;
    case "tecnologia-mecanica":
      return <g {...line}><circle cx="50" cy="50" r="27"/><circle cx="50" cy="50" r="10"/><path d="M44 8h12l3 13 10 4 10-7 9 9-7 10 4 10 13 3v12l-13 3-4 10 7 10-9 9-10-7-10 4-3 13H44l-3-13-10-4-10 7-9-9 7-10-4-10-13-3V50l13-3 4-10-7-10 9-9 10 7 10-4z" transform="translate(6 0) scale(.88)"/></g>;
    case "refrigeracion":
      return <g {...line}><path d="M50 10v80M15 30l70 40M15 70l70-40M50 10l-8 11M50 10l8 11M50 90l-8-11M50 90l8-11M15 30l13 1M15 30l5 12M85 70l-13-1M85 70l-5-12M15 70l13-1M15 70l5-12M85 30l-13 1M85 30l-5 12"/></g>;
    case "maritimo":
      return <g {...line}><path d="M12 61c10-12 21-12 31 0s21 12 31 0 15-10 22-4M12 77c10-12 21-12 31 0s21 12 31 0 15-10 22-4"/><path d="M50 13v37M50 14l24 20H50M50 14L27 34h23"/><path d="M28 52h44"/></g>;
    case "informatica":
      return <g {...line}><rect x="13" y="17" width="74" height="52" rx="5"/><path d="M38 83h24M50 69v14M34 33l-9 9 9 9M66 33l9 9-9 9M56 31l-12 23"/></g>;
    default:
      return <path {...line} d="M50 12l12 26 28 4-20 20 5 28-25-14-25 14 5-28-20-20 28-4z"/>;
  }
}

const personalNames: Record<string, string> = {
  "personal-01": "Laurel", "personal-02": "Estrella", "personal-03": "Engranaje",
  "personal-04": "Libro", "personal-05": "Átomo", "personal-06": "Llave inglesa",
  "personal-07": "Rueda alada", "personal-08": "Martillo", "personal-09": "Compás",
  "personal-10": "Antorcha"
};
const academicNames: Record<string, string> = {
  electronica: "Electrónica", "tecnologia-mecanica": "Tecnología Mecánica",
  refrigeracion: "Refrigeración", maritimo: "Marítimo", informatica: "Informática"
};

export function PatchArtwork({ id, kind }: PatchArtworkProps) {
  const uniqueId = useId().replace(/:/g, "");
  const gradientId = "patch-gradient-" + uniqueId;
  const fabricId = "patch-fabric-" + uniqueId;
  const label = (kind === "personal" ? personalNames[id] : academicNames[id]) ?? "Motivo conceptual";
  const shield = kind === "academic"
    ? "M18 5H82L94 17V69Q50 97 6 69V17Z"
    : "M20 5H80Q94 5 94 20V67Q50 96 6 67V20Q6 5 20 5Z";
  return (
    <svg
      className="patch-symbol"
      viewBox="0 0 100 100"
      role="img"
      aria-label={(kind === "personal" ? "Motivo personal" : "Emblema académico") + " conceptual: " + label}
      data-artwork-kind={kind}
      data-artwork-id={id}
      focusable="false"
    >
      <defs>
        <linearGradient id={gradientId} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#23583d" />
          <stop offset=".52" stopColor="#103522" />
          <stop offset="1" stopColor="#071d13" />
        </linearGradient>
        <pattern id={fabricId} width="4" height="4" patternUnits="userSpaceOnUse">
          <path d="M0 0L4 4M4 0L0 4" stroke="#d6bd82" strokeWidth=".35" opacity=".2" />
        </pattern>
      </defs>
      <path className="patch-fabric-shadow" d={shield} transform="translate(0 2)" fill="#020a06" opacity=".65" />
      <path className="patch-fabric-base" d={shield} fill={"url(#" + gradientId + ")"} stroke="#c79b45" strokeWidth="3" />
      <path d={shield} fill={"url(#" + fabricId + ")"} />
      <path className="patch-stitch-line" d={kind === "academic" ? "M20 10H80L89 19V66Q50 91 11 66V19Z" : "M21 10H79Q89 10 89 21V64Q50 89 11 64V21Q11 10 21 10Z"} fill="none" stroke="#e4c77f" strokeWidth="1.4" strokeDasharray="2.2 2.8" opacity=".9" />
      <path d="M35 15H65" stroke="#e5c77b" strokeWidth="1.5" opacity=".8" />
      <circle cx="50" cy="15" r="2" fill="#e5c77b" />
      <g className="patch-embroidered-mark" transform="translate(14 14) scale(.72)" color="#f1cf78">
        {kind === "personal" ? <PersonalMark id={id} /> : <AcademicMark id={id} />}
      </g>
      <path d="M35 84H65" stroke="#e5c77b" strokeWidth="1.2" opacity=".65" />
      <circle cx="29" cy="84" r="1.5" fill="#e5c77b" />
      <circle cx="71" cy="84" r="1.5" fill="#e5c77b" />
    </svg>
  );
}
