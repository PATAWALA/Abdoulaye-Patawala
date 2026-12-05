import React from 'react';

/** Monogramme AP — même dessin que l'icône du site (src/app/icon.svg). */
export default function Logo({ size = 32 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 512 512" aria-hidden="true" className="shrink-0">
      <rect width="512" height="512" fill="#B93015" />
      <path
        fill="#fff"
        fillRule="evenodd"
        d="M64 351L156 161H192L284 351H240L222 311H126L108 351ZM147 271L174 215L201 271ZM316 161H376A66 66 0 0 1 376 293H358V351H316ZM358 199H374A28 28 0 0 1 374 255H358Z"
      />
    </svg>
  );
}
