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
  siGoogle,
  siGoogleads,
  siGoogleanalytics,
  siHuggingface,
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
  | "amazon"
  | "google"
  | "googleads"
  | "googleanalytics"
  | "huggingface"
  | "microsoft"
  | "harvard-cs50";

interface SimpleIconDef {
  title: string;
  path: string;
  hex: string;
}

interface RasterLogoDef {
  src: string;
  alt: string;
  aspect: "square" | "wide";
  padded?: boolean;
  darkTile?: boolean;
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
  google: siGoogle,
  googleads: siGoogleads,
  googleanalytics: siGoogleanalytics,
  huggingface: siHuggingface,
};

const RASTER_LOGOS: Partial<Record<BrandId, RasterLogoDef>> = {
  linkedin: { src: "/logos/linkedin.svg", alt: "LinkedIn", aspect: "square", padded: false },
  adelev8: { src: "/clients/adelev8.webp", alt: "Adelev8", aspect: "wide", padded: true },
  biggbounce: { src: "/clients/biggbounce.webp", alt: "Bigg Bounce", aspect: "square", padded: false },
  mytoytree: { src: "/clients/mytoytree.webp", alt: "MyToyTree", aspect: "wide", padded: true },
  fastrackkarting: { src: "/clients/fastrackkarting.webp", alt: "Fastrack Karting", aspect: "wide", padded: true },
  livetree: { src: "/clients/livetree.webp", alt: "Livetree", aspect: "square", padded: true },
  quantiti: { src: "/clients/quantiti.webp", alt: "Quantiti", aspect: "wide", padded: true, darkTile: true },
  sarojjain: { src: "/clients/sarojjain.webp", alt: "Saroj Jain", aspect: "wide", padded: true, darkTile: true },
  maninfini: { src: "/clients/maninfini.webp", alt: "Maninfini Automation", aspect: "wide", padded: true },
  meghdoot: { src: "/clients/meghdoot.webp", alt: "Meghdoot Textiles", aspect: "wide", padded: false },
  mercor: { src: "/logos/mercor.webp", alt: "Mercor", aspect: "square", padded: false },
  micro1: { src: "/logos/micro1.webp", alt: "micro1", aspect: "square", padded: false },
  microsoft: { src: "/logos/microsoft.webp", alt: "Microsoft", aspect: "square", padded: true },
  "harvard-cs50": { src: "/logos/harvard-cs50.webp", alt: "HarvardX CS50", aspect: "square", padded: true },
  agensi: { src: "/logos/agensi.svg", alt: "Agensi", aspect: "square", padded: true },
  condense: { src: "/logos/condense.webp", alt: "Zeliot Condense", aspect: "square", padded: true },
  wipro: { src: "/logos/wipro.webp", alt: "Wipro", aspect: "square", padded: true },
  scaler: { src: "/logos/scaler.webp", alt: "Scaler", aspect: "square", padded: false },
  "jain-university": { src: "/logos/jain-university.webp", alt: "Jain University", aspect: "square", padded: true },
  ait: { src: "/logos/ait.webp", alt: "AIT Thailand", aspect: "square", padded: true },
  arize: { src: "/logos/arize.webp", alt: "Arize AI", aspect: "square", padded: false },
  litellm: { src: "/logos/litellm.webp", alt: "LiteLLM", aspect: "square", padded: true },
  lancedb: { src: "/logos/lancedb.webp", alt: "LanceDB", aspect: "square", padded: true },
  tokio: { src: "/logos/tokio.webp", alt: "Tokio", aspect: "square", padded: true },
  agno: { src: "/logos/agno.webp", alt: "Agno", aspect: "square", padded: false },
  "credence-wire": { src: "/press/credence-wire-logo.webp", alt: "Credence Wire", aspect: "square", padded: true },
  bmw: { src: "/clients/bmw-adelev8.webp", alt: "BMW KUN Exclusive", aspect: "square", padded: true },
  "charlotte-tilbury": { src: "/clients/charlotte-tilbury.webp", alt: "Charlotte Tilbury", aspect: "wide", padded: true },
  splifesciences: { src: "/clients/splifesciences.webp", alt: "SP Life Sciences", aspect: "square", padded: true },
  trusser: { src: "/clients/trusser.webp", alt: "Trusser", aspect: "wide", padded: true },
  mit: { src: "/clients/mit.webp", alt: "MIT", aspect: "wide", padded: true },
  stonesgallery: { src: "/clients/stonesgallery.webp", alt: "Stones Gallery", aspect: "wide", padded: true, darkTile: true },
  decisioniq: { src: "/clients/decisioniq.webp", alt: "DecisionIQ", aspect: "wide", padded: true },
  jayraj: { src: "/clients/jayraj.webp", alt: "Jayraj Fire", aspect: "wide", padded: true },
  mulveer: { src: "/clients/mulveer.webp", alt: "Mulveer Jewellers", aspect: "wide", padded: true, darkTile: true },
  "2thewall": { src: "/clients/2thewall.svg", alt: "The Wall Records", aspect: "square", padded: true },
};

interface BrandMarkProps {
  id: BrandId;
  size?: number;
  branded?: boolean;
  framed?: boolean;
  className?: string;
}

/**
 * Renders an official vector mark or crisp local raster logo with aspect-preserving
 * pill plates for horizontal wordmarks so wide marks are never crushed into tiny squares.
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
      const tileTone = raster.darkTile
        ? "border-white/15 bg-[#0F1117]"
        : "border-black/10 bg-white dark:border-white/15";

      if (raster.aspect === "wide") {
        const pillHeight = Math.max(30, size);
        const pillMaxWidth = size >= 34 ? 168 : 144;
        const innerPad = raster.padded ? "px-2.5 py-1" : "px-2 py-0.5";
        return (
          <span
            className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border ${innerPad} ${tileTone} ${className}`}
            style={{ height: pillHeight, maxWidth: pillMaxWidth }}
          >
            <img
              src={raster.src}
              alt=""
              aria-hidden="true"
              loading="eager"
              decoding="sync"
              className="h-full w-auto object-contain"
              style={{ maxWidth: pillMaxWidth - 18 }}
            />
          </span>
        );
      }

      return (
        <span
          className={`inline-flex shrink-0 items-center justify-center overflow-hidden rounded-lg border ${tileTone} ${
            raster.padded ? "p-1" : ""
          } ${className}`}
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

    if (raster.aspect === "wide") {
      return (
        <img
          src={raster.src}
          alt=""
          aria-hidden="true"
          loading="eager"
          decoding="sync"
          className={`shrink-0 rounded object-contain ${className}`}
          style={{ height: size, width: "auto", maxWidth: 120 }}
        />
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

  if (id === "amazon") {
    return (
      <span
        aria-hidden="true"
        className={`inline-flex shrink-0 items-center justify-center rounded-md border border-line bg-subtle px-1.5 font-mono text-[10px] font-semibold uppercase tracking-tight text-ink ${className}`}
        style={{ height: size, minWidth: size }}
      >
        KDP
      </span>
    );
  }

  return null;
}
