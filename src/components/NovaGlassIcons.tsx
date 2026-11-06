import React from "react";

export function BrandLogoIcon({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="32" height="32" viewBox="0 0 32 32" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="glassGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="50%" stopColor="#818cf8" stopOpacity="0.8" />
          <stop offset="100%" stopColor="#06b6d4" stopOpacity="0.95" />
        </linearGradient>
        <linearGradient id="strokeGrad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#bae6fd" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      {/* Outer faceted glass diamond */}
      <rect x="5" y="5" width="22" height="22" rx="7" transform="rotate(45 16 16)" fill="url(#glassGrad)" fillOpacity="0.3" stroke="url(#strokeGrad)" strokeWidth="1.5" />
      {/* Inner sharp refraction prism */}
      <path d="M16 8L24 16L16 24L8 16Z" fill="url(#glassGrad)" fillOpacity="0.8" />
      <path d="M16 8L20 16L16 24L12 16Z" fill="#ffffff" fillOpacity="0.75" />
    </svg>
  );
}

export function HoloCubeSvg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="110" height="110" viewBox="0 0 120 120" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <linearGradient id="topFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.85" />
          <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.75" />
        </linearGradient>
        <linearGradient id="leftFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1e40af" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="rightFace" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#2563eb" stopOpacity="0.85" />
        </linearGradient>
        <linearGradient id="innerCore" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#38bdf8" />
        </linearGradient>
        <filter id="glowFilter" x="-20%" y="-20%" width="140%" height="140%">
          <feGaussianBlur stdDeviation="6" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Radiant ambient glow */}
      <circle cx="60" cy="60" r="32" fill="#38bdf8" opacity="0.35" filter="url(#glowFilter)" />

      {/* Top Face (Diamond) */}
      <polygon points="60,28 88,44 60,60 32,44" fill="url(#topFace)" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />

      {/* Left Face */}
      <polygon points="32,44 60,60 60,92 32,76" fill="url(#leftFace)" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />

      {/* Right Face */}
      <polygon points="60,60 88,44 88,76 60,92" fill="url(#rightFace)" stroke="#ffffff" strokeWidth="1.2" strokeLinejoin="round" />

      {/* Refraction Lines and Specular Caustic Highlights */}
      <line x1="60" y1="28" x2="60" y2="60" stroke="#ffffff" strokeWidth="1.5" strokeOpacity="0.9" />
      <polygon points="60,34 76,43 60,52 44,43" fill="#ffffff" fillOpacity="0.3" />
      <circle cx="60" cy="60" r="4" fill="url(#innerCore)" filter="url(#glowFilter)" />
    </svg>
  );
}

export function LiquidGlassSculptureSvg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="160" height="160" viewBox="0 0 160 160" fill="none" xmlns="http://www.w3.org/2000/svg">
      <defs>
        <radialGradient id="liquidGrad1" cx="35%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#bae6fd" stopOpacity="0.8" />
          <stop offset="65%" stopColor="#818cf8" stopOpacity="0.6" />
          <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.3" />
        </radialGradient>
        <linearGradient id="specularRim" x1="10%" y1="10%" x2="90%" y2="90%">
          <stop offset="0%" stopColor="#ffffff" stopOpacity="1" />
          <stop offset="40%" stopColor="#ffffff" stopOpacity="0.2" />
          <stop offset="80%" stopColor="#38bdf8" stopOpacity="0.8" />
        </linearGradient>
        <filter id="liquidGlow" x="-30%" y="-30%" width="160%" height="160%">
          <feGaussianBlur stdDeviation="8" result="blur" />
          <feComposite in="SourceGraphic" in2="blur" operator="over" />
        </filter>
      </defs>

      {/* Dynamic Liquid Glass Blob Shapes */}
      <path
        d="M80 18C115 18 142 42 142 78C142 118 112 142 76 142C38 142 18 114 18 78C18 38 45 18 80 18Z"
        fill="url(#liquidGrad1)"
        stroke="url(#specularRim)"
        strokeWidth="1.5"
        filter="url(#liquidGlow)"
        style={{ animation: "liquidPulse 8s ease-in-out infinite alternate" }}
      />
      
      {/* Inner crystal facets / caustics */}
      <path
        d="M60 40C85 30 115 50 120 75C125 105 100 125 75 120C50 115 40 85 45 65C48 50 50 45 60 40Z"
        fill="#ffffff"
        fillOpacity="0.45"
      />
      <ellipse cx="65" cy="55" rx="14" ry="8" transform="rotate(-25 65 55)" fill="#ffffff" fillOpacity="0.85" />
      <ellipse cx="105" cy="85" rx="8" ry="16" transform="rotate(30 105 85)" fill="#ffffff" fillOpacity="0.5" />
    </svg>
  );
}

export function QrCodeSvg({ className = "" }: { className?: string }) {
  return (
    <svg className={className} width="100%" height="100%" viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg">
      {/* Outer corner squares */}
      <rect x="4" y="4" width="26" height="26" rx="4" fill="#0f172a" />
      <rect x="8" y="8" width="18" height="18" rx="2" fill="#ffffff" />
      <rect x="12" y="12" width="10" height="10" rx="1" fill="#0f172a" />

      <rect x="70" y="4" width="26" height="26" rx="4" fill="#0f172a" />
      <rect x="74" y="8" width="18" height="18" rx="2" fill="#ffffff" />
      <rect x="78" y="12" width="10" height="10" rx="1" fill="#0f172a" />

      <rect x="4" y="70" width="26" height="26" rx="4" fill="#0f172a" />
      <rect x="8" y="74" width="18" height="18" rx="2" fill="#ffffff" />
      <rect x="12" y="78" width="10" height="10" rx="1" fill="#0f172a" />

      {/* Matrix data cells */}
      <rect x="36" y="8" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="46" y="8" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="56" y="8" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="36" y="18" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="56" y="18" width="6" height="6" rx="1" fill="#0f172a" />

      <rect x="8" y="36" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="18" y="36" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="76" y="36" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="86" y="36" width="6" height="6" rx="1" fill="#0f172a" />

      {/* Center Glass Monogram 'E' */}
      <rect x="34" y="34" width="32" height="32" rx="8" fill="#38bdf8" />
      <rect x="36" y="36" width="28" height="28" rx="6" fill="#0f172a" />
      {/* Letter 'E' */}
      <path d="M44 42H56V46H48V48H54V52H48V54H56V58H44V42Z" fill="#38bdf8" />

      {/* Bottom matrix patterns */}
      <rect x="36" y="74" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="46" y="74" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="56" y="74" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="36" y="84" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="74" y="74" width="6" height="6" rx="1" fill="#0f172a" />
      <rect x="84" y="84" width="6" height="6" rx="1" fill="#0f172a" />
    </svg>
  );
}

/* Authentic Tech Logos */
export function FigmaLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 38 57" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M19 28.5C19 23.2533 23.2533 19 28.5 19C33.7467 19 38 23.2533 38 28.5C38 33.7467 33.7467 38 28.5 38C23.2533 38 19 33.7467 19 28.5Z" fill="#1ABCFE" />
      <path d="M0 47.5C0 42.2533 4.25329 38 9.5 38H19V47.5C19 52.7467 14.7467 57 9.5 57C4.25329 57 0 52.7467 0 47.5Z" fill="#0ACF83" />
      <path d="M19 0V19H28.5C33.7467 19 38 14.7467 38 9.5C38 4.25329 33.7467 0 28.5 0H19Z" fill="#FF7262" />
      <path d="M0 9.5C0 14.7467 4.25329 19 9.5 19H19V0H9.5C4.25329 0 0 4.25329 0 9.5Z" fill="#F24E1E" />
      <path d="M0 28.5C0 33.7467 4.25329 38 9.5 38H19V19H9.5C4.25329 19 0 23.2533 0 28.5Z" fill="#A259FF" />
    </svg>
  );
}

export function WebflowLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M17.472 6.848C16.48 6.848 15.54 7.228 14.82 7.914C14.742 6.786 13.9 6.848 13.9 6.848C12.78 6.848 11.77 7.378 11.08 8.21C11.01 7.42 10.42 6.848 9.49 6.848C8.38 6.848 7.42 7.48 6.94 8.42L3 17.152H6.96L8.43 13.31C8.61 12.83 8.92 12.21 9.4 12.21C9.8 12.21 9.99 12.56 9.99 12.98V17.152H13.88V12.87C13.88 12.37 14.12 12.2 14.47 12.2C14.82 12.2 15.06 12.42 15.06 12.87V17.152H18.95V12.16C18.95 8.98 17.47 6.848 17.472 6.848Z" fill="#146EF5" />
    </svg>
  );
}

export function FramerLogo() {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M4 2H20V9.33333H12L4 2Z" fill="#0055FF" />
      <path d="M4 9.33333H12L20 16.6667H12L4 9.33333Z" fill="#0055FF" />
      <path d="M4 16.6667H12V24L4 16.6667Z" fill="#0055FF" />
    </svg>
  );
}

export function ReactLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <ellipse cx="12" cy="12" rx="4" ry="10" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(30 12 12)" />
      <ellipse cx="12" cy="12" rx="4" ry="10" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(90 12 12)" />
      <ellipse cx="12" cy="12" rx="4" ry="10" stroke="#00D8FF" strokeWidth="1.5" transform="rotate(150 12 12)" />
      <circle cx="12" cy="12" r="2" fill="#00D8FF" />
    </svg>
  );
}

export function NextLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 180 180" fill="none" xmlns="http://www.w3.org/2000/svg">
      <circle cx="90" cy="90" r="90" fill="#000000" />
      <path d="M149.508 157.086L69.8396 54H54V125.962H66.6972V69.9678L139.757 164.331C143.14 162.062 146.398 159.638 149.508 157.086Z" fill="url(#paint0_linear)" />
      <rect x="114" y="54" width="12" height="72" fill="url(#paint1_linear)" />
      <defs>
        <linearGradient id="paint0_linear" x1="109.2" y1="116.5" x2="144.5" y2="160.5" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
        <linearGradient id="paint1_linear" x1="120" y1="54" x2="120" y2="107" gradientUnits="userSpaceOnUse">
          <stop stopColor="white" />
          <stop offset="1" stopColor="white" stopOpacity="0" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export function TailwindLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12.001 4.8c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624C13.666 10.618 15.027 12 18.001 12c3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C16.336 6.182 14.975 4.8 12.001 4.8zm-6 7.2c-3.2 0-5.2 1.6-6 4.8 1.2-1.6 2.6-2.2 4.2-1.8.913.228 1.565.89 2.288 1.624 1.177 1.194 2.538 2.576 5.512 2.576 3.2 0 5.2-1.6 6-4.8-1.2 1.6-2.6 2.2-4.2 1.8-.913-.228-1.565-.89-2.288-1.624C10.336 13.382 8.975 12 6.001 12z" fill="#38BDF8" />
    </svg>
  );
}

export function ThreeLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M12 2L2 20H22L12 2Z" stroke="#000000" strokeWidth="1.5" strokeLinejoin="round" />
      <path d="M12 2L12 20" stroke="#000000" strokeWidth="1.5" />
      <path d="M2 20L12 11" stroke="#000000" strokeWidth="1.5" />
      <path d="M22 20L12 11" stroke="#000000" strokeWidth="1.5" />
    </svg>
  );
}

export function GsapLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="6" fill="#0AE448" />
      <path d="M7 6H17V9H10V11H15V14H10V18H7V6Z" fill="#000000" />
    </svg>
  );
}

export function TypeScriptLogo() {
  return (
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect width="24" height="24" rx="4" fill="#3178C6" />
      <path d="M11.5 15.5C11.5 17 10 18 8 18C6 18 5 17 5 15.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M8 8V18" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M5 8H11" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
      <path d="M14 17C14.5 17.6 15.5 18.2 16.8 18.2C18.5 18.2 19.5 17.2 19.5 16C19.5 14.5 18 14 16.5 13.5C15 13 14 12.2 14 10.8C14 9.5 15.2 8.5 16.8 8.5C18 8.5 18.9 9 19.4 9.5" stroke="#FFFFFF" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

