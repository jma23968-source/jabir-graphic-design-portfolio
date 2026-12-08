import React, { useEffect, useId, useRef } from 'react';

const BANGLADESH_ADM0_PATH =
  'M168.7 134.6 L170.2 121.4 L171.4 112.8 L172 106.8 L168.6 99 L167.8 92.1 L171.7 85.8 L168.3 80.6 L168.4 77.3 L165.1 72.5 L164.6 66.7 L159.9 62 L155.8 59.8 L153.5 55.7 L148.7 63.6 L150.1 69 L153.4 71.2 L146.8 74 L148.3 79.6 L144.5 78 L138.2 76.6 L134 74.4 L127.9 75 L119.2 67 L111.7 59.3 L108.4 51.1 L107.1 46.7 L105.2 41 L94.8 36.8 L92 44.5 L98.1 47.2 L100.9 50.6 L101.5 55.9 L91.8 51.3 L88.1 57.3 L84 51.6 L77 45.5 L74.4 41.2 L68 36.1 L65.7 37.1 L60.3 33.8 L56.9 29.3 L51.5 20 L44.1 31.4 L46.6 36.4 L51.2 35.7 L56.6 38.6 L56.1 44 L46.1 50.2 L44.4 58.7 L35.2 63.6 L30.9 71 L26.7 79.7 L24.3 88.6 L28.3 96.8 L34.9 96.4 L39.1 96.8 L47 104.4 L52.6 111.1 L59.5 119.2 L67.5 121.3 L75.1 123.1 L81.3 119.1 L84.5 125 L93 138.3 L94.5 150.2 L85.7 148.6 L74.9 147.9 L61.6 150.5 L54.3 149.3 L53 156.5 L51.9 161.8 L50.6 168.4 L44.3 175.2 L40.8 178.2 L33.8 170.4 L30.5 178.9 L22.8 187.2 L20 196.5 L25.3 208.5 L34.8 215.3 L56.2 225.5 L65.9 228 L72.6 227 L77.8 234.9 L75.7 248.7 L79.1 264.2 L68.9 267.4 L67.1 276.2 L64.7 283.8 L70.3 293.4 L77.5 318.7 L84.5 325.3 L97.3 330.9 L92 344.6 L89.3 356.2 L93.3 371.4 L95.4 381.4 L100.6 396.1 L105.2 417.2 L103.1 430 L112.5 457.8 L119.8 464.8 L118.7 472.7 L124.4 467.1 L127.2 454.4 L128.8 454.9 L133.9 465.2 L140 459.9 L140.2 449.9 L145.9 449.1 L151.9 465 L157.1 457.3 L170.8 454.4 L172.5 438.4 L174.6 420.3 L179 436.9 L184.3 431.4 L190 442 L186.4 449.5 L192.3 455.3 L200.9 457.1 L205.5 449.6 L209.8 437.8 L220.3 430.9 L229.2 425.4 L231.9 396.9 L225.6 382 L234.4 367.3 L228.6 352.7 L220.1 344.4 L236.8 348.8 L260.9 387.3 L271 408.8 L276.1 428.4 L277.1 399.7 L269.9 381.2 L277.3 365.6 L300.3 368.5 L317 383.2 L328.3 404.4 L342.7 457.4 L347.9 483.5 L353.1 505.4 L368.5 540 L374.8 539.5 L371.5 527.1 L366.2 514.4 L367.5 499.4 L372.6 491.3 L378.1 486.8 L384.3 493.3 L391.6 496.9 L396.1 499.7 L401.2 507.1 L405.3 500.1 L402.7 487.1 L399.9 456 L399.1 433.2 L398.9 415.3 L393.2 384.7 L387.9 360.6 L381.2 345.9 L378.9 325.4 L381 313.4 L374.8 295.6 L373.1 283.4 L368.7 285 L367.1 282.4 L359.5 281.3 L355 288.2 L345.4 280.5 L346.2 298.7 L338.4 309.1 L330.5 323.2 L334.3 334.7 L328.7 344.1 L321.2 349.1 L315.4 350.2 L310 340.9 L302.8 323.8 L298.6 329.6 L299.1 340.5 L293.3 331.2 L290.3 314.9 L282.1 287.2 L285.2 277 L290.5 257.1 L298.7 255.8 L299.3 245.3 L311.1 249.9 L318.6 238.5 L330.2 241.9 L337.3 239.9 L343 235.2 L345.2 225.2 L352.8 221.3 L361.6 217.3 L363.9 205.1 L367.4 195.5 L371.5 180.5 L386.8 177.3 L384.9 167.3 L376.8 157.1 L366.4 154.1 L346 149.8 L326.6 150.5 L315 150.6 L300.5 150.4 L286.6 147.3 L266.4 149.5 L243.3 150.8 L228.8 150.8 L207.1 149.3 L181.5 139.5 L168.8 134.8 Z';

interface BangladeshWatermarkProps {
  variant?: 'hero' | 'ambient';
}

/**
 * BangladeshWatermark — A low-contrast modern Bangladesh silhouette with separate,
 * abstract archival cartography impressions. Historical fragments are decorative;
 * they do not assert or combine period-specific borders.
 */
export const BangladeshWatermark: React.FC<BangladeshWatermarkProps> = ({
  variant = 'hero',
}) => {
  const uid = useId().replace(/:/g, '');
  const parallaxRef = useRef<HTMLDivElement>(null);
  const isHero = variant === 'hero';

  useEffect(() => {
    if (!isHero) return;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    if (window.matchMedia('(pointer: coarse)').matches) return;

    let rafId = 0;
    const updateParallax = () => {
      rafId = 0;
      const el = parallaxRef.current;
      if (!el) return;
      const offset = Math.min(window.scrollY * 0.04, 24);
      el.style.transform = `translate3d(0, ${offset.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (!rafId) rafId = requestAnimationFrame(updateParallax);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    return () => {
      if (rafId) cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
    };
  }, [isHero]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute inset-0 overflow-hidden z-[2]"
    >
      {/* Moonlight-soft nocturnal ambient gradient shifted right away from primary headline */}
      <div
        className="night-ambient-drift absolute right-[-8%] top-[-6%] w-[420px] h-[420px] md:w-[640px] md:h-[640px] lg:w-[820px] lg:h-[820px] rounded-full"
        style={{
          background: isHero
            ? 'radial-gradient(circle at center, rgb(var(--brand-ivory) / 0.032) 0%, rgb(var(--brand-evergreen-light) / 0.16) 44%, transparent 74%)'
            : 'radial-gradient(circle at center, rgb(var(--brand-ivory) / 0.018) 0%, rgb(var(--brand-evergreen-light) / 0.1) 46%, transparent 72%)',
        }}
      />

      {/* Feathered Polarized-Glass Bangladesh Silhouette Container */}
      <div
        ref={isHero ? parallaxRef : undefined}
        className={`absolute will-change-transform ${
          isHero
            ? 'right-[-18%] sm:right-[-8%] md:right-[-2%] lg:right-[1%] top-[12%] md:top-[4%] w-[270px] sm:w-[360px] md:w-[440px] lg:w-[540px] xl:w-[600px]'
            : 'right-[-16%] md:right-[-5%] top-[8%] w-[250px] md:w-[360px] lg:w-[420px]'
        }`}
        style={{
          maskImage:
            'radial-gradient(ellipse 76% 74% at 58% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.52) 56%, transparent 92%)',
          WebkitMaskImage:
            'radial-gradient(ellipse 76% 74% at 58% 48%, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.52) 56%, transparent 92%)',
        }}
      >
        <div
          className={`bangladesh-watermark-float ${
            isHero ? 'opacity-30 md:opacity-40 lg:opacity-50' : 'opacity-25 md:opacity-35'
          }`}
        >
          <svg
            viewBox="0 0 425 560"
            className="w-full h-auto block"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <defs>
              {/* Subtle translucent polarized-glass green/ivory/gold interior */}
              <linearGradient
                id={`bgd-fill-${uid}`}
                x1="15%"
                y1="0%"
                x2="85%"
                y2="100%"
              >
                <stop offset="0%" stopColor="rgb(var(--brand-ivory))" stopOpacity="0.008" />
                <stop offset="48%" stopColor="rgb(var(--brand-evergreen-light))" stopOpacity="0.028" />
                <stop offset="100%" stopColor="rgb(var(--brand-gold))" stopOpacity="0.012" />
              </linearGradient>

              <radialGradient id={`history-haze-${uid}`} cx="50%" cy="50%" r="55%">
                <stop offset="0%" stopColor="rgb(var(--brand-gold))" stopOpacity="0.035" />
                <stop offset="66%" stopColor="rgb(var(--brand-evergreen-light))" stopOpacity="0.018" />
                <stop offset="100%" stopColor="rgb(var(--brand-evergreen))" stopOpacity="0" />
              </radialGradient>

              <pattern id={`archival-grain-${uid}`} width="16" height="16" patternUnits="userSpaceOnUse">
                <path d="M0 8H16M8 0V16" stroke="rgb(var(--brand-ivory))" strokeOpacity="0.025" strokeWidth="0.35" />
                <circle cx="8" cy="8" r="0.55" fill="rgb(var(--brand-gold))" fillOpacity="0.055" />
              </pattern>

              {/* Fine outline of the present-day country silhouette */}
              <linearGradient
                id={`bgd-stroke-${uid}`}
                x1="0%"
                y1="10%"
                x2="100%"
                y2="90%"
              >
                <stop offset="0%" stopColor="rgb(var(--brand-gold))" stopOpacity="0.085" />
                <stop offset="50%" stopColor="rgb(var(--brand-evergreen-muted))" stopOpacity="0.06" />
                <stop offset="100%" stopColor="rgb(var(--brand-gold))" stopOpacity="0.075" />
              </linearGradient>

              {/* Slow polarized light reflection passing across the silhouette */}
              <linearGradient
                id={`bgd-sheen-${uid}`}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="0%"
              >
                <stop offset="0%" stopColor="rgb(var(--brand-ivory))" stopOpacity="0" />
                <stop offset="40%" stopColor="rgb(var(--brand-ivory))" stopOpacity="0.016" />
                <stop offset="50%" stopColor="rgb(var(--brand-gold))" stopOpacity="0.038" />
                <stop offset="60%" stopColor="rgb(var(--brand-ivory))" stopOpacity="0.016" />
                <stop offset="100%" stopColor="rgb(var(--brand-ivory))" stopOpacity="0" />
              </linearGradient>

              {/* Static edge diffusion filter (no per-frame blur animation) */}
              <filter
                id={`bgd-diffused-edge-${uid}`}
                x="-8%"
                y="-8%"
                width="116%"
                height="116%"
              >
                <feGaussianBlur stdDeviation="2.4" />
              </filter>

              <clipPath id={`bgd-clip-${uid}`}>
                <path d={BANGLADESH_ADM0_PATH} />
              </clipPath>

              <clipPath id={`cartography-clip-${uid}`}>
                <rect x="0" y="0" width="425" height="560" />
              </clipPath>
            </defs>

            {isHero && (
              <g clipPath={`url(#cartography-clip-${uid})`} aria-hidden="true">
                {/* A soft regional field suggests the Bengal delta without drawing a false border. */}
                <ellipse
                  className="historical-region-field"
                  cx="212"
                  cy="282"
                  rx="196"
                  ry="250"
                  fill={`url(#history-haze-${uid})`}
                />

                {/* Low-contrast archival texture, kept independent from all geographic lines. */}
                <rect x="0" y="0" width="425" height="560" fill={`url(#archival-grain-${uid})`} opacity="0.22" />

                {/* Open contour fragments evoke successive map impressions; none represents a period boundary. */}
                <g className="historical-cartography historical-cartography-ancient" fill="none" stroke="rgb(var(--brand-gold))" strokeOpacity="0.075" strokeWidth="0.8" strokeDasharray="2 5" strokeLinecap="round">
                  <path d="M18 92C48 63 86 47 126 45C159 44 180 54 205 68" />
                  <path d="M12 112C47 81 83 68 121 68C149 67 172 76 193 89" />
                  <path d="M24 132C54 105 87 92 118 91C145 90 161 97 179 107" />
                </g>

                <g className="historical-cartography historical-cartography-sultanate" fill="none" stroke="rgb(var(--brand-evergreen-muted))" strokeOpacity="0.11" strokeWidth="0.9" strokeDasharray="3 7" strokeLinecap="round">
                  <path d="M252 34C291 43 331 61 363 89C382 105 395 124 404 145" />
                  <path d="M247 54C285 63 318 79 346 104C366 122 379 141 386 160" />
                  <path d="M238 73C270 83 298 98 322 119C340 136 352 152 359 169" />
                </g>

                <g className="historical-cartography historical-cartography-mughal" fill="none" stroke="rgb(var(--brand-gold))" strokeOpacity="0.06" strokeWidth="0.75" strokeDasharray="1 6" strokeLinecap="round">
                  <path d="M19 374C40 344 63 325 90 312" />
                  <path d="M24 397C47 367 70 349 98 336" />
                  <path d="M34 419C56 393 78 376 106 365" />
                  <path d="M302 461C329 444 352 421 373 392" />
                  <path d="M315 478C341 459 363 438 383 412" />
                </g>

                {/* Decorative delta-inspired river lines, not traced hydrography or data. */}
                <g className="delta-river-impression" fill="none" stroke="rgb(var(--brand-ivory))" strokeOpacity="0.085" strokeWidth="0.8" strokeLinecap="round">
                  <path d="M174 248C184 279 166 301 174 331C181 358 198 378 190 405C185 425 166 445 145 461" />
                  <path d="M220 236C213 268 227 290 216 320C204 350 211 376 230 401C244 419 258 438 261 462" />
                  <path d="M267 244C249 271 256 298 264 323C273 349 291 366 309 383C323 398 328 414 333 432" />
                  <path d="M190 352C169 360 151 373 135 392M230 401C211 414 195 429 184 447M309 383C291 393 278 410 269 428" />
                </g>
              </g>
            )}

            {/* Very faint diffused ambient rim refraction (static blur filter) */}
            {isHero && (
              <path
                d={BANGLADESH_ADM0_PATH}
                fill="none"
                stroke="rgb(var(--brand-gold))"
                strokeOpacity="0.06"
                strokeWidth="3"
                strokeLinejoin="round"
                filter={`url(#bgd-diffused-edge-${uid})`}
              />
            )}

            {/* Embedded polarized-glass interior & hairline gold-green stroke */}
            <path
              d={BANGLADESH_ADM0_PATH}
              fill={`url(#bgd-fill-${uid})`}
              stroke={`url(#bgd-stroke-${uid})`}
              strokeWidth="0.9"
              strokeLinejoin="round"
            />

            {/* A single slow glint identifies the modern outline without pulsing or morphing it. */}
            <path
              d={BANGLADESH_ADM0_PATH}
              pathLength="1000"
              fill="none"
              stroke="rgb(var(--brand-gold))"
              strokeOpacity="0.11"
              strokeWidth="1"
              strokeDasharray="14 986"
              strokeLinecap="round"
              className="bangladesh-outline-glint"
            />

            {/* Nearly invisible slow polarized light sweep inside clipped map */}
            <g clipPath={`url(#bgd-clip-${uid})`}>
              <rect
                x="-260"
                y="-60"
                width="260"
                height="680"
                fill={`url(#bgd-sheen-${uid})`}
                className="bangladesh-sheen-sweep hidden md:block"
              />
            </g>
          </svg>
        </div>
      </div>
    </div>
  );
};
