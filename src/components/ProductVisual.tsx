import React, { useState } from 'react';

interface ProductVisualProps {
  imageUrl?: string;
  svgArtworkId?: 'eyewear' | 'silk' | 'lamp' | 'audio';
  alt: string;
  className?: string;
}

function StudioSvgArtwork({ id }: { id: 'eyewear' | 'silk' | 'lamp' | 'audio' }) {
  if (id === 'eyewear') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Brushed titanium architectural eyewear"
      >
        <defs>
          <linearGradient id="bg-stone-1" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#F2ECE1" />
            <stop offset="100%" stopColor="#E3DAC8" />
          </linearGradient>
          <linearGradient id="gold-frame" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#D6B975" />
            <stop offset="50%" stopColor="#A6853E" />
            <stop offset="100%" stopColor="#7A5F24" />
          </linearGradient>
          <linearGradient id="lens-tint" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#3B352D" stopOpacity="0.88" />
            <stop offset="100%" stopColor="#1A1815" stopOpacity="0.95" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-stone-1)" />
        <ellipse cx="200" cy="230" rx="135" ry="16" fill="#C4B69E" opacity="0.45" />
        {/* Plinth */}
        <polygon points="75,205 325,205 345,230 55,230" fill="#EAE2D3" />
        <rect x="55" y="230" width="290" height="22" fill="#DDD2BF" />
        {/* Sunglasses */}
        <g transform="translate(80, 95)">
          <path d="M12,48 L48,14 L18,14" fill="none" stroke="#8C6E32" strokeWidth="2.5" />
          <path d="M228,48 L192,14 L222,14" fill="none" stroke="#8C6E32" strokeWidth="2.5" />
          {/* Left lens */}
          <rect x="18" y="36" width="84" height="58" rx="14" fill="url(#lens-tint)" stroke="url(#gold-frame)" strokeWidth="4" />
          {/* Right lens */}
          <rect x="138" y="36" width="84" height="58" rx="14" fill="url(#lens-tint)" stroke="url(#gold-frame)" strokeWidth="4" />
          {/* Bridge */}
          <path d="M102,52 Q120,42 138,52" fill="none" stroke="url(#gold-frame)" strokeWidth="4" />
          <line x1="104" y1="42" x2="136" y2="42" stroke="url(#gold-frame)" strokeWidth="2" />
          {/* Specular reflection */}
          <path d="M32,46 L52,84" stroke="#FFFFFF" strokeWidth="2" opacity="0.22" strokeLinecap="round" />
          <path d="M152,46 L172,84" stroke="#FFFFFF" strokeWidth="2" opacity="0.22" strokeLinecap="round" />
        </g>
      </svg>
    );
  }

  if (id === 'silk') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Como archival silk twill scarf"
      >
        <defs>
          <linearGradient id="bg-stone-2" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#EFE9DE" />
            <stop offset="100%" stopColor="#DFD5C3" />
          </linearGradient>
          <linearGradient id="silk-fold" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#FAF7F2" />
            <stop offset="55%" stopColor="#EFE8DA" />
            <stop offset="100%" stopColor="#D9CEB8" />
          </linearGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-stone-2)" />
        <ellipse cx="205" cy="242" rx="115" ry="14" fill="#BFB29B" opacity="0.45" />
        {/* Folded architectural silk carré */}
        <g transform="translate(88, 44)">
          <polygon points="18,22 204,14 222,192 28,202" fill="url(#silk-fold)" stroke="#1E1D1B" strokeWidth="5" />
          <polygon points="34,38 188,31 203,176 43,185" fill="none" stroke="#B59449" strokeWidth="2" />
          <circle cx="118" cy="108" r="46" fill="none" stroke="#1E1D1B" strokeWidth="2" />
          <circle cx="118" cy="108" r="34" fill="none" stroke="#B59449" strokeWidth="1.5" strokeDasharray="4 4" />
          <path d="M118,62 L118,154 M72,108 L164,108" stroke="#1E1D1B" strokeWidth="1" opacity="0.35" />
          <path d="M148,18 C170,65 182,125 220,190" fill="none" stroke="#C9BFA9" strokeWidth="8" opacity="0.35" />
        </g>
      </svg>
    );
  }

  if (id === 'lamp') {
    return (
      <svg
        viewBox="0 0 400 300"
        className="w-full h-full"
        role="img"
        aria-label="Monolith spun brass architectural desk lamp"
      >
        <defs>
          <linearGradient id="bg-stone-3" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#EAE3D5" />
            <stop offset="100%" stopColor="#D7CBB6" />
          </linearGradient>
          <linearGradient id="brass-dome" x1="0" y1="0" x2="1" y2="0">
            <stop offset="0%" stopColor="#9A7A38" />
            <stop offset="38%" stopColor="#DFC484" />
            <stop offset="100%" stopColor="#7C5F26" />
          </linearGradient>
          <radialGradient id="warm-glow" cx="50%" cy="40%" r="55%">
            <stop offset="0%" stopColor="#FFF3D1" stopOpacity="0.8" />
            <stop offset="100%" stopColor="#FFF3D1" stopOpacity="0" />
          </radialGradient>
        </defs>
        <rect width="400" height="300" fill="url(#bg-stone-3)" />
        <ellipse cx="200" cy="235" rx="130" ry="38" fill="url(#warm-glow)" />
        <ellipse cx="200" cy="248" rx="68" ry="10" fill="#A69780" opacity="0.45" />
        {/* Stem & Base */}
        <rect x="195" y="106" width="10" height="136" fill="#1A1A1A" />
        <ellipse cx="200" cy="242" rx="54" ry="11" fill="#181818" />
        <ellipse cx="200" cy="239" rx="52" ry="9" fill="#2A2A2A" />
        {/* Brass Dimmer Knob */}
        <circle cx="232" cy="238" r="5" fill="#C7A65B" />
        {/* Spun Brass Dome */}
        <path d="M118,128 C118,68 282,68 282,128 Z" fill="url(#brass-dome)" />
        <ellipse cx="200" cy="128" rx="82" ry="10" fill="#7D6128" />
        <ellipse cx="200" cy="129" rx="74" ry="7" fill="#FFF2CE" opacity="0.85" />
        <rect x="193" y="66" width="14" height="6" rx="2" fill="#B59449" />
      </svg>
    );
  }

  return (
    <svg
      viewBox="0 0 400 300"
      className="w-full h-full"
      role="img"
      aria-label="Klang anodized wireless acoustic speaker"
    >
      <defs>
        <linearGradient id="bg-stone-4" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EDE6DA" />
          <stop offset="100%" stopColor="#DDD3C2" />
        </linearGradient>
        <linearGradient id="alu-body" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#262626" />
          <stop offset="45%" stopColor="#3B3B3B" />
          <stop offset="100%" stopColor="#141414" />
        </linearGradient>
      </defs>
      <rect width="400" height="300" fill="url(#bg-stone-4)" />
      <ellipse cx="200" cy="240" rx="110" ry="14" fill="#B5A892" opacity="0.45" />
      {/* Speaker Monolith */}
      <rect x="122" y="62" width="156" height="174" rx="18" fill="url(#alu-body)" />
      {/* Woven acoustic grille */}
      <rect x="134" y="74" width="132" height="136" rx="10" fill="#E6DEC8" />
      <g stroke="#CFC4AA" strokeWidth="1" opacity="0.75">
        <line x1="134" y1="94" x2="266" y2="94" />
        <line x1="134" y1="114" x2="266" y2="114" />
        <line x1="134" y1="134" x2="266" y2="134" />
        <line x1="134" y1="154" x2="266" y2="154" />
        <line x1="134" y1="174" x2="266" y2="174" />
        <line x1="134" y1="194" x2="266" y2="194" />
      </g>
      {/* Gold Control Dial */}
      <circle cx="200" cy="142" r="24" fill="#181818" stroke="#C5A358" strokeWidth="3" />
      <circle cx="200" cy="142" r="16" fill="#B59449" />
      <line x1="200" y1="142" x2="210" y2="132" stroke="#181818" strokeWidth="2" strokeLinecap="round" />
      {/* Brass Feet */}
      <rect x="142" y="236" width="16" height="5" rx="2" fill="#B59449" />
      <rect x="242" y="236" width="16" height="5" rx="2" fill="#B59449" />
    </svg>
  );
}

export const ProductVisual: React.FC<ProductVisualProps> = ({
  imageUrl,
  svgArtworkId,
  alt,
  className = '',
}) => {
  const [imgFailed, setImgFailed] = useState(false);

  if (imageUrl && !imgFailed) {
    return (
      <img
        src={imageUrl}
        alt={alt}
        referrerPolicy="no-referrer"
        loading="lazy"
        onError={() => setImgFailed(true)}
        className={`w-full h-full object-cover ${className}`}
      />
    );
  }

  if (svgArtworkId) {
    return (
      <div className={`w-full h-full ${className}`}>
        <StudioSvgArtwork id={svgArtworkId} />
      </div>
    );
  }

  return (
    <div
      className={`w-full h-full flex flex-col items-center justify-center p-6 text-center bg-[var(--sn-surface-beige)] text-[var(--sn-text-muted)] ${className}`}
    >
      <span className="font-display text-2xl tracking-wide text-[var(--sn-text)]">{alt}</span>
      <span className="text-xs uppercase tracking-widest mt-2 opacity-70">Atelier Piece</span>
    </div>
  );
};
