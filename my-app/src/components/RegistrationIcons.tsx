import type { RegistrationAudience } from "@/lib/conference";

const flagClassName = "h-3.5 w-5 shrink-0 rounded-[2px] ring-1 ring-slate-900/10";

function ThaiFlagIcon() {
  return (
    <svg className={flagClassName} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#A51931" />
      <rect y="3.33" width="30" height="13.34" fill="#F4F5F8" />
      <rect y="6.67" width="30" height="6.66" fill="#2D2A4A" />
    </svg>
  );
}

function IndonesiaFlagIcon() {
  return (
    <svg className={flagClassName} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#CE1126" />
      <rect y="10" width="30" height="10" fill="#FFFFFF" />
    </svg>
  );
}

function TaiwanFlagIcon() {
  return (
    <svg className={flagClassName} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#FE0000" />
      <rect width="15" height="10" fill="#000095" />
      {/* 12-ray white sun */}
      <path
        fill="#FFFFFF"
        d="M10.9 5 L9.53 5.54 L10.44 6.7 L8.99 6.49 L9.2 7.94 L8.04 7.03 L7.5 8.4 L6.96 7.03 L5.8 7.94 L6.01 6.49 L4.56 6.7 L5.47 5.54 L4.1 5 L5.47 4.46 L4.56 3.3 L6.01 3.51 L5.8 2.06 L6.96 2.97 L7.5 1.6 L8.04 2.97 L9.2 2.06 L8.99 3.51 L10.44 3.3 L9.53 4.46 Z"
      />
    </svg>
  );
}

function VietnamFlagIcon() {
  return (
    <svg className={flagClassName} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#DA251D" />
      {/* Yellow five-pointed star */}
      <path
        fill="#FFCD00"
        d="M15 4 L16.41 8.06 L20.71 8.15 L17.28 10.74 L18.53 14.85 L15 12.4 L11.47 14.85 L12.72 10.74 L9.29 8.15 L13.59 8.06 Z"
      />
    </svg>
  );
}

function CambodiaFlagIcon() {
  return (
    <svg className={flagClassName} viewBox="0 0 30 20" aria-hidden="true">
      <rect width="30" height="20" fill="#032EA1" />
      <rect y="5" width="30" height="10" fill="#E00025" />
      {/* Stylized white Angkor Wat silhouette */}
      <g fill="#FFFFFF">
        <rect x="8.8" y="13.7" width="12.4" height="1.2" />
        <rect x="9.8" y="11.5" width="2.8" height="3.3" />
        <rect x="10.4" y="9.6" width="1.6" height="1.9" />
        <path d="M11.2 7.4 L11.9 9.6 L10.5 9.6 Z" />
        <rect x="17.4" y="11.5" width="2.8" height="3.3" />
        <rect x="18" y="9.6" width="1.6" height="1.9" />
        <path d="M18.8 7.4 L19.5 9.6 L18.1 9.6 Z" />
        <rect x="13.3" y="10.2" width="3.4" height="4.6" />
        <rect x="14" y="7.9" width="2" height="2.3" />
        <path d="M15 5.9 L15.9 7.9 L14.1 7.9 Z" />
      </g>
    </svg>
  );
}

function GlobeIcon() {
  return (
    <svg className="h-4 w-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
      {/* Ocean */}
      <circle cx="12" cy="12" r="9.5" fill="#1D4ED8" />
      {/* Continents */}
      <g fill="#4ADE80">
        <path d="M8.9 3.9C10.2 3.4 11.4 4 11.7 5C11.9 5.9 11 6.6 10.2 6.9C9.6 7.1 9.3 7.9 9.5 8.7C9.7 9.6 9.5 10.5 8.8 11.1C8.1 11.7 7.6 12.7 7.7 13.8C7.8 15.1 8.5 16.3 9.2 17.3C9.9 18.2 10.1 19.5 9.4 20.1C8.7 20.7 7.5 20.4 7.1 19.5C6.4 18.1 5.8 16.3 5.8 14.4C5.8 13 5.2 11.8 4.6 10.4C4 9 4.2 7.2 5.4 6.2C6.5 5.3 7.8 4.4 8.9 3.9Z" />
        <path d="M13.9 4.6C14.6 4.1 15.5 4.4 15.9 5.1C16.4 5.9 17.3 6.2 17.9 6.9C18.5 7.7 18.6 9 18 9.9C17.4 10.8 16.9 12.1 16.3 13.3C15.8 14.4 15.3 15.8 14.4 16.3C13.6 16.8 12.9 16 13 15.1C13.1 13.9 13.5 12.8 13.3 11.6C13.1 10.5 13.4 9.3 13.5 8.2C13.6 7 13.1 5.2 13.9 4.6Z" />
        <path d="M16.6 3.9C17.5 3.6 18.2 4.3 18.7 5.6C19 6.6 18.9 7.5 18.2 8.1C17.6 8.7 17.7 9.6 17 10.3C16.3 11 15.3 10.8 15 9.9C14.7 9.1 15.3 8.3 15.6 7.5C15.9 6.7 16.1 5.8 16 5C15.9 4.4 16.1 4.1 16.6 3.9Z" />
      </g>
    </svg>
  );
}

export default function RegistrationIcon({
  audience,
}: {
  audience: RegistrationAudience;
}) {
  switch (audience) {
    case "thailand":
      return <ThaiFlagIcon />;
    case "indonesia":
      return <IndonesiaFlagIcon />;
    case "taiwan":
      return <TaiwanFlagIcon />;
    case "vietnam":
      return <VietnamFlagIcon />;
    case "cambodia":
      return <CambodiaFlagIcon />;
    case "other":
      return <GlobeIcon />;
  }
}
