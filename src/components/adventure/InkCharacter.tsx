import styles from "@/app/preview/adventure/adventure.module.css";

type InkCharacterProps = {
  talking: boolean;
  waving: boolean;
};

/**
 * PLACEHOLDER character and scene, drawn in code as thick "boiling" ink lines.
 * Swap for Khaled's approved character art (or a Rive file) later; the
 * talking/waving props map directly to those animation states.
 */
export function InkCharacter({ talking, waving }: InkCharacterProps) {
  return (
    <svg className={styles.scene} viewBox="0 0 420 360" aria-hidden="true" focusable="false">
      <defs>
        {[1, 2, 3].map((seed) => (
          <filter key={seed} id={`ink-boil-${seed}`} x="-5%" y="-5%" width="110%" height="110%">
            <feTurbulence baseFrequency="0.035" numOctaves="2" result="noise" seed={seed} type="fractalNoise" />
            <feDisplacementMap in="SourceGraphic" in2="noise" scale="3.2" />
          </filter>
        ))}
      </defs>

      <g className={styles.boil}>
        {/* Ground */}
        <path className={styles.draw} d="M18 324 C120 318 262 328 402 320" pathLength={1} />

        {/* Desk, laptop, mug */}
        <g className={styles.props}>
          <path className={styles.draw} d="M244 226 L396 222" pathLength={1} />
          <path className={styles.draw} d="M258 226 L252 322 M382 223 L388 322" pathLength={1} />
          <path className={styles.fillPaper} d="M292 222 L304 160 L370 158 L360 222 Z" />
          <path className={styles.draw} d="M292 222 L304 160 L370 158 L360 222 Z" pathLength={1} />
          {/* Tiny annotation on the laptop screen: the site's "senses" colour */}
          <path className={styles.proofLine} d="M316 190 L352 189 M316 185 L316 195 M352 184 L352 194" />
          <path className={styles.draw} d="M280 224 L372 222" pathLength={1} />
          <path className={styles.fillPaper} d="M246 196 L272 196 L270 224 L248 224 Z" />
          <path className={styles.draw} d="M246 196 L272 196 L270 224 L248 224 Z M272 203 C284 203 284 216 271 216" pathLength={1} />
          <path className={styles.steam} d="M254 188 C248 178 262 172 256 160 M264 188 C258 176 272 170 266 156" />
        </g>

        {/* Character */}
        <g className={styles.character}>
          <g className={styles.breathe}>
            {/* Legs */}
            <path className={styles.draw} d="M126 252 L120 318 L104 320 M178 252 L184 318 L200 320" pathLength={1} />
            {/* Body */}
            <path className={styles.fillPaper} d="M120 142 C100 154 94 204 98 254 L206 254 C210 204 202 154 182 142 Q151 160 120 142 Z" />
            <path className={styles.draw} d="M120 142 C100 154 94 204 98 254 L206 254 C210 204 202 154 182 142 Q151 160 120 142 Z" pathLength={1} />
            {/* Left arm */}
            <path className={styles.draw} d="M112 160 C92 190 90 222 102 244" pathLength={1} />
            {/* Right arm: resting or waving */}
            {waving ? (
              <g className={styles.wave}>
                <path className={styles.ink} d="M190 160 C214 142 228 118 224 90" />
                <circle className={styles.fillPaper} cx="224" cy="82" r="9" />
                <circle className={styles.ink} cx="224" cy="82" r="9" />
              </g>
            ) : (
              <path className={styles.draw} d="M190 160 C210 190 214 222 202 244" pathLength={1} />
            )}
            {/* Head */}
            <ellipse className={styles.fillPaper} cx="151" cy="96" rx="42" ry="46" />
            <ellipse className={styles.draw} cx="151" cy="96" rx="42" ry="46" pathLength={1} />
            {/* Hair */}
            <path className={styles.fillInk} d="M110 88 C110 52 150 36 184 56 C194 63 196 76 194 90 C182 74 162 70 142 76 C128 80 118 85 110 88 Z" />
            {/* Pencil behind the ear */}
            <path className={styles.draw} d="M188 82 L210 54 M206 50 L214 58" pathLength={1} />
            {/* Eyes */}
            <g className={styles.eyes}>
              <circle className={styles.fillInkFade} cx="137" cy="102" r="4.5" />
              <circle className={styles.fillInkFade} cx="166" cy="102" r="4.5" />
            </g>
            {/* Mouth */}
            {talking ? (
              <ellipse className={`${styles.ink} ${styles.mouthTalk}`} cx="152" cy="124" rx="7" ry="5" />
            ) : (
              <path className={styles.ink} d="M141 122 Q152 130 163 122" />
            )}
          </g>
        </g>
      </g>
    </svg>
  );
}
