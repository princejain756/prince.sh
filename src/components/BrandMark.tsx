import {
  siApache,
  siApachekafka,
  siApple,
  siBosch,
  siDevdotto,
  siDocker,
  siElevenlabs,
  siFastapi,
  siGithub,
  siInstagram,
  siMedium,
  siNextdotjs,
  siNpm,
  siPostgresql,
  siPython,
  siReact,
  siRedis,
  siRust,
  siSqlalchemy,
  siSubstack,
  siTypescript,
  siUpwork,
  siX,
  siYoutube,
} from "simple-icons";

export type BrandId =
  | "github"
  | "linkedin"
  | "instagram"
  | "youtube"
  | "npm"
  | "apple"
  | "upwork"
  | "x"
  | "medium"
  | "devto"
  | "substack"
  | "elevenlabs"
  | "apache"
  | "kafka"
  | "sqlalchemy"
  | "bosch"
  | "react"
  | "nextjs"
  | "typescript"
  | "python"
  | "rust"
  | "postgresql"
  | "redis"
  | "docker"
  | "fastapi"
  | "adelev8"
  | "biggbounce"
  | "mytoytree"
  | "fastrackkarting"
  | "livetree"
  | "quantiti"
  | "sarojjain"
  | "maninfini"
  | "meghdoot"
  | "mercor"
  | "micro1"
  | "agensi"
  | "condense"
  | "wipro"
  | "scaler"
  | "jain-university"
  | "ait"
  | "arize"
  | "litellm"
  | "lancedb"
  | "tokio"
  | "agno"
  | "credence-wire"
  | "bmw"
  | "charlotte-tilbury"
  | "splifesciences"
  | "trusser"
  | "mit"
  | "stonesgallery"
  | "decisioniq"
  | "jayraj"
  | "mulveer"
  | "2thewall"
  | "amazon";

interface SimpleIconDef {
  title: string;
  path: string;
  hex: string;
}

const SIMPLE_ICONS: Partial<Record<BrandId, SimpleIconDef>> = {
  github: siGithub,
  instagram: siInstagram,
  youtube: siYoutube,
  npm: siNpm,
  apple: siApple,
  upwork: siUpwork,
  x: siX,
  medium: siMedium,
  devto: siDevdotto,
  substack: siSubstack,
  elevenlabs: siElevenlabs,
  apache: siApache,
  kafka: siApachekafka,
  sqlalchemy: siSqlalchemy,
  bosch: siBosch,
  react: siReact,
  nextjs: siNextdotjs,
  typescript: siTypescript,
  python: siPython,
  rust: siRust,
  postgresql: siPostgresql,
  redis: siRedis,
  docker: siDocker,
  fastapi: siFastapi,
};

const RASTER_LOGOS: Partial<
  Record<BrandId, { src: string; alt: string; padded?: boolean; darkTile?: boolean }>
> = {
  linkedin: { src: "/logos/linkedin.svg", alt: "LinkedIn", padded: false },
  adelev8: { src: "/clients/adelev8.webp", alt: "Adelev8", padded: true },
  biggbounce: { src: "/clients/biggbounce.webp", alt: "Bigg Bounce", padded: false },
  mytoytree: { src: "/clients/mytoytree.webp", alt: "MyToyTree", padded: true },
  fastrackkarting: { src: "/clients/fastrackkarting.webp", alt: "Fastrack Karting", padded: false },
  livetree: { src: "/clients/livetree.webp", alt: "Livetree", padded: true },
  quantiti: { src: "/clients/quantiti.webp", alt: "Quantiti", padded: true },
  sarojjain: { src: "/clients/sarojjain.webp", alt: "Saroj Jain", padded: true, darkTile: true },
  maninfini: { src: "/clients/maninfini.webp", alt: "Maninfini Automation", padded: true },
  meghdoot: { src: "/clients/meghdoot.webp", alt: "Meghdoot Textiles", padded: true },
  mercor: { src: "/logos/mercor.webp", alt: "Mercor", padded: false },
  micro1: { src: "/logos/micro1.webp", alt: "micro1", padded: false },
  agensi: { src: "/logos/agensi.svg", alt: "Agensi", padded: true },
  condense: { src: "/logos/condense.webp", alt: "Zeliot Condense", padded: true },
  wipro: { src: "/logos/wipro.webp", alt: "Wipro", padded: true },
  scaler: { src: "/logos/scaler.webp", alt: "Scaler", padded: false },
  "jain-university": { src: "/logos/jain-university.webp", alt: "Jain University", padded: true },
  ait: { src: "/logos/ait.webp", alt: "AIT Thailand", padded: true },
  arize: { src: "/logos/arize.webp", alt: "Arize AI", padded: false },
  litellm: { src: "/logos/litellm.webp", alt: "LiteLLM", padded: true },
  lancedb: { src: "/logos/lancedb.webp", alt: "LanceDB", padded: true },
  tokio: { src: "/logos/tokio.webp", alt: "Tokio", padded: true },
  agno: { src: "/logos/agno.webp", alt: "Agno", padded: false },
  "credence-wire": { src: "/press/credence-wire-logo.webp", alt: "Credence Wire", padded: true },
  bmw: { src: "/clients/bmw-adelev8.webp", alt: "BMW KUN Exclusive", padded: true },
  "charlotte-tilbury": { src: "/clients/charlotte-tilbury.webp", alt: "Charlotte Tilbury", padded: true },
  splifesciences: { src: "/clients/splifesciences.webp", alt: "SP Life Sciences", padded: true },
  trusser: { src: "/clients/trusser.webp", alt: "Trusser", padded: true },
  mit: { src: "/clients/mit.webp", alt: "MIT", padded: true },
  stonesgallery: { src: "/clients/stonesgallery.webp", alt: "Stones Gallery", padded: true, darkTile: true },
  decisioniq: { src: "/clients/decisioniq.webp", alt: "DecisionIQ", padded: true },
  jayraj: { src: "/clients/jayraj.webp", alt: "Jayraj Fire", padded: true },
  mulveer: { src: "/clients/mulveer.webp", alt: "Mulveer Jewellers", padded: true, darkTile: true },
  "2thewall": { src: "/clients/2thewall.svg", alt: "The Wall Records", padded: true },
};

interface BrandMarkProps {
  id: BrandId;
  size?: number;
  branded?: boolean;
  framed?: boolean;
  className?: string;
}

/**
 * Renders an official vector or crisp local raster logo for a platform, client,
 * employer, certification issuer, or upstream OSS project.
 */
export function BrandMark({
  id,
  size = 18,
  branded = false,
  framed = false,
  className = "",
}: BrandMarkProps) {
  const raster = RASTER_LOGOS[id];
  if (raster) {
    if (framed) {
      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-[6px] border ${
            raster.darkTile
              ? "border-[#2A344B] bg-[#141B2D]"
              : "border-line/80 bg-white"
          } ${raster.padded ? "p-0.5" : ""} ${className}`}
          style={{ width: size, height: size }}
        >
          <img
            src={raster.src}
            alt=""
            aria-hidden="true"
            width={size}
            height={size}
            loading="eager"
            decoding="sync"
            className="h-full w-full object-contain"
          />
        </span>
      );
    }
    return (
      <img
        src={raster.src}
        alt=""
        aria-hidden="true"
        width={size}
        height={size}
        loading="eager"
        decoding="sync"
        className={`shrink-0 rounded-[4px] object-contain ${className}`}
        style={{ width: size, height: size }}
      />
    );
  }

  const icon = SIMPLE_ICONS[id];
  if (icon) {
    return (
      <svg
        role="img"
        aria-hidden="true"
        viewBox="0 0 24 24"
        width={size}
        height={size}
        className={`shrink-0 overflow-visible ${className}`}
        style={{ width: size, height: size, minWidth: size, minHeight: size }}
        fill={branded ? `#${icon.hex}` : "currentColor"}
      >
        <path d={icon.path} />
      </svg>
    );
  }

  // Amazon KDP wordmark / smile mark fallback rendered cleanly with SVG text? No hand-drawn icons:
  // use book-open or Kindle clean label mark via monochrome box if amazon isn't in simple-icons v16.
  if (id === "amazon") {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-[4px] border border-line bg-subtle font-mono text-[10px] font-semibold uppercase tracking-tight text-ink ${className}`}
        style={{ width: size, height: size }}
      >
        KDP
      </span>
    );
  }

  return null;
}
