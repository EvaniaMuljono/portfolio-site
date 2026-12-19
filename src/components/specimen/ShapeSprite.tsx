import type { CSSProperties } from "react";

/**
 * Shared SVG shapes, gradients and grain filters for the whole page.
 * Render once at the top of the page; everything else references these by id.
 *
 * Flat icons:     #s-dia  #s-tri  #s-sq  (take their color from CSS `color`)
 * People squiggle: #s-sqg and #s-sqg3 both show /public/shapes/squiggle.png (Eva's textured squiggle)
 * Textured icons: #s-dia3 #s-tri3 #s-sq3 #s-sqg3 (grainy, shaded, hand-cut edges)
 */
const ShapeSprite = () => (
  <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
    <symbol id="s-dia" viewBox="0 0 24 24"><polygon points="12,1 23,12 12,23 1,12" fill="currentColor" /></symbol>
    <symbol id="s-tri" viewBox="0 0 24 24"><polygon points="12,2 23,22 1,22" fill="currentColor" /></symbol>
    <symbol id="s-sq" viewBox="0 0 24 24"><rect x="3" y="3" width="18" height="18" fill="currentColor" /></symbol>
    <symbol id="s-sqg" viewBox="0 0 24 24">
      <image href="/shapes/squiggle.png" x="0" y="8.24" width="24" height="7.52" preserveAspectRatio="xMidYMid meet" />
    </symbol>

    <defs>
      <filter id="rough" x="-20%" y="-20%" width="140%" height="140%">
        <feTurbulence type="fractalNoise" baseFrequency="0.04" numOctaves={2} seed={4} result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale={1.8} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="1.15" numOctaves={2} seed={9} result="n" />
        <feColorMatrix in="n" type="saturate" values="0" result="ng" />
        <feComposite in="d" in2="ng" operator="arithmetic" k1={0} k2={1} k3={-0.46} k4={0.17} result="gr" />
        <feComposite in="gr" in2="d" operator="in" />
      </filter>
      <filter id="roughL" x="-10%" y="-30%" width="120%" height="160%">
        <feTurbulence type="fractalNoise" baseFrequency="0.012" numOctaves={2} seed={2} result="warp" />
        <feDisplacementMap in="SourceGraphic" in2="warp" scale={3.2} xChannelSelector="R" yChannelSelector="G" result="d" />
        <feTurbulence type="fractalNoise" baseFrequency="0.95" numOctaves={2} seed={11} result="n" />
        <feColorMatrix in="n" type="saturate" values="0" result="ng" />
        <feComposite in="d" in2="ng" operator="arithmetic" k1={0} k2={1} k3={-0.46} k4={0.17} result="gr" />
        <feComposite in="gr" in2="d" operator="in" />
      </filter>
      <linearGradient id="dA" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FFEBC4" /><stop offset="1" stopColor="#FFCB7E" /></linearGradient>
      <linearGradient id="dB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#FBB252" /><stop offset="1" stopColor="#E5852A" /></linearGradient>
      <linearGradient id="dC" x1="1" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#FFBE62" /><stop offset="1" stopColor="#F2973A" /></linearGradient>
      <linearGradient id="dD" x1="1" y1="1" x2="0" y2="0"><stop offset="0" stopColor="#FFC56F" /><stop offset="1" stopColor="#FFDDA2" /></linearGradient>
      <linearGradient id="tA" x1="0" y1="0" x2="0.6" y2="1"><stop offset="0" stopColor="#FFA27B" /><stop offset="1" stopColor="#F25C2A" /></linearGradient>
      <linearGradient id="tB" x1="0" y1="0" x2="0.5" y2="1"><stop offset="0" stopColor="#E9521F" /><stop offset="1" stopColor="#A9340F" /></linearGradient>
      <radialGradient id="qA" cx="0.32" cy="0.28" r="0.85"><stop offset="0" stopColor="#FFD0C4" /><stop offset="0.45" stopColor="#FD8973" /><stop offset="1" stopColor="#DB5A43" /></radialGradient>
      <linearGradient id="qB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stopColor="#E8705A" /><stop offset="1" stopColor="#C24A35" /></linearGradient>
      <linearGradient id="tube" gradientUnits="userSpaceOnUse" x1="0" y1="4" x2="0" y2="36"><stop offset="0" stopColor="#A9BEEB" /><stop offset="0.45" stopColor="#3C68A6" /><stop offset="1" stopColor="#002A50" /></linearGradient>
      <linearGradient id="tubeS" gradientUnits="userSpaceOnUse" x1="0" y1="5" x2="0" y2="19.5"><stop offset="0" stopColor="#A9BEEB" /><stop offset="0.45" stopColor="#3C68A6" /><stop offset="1" stopColor="#002A50" /></linearGradient>
    </defs>

    <symbol id="s-dia3" viewBox="0 0 24 24">
      <g filter="url(#rough)">
        <polygon points="12,1.4 22.7,11.6 12.4,11.9" fill="url(#dA)" />
        <polygon points="22.7,11.6 12.6,22.8 12.4,11.9" fill="url(#dB)" />
        <polygon points="12.6,22.8 1.3,12.5 12.4,11.9" fill="url(#dC)" />
        <polygon points="1.3,12.5 12,1.4 12.4,11.9" fill="url(#dD)" />
      </g>
    </symbol>
    <symbol id="s-tri3" viewBox="0 0 24 24">
      <g filter="url(#rough)">
        <polygon points="11.5,2.1 1.3,21.9 14.4,21.5" fill="url(#tA)" />
        <polygon points="11.5,2.1 14.4,21.5 22.8,21.1" fill="url(#tB)" />
      </g>
    </symbol>
    <symbol id="s-sq3" viewBox="0 0 24 24">
      <g filter="url(#rough)">
        <polygon points="3.1,3.7 20.8,2.9 21.4,20.9 2.7,21.3" fill="url(#qA)" />
        <polygon points="20.8,2.9 21.4,20.9 2.7,21.3 4.2,19.9 19.8,19.5 19.4,4.4" fill="url(#qB)" opacity="0.55" />
      </g>
    </symbol>
    <symbol id="s-sqg3" viewBox="0 0 24 24">
      <image href="/shapes/squiggle.png" x="0" y="8.24" width="24" height="7.52" preserveAspectRatio="xMidYMid meet" />
    </symbol>
  </svg>
);

/** One small icon from the sprite. `name` is the symbol id without "s-". */
// Flat names ("dia", "tri", "sq", "sqg") always render the 3D version so every icon matches the shape key.
const THREE_D: Record<string, string> = { dia: "dia3", tri: "tri3", sq: "sq3", sqg: "sqg3" };

export const Glyph = ({ name, className = "", style }: { name: string; className?: string; style?: CSSProperties }) => (
  <svg className={`g ${className}`.trim()} style={style} aria-hidden="true">
    <use href={`#s-${THREE_D[name] ?? name}`} />
  </svg>
);

export default ShapeSprite;
