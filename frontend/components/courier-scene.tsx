"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

/**
 * Realistic 3D-styled isometric delivery truck emerging from an upright
 * mobile storefront onto a city road, animated with GSAP (drive-in entrance,
 * perspective-correct spinning wheel spokes, chassis suspension, headlight
 * pulse, floating chat bubbles & clouds, and interactive drive boost).
 */
export function CourierScene({ className = "" }: { className?: string }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const boostTlRef = useRef<gsap.core.Timeline | null>(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return;

    const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      // 1. Entrance choreography
      const intro = gsap.timeline({ defaults: { ease: "power3.out" } });

      intro
        .from(".gs-phone", { y: 28, opacity: 0, duration: 0.75 })
        .from(
          ".gs-awning",
          { scaleY: 0.65, y: -10, opacity: 0, transformOrigin: "top center", duration: 0.55 },
          "-=0.45"
        )
        .from(".gs-road", { y: 18, opacity: 0, duration: 0.6 }, "-=0.55")
        .from(
          ".gs-props",
          { scale: 0.88, opacity: 0, stagger: 0.04, transformOrigin: "bottom center", duration: 0.45, ease: "back.out(1.4)" },
          "-=0.4"
        )
        .from(".gs-bus-wrap", { x: 52, y: -27, opacity: 0, duration: 1.05, ease: "power3.out" }, "-=0.45")
        .to(
          ".gs-bus-body",
          { rotation: -1.1, y: 1.2, transformOrigin: "50% 85%", duration: 0.16, yoyo: true, repeat: 1, ease: "power2.inOut" },
          "-=0.14"
        )
        .from(
          ".gs-bubble",
          { scale: 0.55, y: 12, opacity: 0, stagger: 0.14, transformOrigin: "center", duration: 0.5, ease: "back.out(1.7)" },
          "-=0.6"
        )
        .from(".gs-pin", { y: -22, opacity: 0, duration: 0.6, ease: "bounce.out" }, "-=0.45");

      // 2. Continuous GSAP Vehicle Driving & Suspension Animation
      // Smooth cruising along the isometric road vector
      gsap.to(".gs-bus-cruise", {
        x: -9,
        y: 4.8,
        duration: 2.9,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
        delay: 1.1,
      });

      // Subtle engine / suspension bounce on the body above the axles
      gsap.to(".gs-bus-body", {
        y: -1.9,
        rotation: 0.4,
        transformOrigin: "50% 88%",
        duration: 0.44,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Road shadow breathes subtly with suspension height
      gsap.to(".gs-bus-shadow", {
        scale: 0.985,
        opacity: 0.28,
        transformOrigin: "center",
        duration: 0.44,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Perspective-correct inner spoke rotation around each wheel's own center
      gsap.to(".gs-wheel-spin", {
        rotation: -360,
        transformOrigin: "50% 50%",
        duration: 1.15,
        repeat: -1,
        ease: "none",
      });

      // Soft headlight lens glow
      gsap.to(".gs-headlight-glow", {
        opacity: 0.9,
        scale: 1.15,
        transformOrigin: "center",
        duration: 1.3,
        repeat: -1,
        yoyo: true,
        ease: "sine.inOut",
      });

      // Scrolling isometric road dashes
      gsap.to(".gs-road-dashes", {
        strokeDashoffset: -36,
        duration: 1.35,
        repeat: -1,
        ease: "none",
      });

      // 3. Ambient 3D floating props
      gsap.to(".gs-bubble-left", { y: -8, duration: 2.6, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".gs-bubble-right", { y: -10, duration: 3.1, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.6 });
      gsap.to(".gs-cloud-1", { x: 8, y: -4, duration: 4.2, repeat: -1, yoyo: true, ease: "sine.inOut" });
      gsap.to(".gs-cloud-2", { x: -8, y: -5, duration: 4.8, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 0.8 });
      gsap.to(".gs-pin", { y: -6, duration: 1.5, repeat: -1, yoyo: true, ease: "sine.inOut", delay: 1.2 });
      gsap.to(".gs-orb", { y: -4, duration: 2.2, stagger: 0.4, repeat: -1, yoyo: true, ease: "sine.inOut" });
    }, svgRef);

    return () => ctx.revert();
  }, []);

  function triggerBusBoost() {
    if (!svgRef.current) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    boostTlRef.current?.kill();
    boostTlRef.current = gsap
      .timeline()
      .to(".gs-bus-boost", { x: -16, y: 8.5, duration: 0.32, ease: "power2.out" })
      .to(".gs-bus-body", { rotation: 1.5, transformOrigin: "50% 88%", duration: 0.18, yoyo: true, repeat: 1, ease: "power2.out" }, 0)
      .to(".gs-bus-boost", { x: 0, y: 0, duration: 0.65, ease: "elastic.out(1, 0.55)" });
  }

  return (
    <svg
      ref={svgRef}
      viewBox="0 0 760 560"
      role="img"
      aria-label="3D illustration of an Aarambha Courier delivery truck emerging from a mobile storefront onto an isometric city road"
      className={className}
    >
      <defs>
        {/* 3D Phone & Awning Gradients */}
        <linearGradient id="cs3d-phone-edge" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#C46D0E" />
        </linearGradient>
        <linearGradient id="cs3d-screen" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFFFFF" />
          <stop offset="100%" stopColor="#FFF6E3" />
        </linearGradient>

        {/* Realistic 3D Vehicle Paint & Material Gradients */}
        <linearGradient id="veh-roof" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#FFE17A" />
          <stop offset="55%" stopColor="#FFC233" />
          <stop offset="100%" stopColor="#F5A016" />
        </linearGradient>
        <linearGradient id="veh-cargo-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#FFC22E" />
          <stop offset="100%" stopColor="#E68A0E" />
        </linearGradient>
        <linearGradient id="veh-cargo-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#F39B1A" />
          <stop offset="65%" stopColor="#DF830F" />
          <stop offset="100%" stopColor="#BE6808" />
        </linearGradient>
        <linearGradient id="veh-cab-front" x1="0.2" y1="0" x2="0.8" y2="1">
          <stop offset="0%" stopColor="#FFCA3A" />
          <stop offset="55%" stopColor="#F8A11B" />
          <stop offset="100%" stopColor="#DD7F0C" />
        </linearGradient>
        <linearGradient id="veh-cab-side" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#EE9416" />
          <stop offset="100%" stopColor="#C76E09" />
        </linearGradient>
        <linearGradient id="veh-glass" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4B5563" />
          <stop offset="45%" stopColor="#262E38" />
          <stop offset="100%" stopColor="#14191F" />
        </linearGradient>
        <linearGradient id="veh-bumper" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#2E343D" />
          <stop offset="50%" stopColor="#1B1F25" />
          <stop offset="100%" stopColor="#101317" />
        </linearGradient>
        <radialGradient id="veh-rim" cx="42%" cy="38%" r="62%">
          <stop offset="0%" stopColor="#F9FAFB" />
          <stop offset="55%" stopColor="#D1D5DB" />
          <stop offset="100%" stopColor="#7C8591" />
        </radialGradient>
        <radialGradient id="veh-tire" cx="40%" cy="35%" r="68%">
          <stop offset="0%" stopColor="#373D47" />
          <stop offset="60%" stopColor="#1C2026" />
          <stop offset="100%" stopColor="#0E1014" />
        </radialGradient>
        <radialGradient id="veh-headlight-beam" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#FFFDE8" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#FDE047" stopOpacity="0.35" />
          <stop offset="100%" stopColor="#FBB601" stopOpacity="0" />
        </radialGradient>

        {/* Road & Props Gradients */}
        <linearGradient id="cs3d-road-top" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#CFD5DC" />
          <stop offset="100%" stopColor="#AEB6C0" />
        </linearGradient>
        <linearGradient id="cs3d-box-front" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#DF9E63" />
          <stop offset="100%" stopColor="#C17D42" />
        </linearGradient>
        <linearGradient id="cs3d-box-side" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#B87338" />
          <stop offset="100%" stopColor="#9A5B26" />
        </linearGradient>
        <radialGradient id="cs3d-orb" cx="35%" cy="30%" r="70%">
          <stop offset="0%" stopColor="#FFE17D" />
          <stop offset="55%" stopColor="#F59E0B" />
          <stop offset="100%" stopColor="#B45309" />
        </radialGradient>
        <filter id="cs3d-soft-shadow" x="-15%" y="-15%" width="130%" height="140%">
          <feDropShadow dx="0" dy="10" stdDeviation="8" floodColor="#7A4400" floodOpacity="0.18" />
        </filter>
        <filter id="cs3d-card-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="8" stdDeviation="6" floodColor="#6E3D00" floodOpacity="0.16" />
        </filter>
      </defs>

      {/* Soft ambient ground aura */}
      <ellipse cx="420" cy="445" rx="285" ry="62" fill="#8C4F00" opacity="0.14" />

      {/* ================= 1. GIANT 3D SMARTPHONE STOREFRONT ================= */}
      <g className="gs-phone" filter="url(#cs3d-soft-shadow)">
        <rect x="446" y="72" width="194" height="346" rx="28" fill="url(#cs3d-phone-edge)" />
        <rect x="434" y="72" width="192" height="346" rx="28" fill="#FFFDF8" />
        <rect x="446" y="86" width="168" height="318" rx="20" fill="url(#cs3d-screen)" stroke="#F3E3C3" strokeWidth="1.5" />
        <rect x="510" y="94" width="40" height="5" rx="2.5" fill="#F2DEC0" />
        <text
          x="530"
          y="132"
          textAnchor="middle"
          fontSize="22"
          fontWeight="800"
          fill="#E8961E"
          fontFamily="Inter, system-ui, sans-serif"
          letterSpacing="-0.02em"
        >
          Aarambha
        </text>
        <text
          x="530"
          y="156"
          textAnchor="middle"
          fontSize="19"
          fontWeight="600"
          fill="#F5B041"
          fontFamily="Inter, system-ui, sans-serif"
        >
          Courier
        </text>
        <rect x="456" y="216" width="148" height="170" rx="12" fill="#C97312" opacity="0.22" />
      </g>

      {/* ================= 2. 3D STRIPED AWNING ================= */}
      <g className="gs-awning" filter="url(#cs3d-card-shadow)">
        <path d="M438 228 L618 228 L610 248 L446 248 Z" fill="#9A5404" opacity="0.18" />
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const topX1 = 440 + i * 22;
          const topX2 = topX1 + 22;
          const botX1 = 422 + i * 26.5;
          const botX2 = botX1 + 26.5;
          const isAmber = i % 2 === 0;
          return (
            <g key={i}>
              <path
                d={`M${topX1} 174 L${topX2} 174 L${botX2} 214 L${botX1} 214 Z`}
                fill={isAmber ? "#F59E0B" : "#FFFFFF"}
              />
              <path
                d={`M${botX1} 214 L${botX2} 214 L${botX2} 223 A13.25 11 0 0 1 ${botX1} 223 Z`}
                fill={isAmber ? "#D9820B" : "#ECEFF3"}
              />
            </g>
          );
        })}
      </g>

      {/* ================= 3. ISOMETRIC ROAD PLATFORM ================= */}
      <g className="gs-road" filter="url(#cs3d-soft-shadow)">
        <path
          d="M168 446 L486 286 Q498 280 510 286 L628 348 Q638 354 630 364 L318 524 Q304 531 290 524 L170 462 Q160 456 168 446 Z"
          fill="#8D95A0"
          transform="translate(0 12)"
        />
        <path
          d="M168 446 L486 286 Q498 280 510 286 L628 348 Q638 354 630 364 L318 524 Q304 531 290 524 L170 462 Q160 456 168 446 Z"
          fill="#E8ECEF"
        />
        <path d="M196 446 L486 300 L602 360 L312 506 Z" fill="url(#cs3d-road-top)" />
        <line
          className="gs-road-dashes"
          x1="254"
          y1="476"
          x2="544"
          y2="330"
          stroke="#FFFFFF"
          strokeWidth="4.5"
          strokeLinecap="round"
          strokeDasharray="18 18"
          opacity="0.88"
        />
      </g>

      {/* ================= 4. BACKSIDE PROPS ================= */}
      <g className="gs-props">
        <g transform="translate(132 396)">
          <polygon points="0,20 26,7 52,20 26,33" fill="#EBB47E" />
          <polygon points="0,20 26,33 26,64 0,51" fill="url(#cs3d-box-front)" />
          <polygon points="26,33 52,20 52,51 26,64" fill="url(#cs3d-box-side)" />
          <polygon points="14,-4 32,-13 50,-4 32,5" fill="#FDE6C4" />
          <polygon points="14,-4 32,5 32,23 14,14" fill="#F3C78E" />
          <polygon points="32,5 50,-4 50,14 32,23" fill="#DBA668" />
        </g>

        <g transform="translate(612 414)">
          <polygon points="0,16 22,5 44,16 22,27" fill="#EBB47E" />
          <polygon points="0,16 22,27 22,54 0,43" fill="url(#cs3d-box-front)" />
          <polygon points="22,27 44,16 44,43 22,54" fill="url(#cs3d-box-side)" />
          <polygon points="48,30 62,23 76,30 62,37" fill="#FDE6C4" />
          <polygon points="48,30 62,37 62,52 48,45" fill="#F3C78E" />
          <polygon points="62,37 76,30 76,45 62,52" fill="#DBA668" />
        </g>

        <g transform="translate(344 334)">
          <polygon points="0,12 18,3 36,12 18,21" fill="#FFFFFF" />
          <polygon points="0,12 18,21 18,52 0,43" fill="#E8ECEF" />
          <polygon points="18,21 36,12 36,43 18,52" fill="#CFD6DE" />
        </g>
        <g transform="translate(390 310)">
          <polygon points="0,10 14,3 28,10 14,17" fill="#FFFFFF" />
          <polygon points="0,10 14,17 14,42 0,35" fill="#E8ECEF" />
          <polygon points="14,17 28,10 28,35 14,42" fill="#CFD6DE" />
        </g>

        <g transform="translate(324 366)">
          <rect x="8" y="18" width="4" height="16" rx="2" fill="#8D6E63" />
          <circle cx="10" cy="14" r="11" fill="#7CB342" />
          <circle cx="15" cy="18" r="8" fill="#558B2F" />
          <circle cx="5" cy="17" r="7" fill="#8BC34A" />
        </g>
      </g>

      {/* ================= 5. REALISTIC 3D DELIVERY TRUCK / BUS (GSAP ANIMATED) ================= */}
      <g
        className="gs-bus-wrap cursor-pointer"
        onClick={triggerBusBoost}
        onMouseEnter={triggerBusBoost}
      >
        <g className="gs-bus-cruise">
          <g className="gs-bus-boost">
            {/* Soft contact shadow + ambient occlusion under chassis */}
            <path
              className="gs-bus-shadow"
              d="M254 422 L462 318 Q476 312 490 319 L552 350 Q562 356 550 364 L352 464 Q336 472 320 464 L256 432 Q244 426 254 422 Z"
              fill="#111827"
              opacity="0.34"
            />

            {/* Front-left wheel (straight upright, tucked beneath front-left bumper) */}
            <g transform="translate(292 414)">
              <ellipse cx="3" cy="0" rx="12" ry="17" fill="#0B0D11" />
              <ellipse cx="0" cy="0" rx="11" ry="16.5" fill="url(#veh-tire)" />
            </g>

            {/* Bus/Truck Suspended Body (bounces gently on suspension above axles) */}
            <g className="gs-bus-body">
              {/* Undercarriage & rear mudflap */}
              <path d="M408 386 L546 318 L548 332 L412 400 Z" fill="#14181E" />
              <path d="M518 352 L532 345 L534 366 L520 373 Z" fill="#0F1216" />

              {/* === CARGO BOX (Sculpted rounded isometric box) === */}
              {/* Roof with rounded front lip */}
              <path
                d="M342 266 Q336 262 342 257 L474 191 Q482 187 490 191 L548 220 Q554 224 548 229 L416 296 Q408 300 400 296 Z"
                fill="url(#veh-roof)"
              />
              {/* Subtle roof aerodynamic rib lines */}
              <line x1="366" y1="257" x2="484" y2="198" stroke="#FFE9A3" strokeWidth="1.5" opacity="0.65" />
              <line x1="388" y1="268" x2="506" y2="209" stroke="#FFE9A3" strokeWidth="1.5" opacity="0.55" />

              {/* Left-front face of cargo box (rising above cab roof) */}
              <path
                d="M339 262 Q339 258 344 260 L404 291 Q409 294 409 300 L409 384 L339 348 Z"
                fill="url(#veh-cargo-front)"
              />
              {/* Subtle overhang shadow cast onto cab roof */}
              <path d="M339 298 L409 334 L409 342 L339 306 Z" fill="#7C3F00" opacity="0.22" />

              {/* Long right cargo wall */}
              <path
                d="M409 296 Q409 292 414 290 L548 223 Q553 221 553 227 L553 314 Q553 320 547 323 L414 390 Q409 392 409 386 Z"
                fill="url(#veh-cargo-side)"
              />

              {/* Cargo panel vertical seam lines & specular corner highlight */}
              <path d="M342 260 L408 293 L550 222" fill="none" stroke="#FFF0B8" strokeWidth="2.2" strokeLinecap="round" opacity="0.8" />
              <line x1="454" y1="271" x2="454" y2="368" stroke="#A65304" strokeWidth="1" opacity="0.35" />
              <line x1="504" y1="246" x2="504" y2="343" stroke="#A65304" strokeWidth="1" opacity="0.35" />

              {/* Lower cargo protective rub rail & rear amber/red marker */}
              <path d="M409 374 L553 302 L553 314 L409 386 Z" fill="#232830" />
              <rect x="536" y="313" width="11" height="5" rx="2" transform="skewY(-26.5)" fill="#EF4444" />

              {/* Rear wheel arch cutout & fender flare */}
              <path d="M474 374 C474 338 518 316 518 352 L518 360 L474 382 Z" fill="#0F1216" />
              <path d="M472 374 C472 336 520 312 520 352" fill="none" stroke="#2D333C" strokeWidth="4" strokeLinecap="round" />

              {/* Crisp AARAMBHA branding + speed stripes on cargo panel */}
              <g transform="translate(432 320) skewY(-26.5)">
                <text
                  x="0"
                  y="0"
                  fontSize="16.5"
                  fontWeight="800"
                  fill="#FFFFFF"
                  fontFamily="Inter, system-ui, sans-serif"
                  letterSpacing="0.03em"
                >
                  AARAMBHA
                </text>
                <line x1="0" y1="7" x2="78" y2="7" stroke="#FFF3C4" strokeWidth="2.4" strokeLinecap="round" />
                <line x1="0" y1="12.5" x2="50" y2="12.5" stroke="#FFF3C4" strokeWidth="1.8" strokeLinecap="round" opacity="0.82" />
              </g>

              {/* === SCULPTED CAB (Realistic rounded delivery truck cab) === */}
              {/* Cab roof */}
              <path
                d="M294 300 Q296 293 304 289 L358 263 Q365 260 372 264 L416 287 Q422 291 416 297 L366 325 Q358 329 350 325 Z"
                fill="url(#veh-roof)"
              />

              {/* Sculpted cab front (sloped windshield upper + rounded nose lower) */}
              <path
                d="M294 300 C286 318 274 336 266 350 C262 357 262 365 263 380 L264 396 C264 401 268 405 274 408 L344 443 C351 446 357 444 358 437 L360 398 C360 388 364 374 370 356 L378 332 Q378 324 370 320 L304 289 Q297 291 294 300 Z"
                fill="url(#veh-cab-front)"
              />

              {/* Right side cab body around wheel arch */}
              <path
                d="M356 398 L374 326 L416 305 L416 392 L356 422 Z"
                fill="url(#veh-cab-side)"
              />

              {/* Front cab wheel arch cutout & fender flare */}
              <path d="M372 424 C372 386 418 364 418 402 L418 410 L372 432 Z" fill="#0F1216" />
              <path d="M370 424 C370 384 420 360 420 402" fill="none" stroke="#2D333C" strokeWidth="4.5" strokeLinecap="round" />

              {/* Door seam, sill step & recessed handle */}
              <path
                d="M366 382 L366 416 L374 412"
                fill="none"
                stroke="#9C4D02"
                strokeWidth="1.1"
                opacity="0.45"
              />
              <rect x="378" y="378" width="9" height="3.5" rx="1.5" transform="skewY(-26)" fill="#1F2937" />
              {/* Black step-up footwell */}
              <polygon points="362,418 375,411 375,418 362,425" fill="#1B2028" />

              {/* === PANORAMIC WINDSHIELD & SIDE WINDOW === */}
              {/* Rubber windshield surround */}
              <path
                d="M276 346 C284 328 293 312 301 301 Q304 297 310 300 L363 326 Q368 329 366 335 C361 348 355 362 350 375 Q347 380 340 377 L279 348 Q275 347 276 346 Z"
                fill="#181C22"
              />
              {/* Tinted glass inner */}
              <path
                d="M281 345 C288 329 296 315 303 305 Q305 302 310 304 L359 328 Q363 330 361 335 C357 347 351 360 347 371 Q345 375 339 372 L284 346 Q280 345 281 345 Z"
                fill="url(#veh-glass)"
              />
              {/* Subtle dashboard silhouette inside glass */}
              <path d="M286 344 L344 371 L348 364 L290 337 Z" fill="#0F1318" opacity="0.6" />
              {/* Realistic glass sheen & diagonal highlights */}
              <polygon points="292,346 310,308 324,315 304,352" fill="#FFFFFF" opacity="0.22" />
              <polygon points="315,357 332,320 340,324 322,361" fill="#FFFFFF" opacity="0.12" />
              {/* Windshield wipers */}
              <line x1="298" y1="349" x2="318" y2="342" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />
              <line x1="324" y1="361" x2="345" y2="353" stroke="#111827" strokeWidth="2.2" strokeLinecap="round" />

              {/* Side cab window */}
              <path
                d="M376 336 L406 320 Q410 318 410 323 L410 348 Q410 352 406 355 L368 374 Q364 376 365 371 Z"
                fill="#181C22"
              />
              <path
                d="M378 338 L404 324 L404 348 L369 368 Z"
                fill="url(#veh-glass)"
              />
              <polygon points="379,340 392,333 386,356 373,363" fill="#FFFFFF" opacity="0.16" />

              {/* Side-view mirrors on curved stalks */}
              {/* Right mirror (closer to viewer) */}
              <path d="M364 346 L354 344 L354 360 L362 362" fill="none" stroke="#1F2937" strokeWidth="2.5" strokeLinecap="round" />
              <rect x="347" y="340" width="9" height="19" rx="4" fill="#1F2937" stroke="#374151" strokeWidth="1" />
              {/* Left mirror (far A-pillar) */}
              <path d="M276 338 L266 336 L266 349" fill="none" stroke="#1F2937" strokeWidth="2.2" strokeLinecap="round" />
              <rect x="260" y="331" width="8" height="16" rx="3.5" fill="#1F2937" />

              {/* === FRONT GRILLE, HEADLIGHTS, BUMPER & PLATE === */}
              {/* Subtle hood crease */}
              <path d="M270 364 L344 400" fill="none" stroke="#FFE38E" strokeWidth="1.4" opacity="0.55" />

              {/* Center horizontal air intake grille */}
              <path
                d="M286 382 L328 403 L328 418 L286 397 Z"
                fill="#14181E"
                stroke="#2D333C"
                strokeWidth="1"
              />
              <line x1="289" y1="388" x2="325" y2="406" stroke="#374151" strokeWidth="1.5" />
              <line x1="289" y1="393" x2="325" y2="411" stroke="#374151" strokeWidth="1.5" />

              {/* Sculpted front bumper */}
              <path
                d="M259 392 Q259 387 265 390 L349 432 Q355 435 355 441 L355 448 Q355 453 348 450 L264 408 Q259 405 259 399 Z"
                fill="url(#veh-bumper)"
              />
              {/* Bumper top lip highlight */}
              <path d="M262 390 L351 435" fill="none" stroke="#4B5563" strokeWidth="1.2" opacity="0.7" />

              {/* Crisp front license plate */}
              <polygon points="295,411 321,424 321,433 295,420" fill="#F9FAFB" stroke="#9CA3AF" strokeWidth="0.8" />
              <line x1="300" y1="417" x2="316" y2="425" stroke="#374151" strokeWidth="1.6" strokeLinecap="round" />

              {/* Left Headlight & Amber Turn Indicator */}
              <circle className="gs-headlight-glow" cx="276" cy="380" r="15" fill="url(#veh-headlight-beam)" />
              <ellipse cx="276" cy="380" rx="8" ry="6.5" transform="rotate(26 276 380)" fill="#1F2937" />
              <ellipse cx="276" cy="380" rx="6.2" ry="4.8" transform="rotate(26 276 380)" fill="#FFFBEB" />
              <ellipse cx="274" cy="378" rx="2.5" ry="1.8" fill="#FFFFFF" />
              <circle cx="268" cy="376" r="2.2" fill="#F97316" />

              {/* Right Headlight & Amber Turn Indicator */}
              <circle className="gs-headlight-glow" cx="340" cy="412" r="16" fill="url(#veh-headlight-beam)" />
              <ellipse cx="340" cy="412" rx="8.5" ry="7" transform="rotate(26 340 412)" fill="#1F2937" />
              <ellipse cx="340" cy="412" rx="6.6" ry="5.2" transform="rotate(26 340 412)" fill="#FFFBEB" />
              <ellipse cx="338" cy="410" rx="2.6" ry="1.8" fill="#FFFFFF" />
              <circle cx="349" cy="416" r="2.4" fill="#F97316" />
            </g>

            {/* === STRAIGHT UPRIGHT 3D WHEELS (Planted on asphalt inside wheel arches) === */}
            {/* Rear Wheel */}
            <g transform="translate(496 360)">
              {/* Ground contact shadow */}
              <ellipse cx="0" cy="19" rx="14" ry="4" fill="#0B0D11" opacity="0.45" />
              {/* 3D tire tread depth (curving inward toward left/underbody) */}
              <ellipse cx="-4" cy="-1" rx="13.5" ry="19.5" fill="#0D1014" />
              {/* Outer rubber sidewall (straight upright) */}
              <ellipse cx="0" cy="0" rx="13.5" ry="19.5" fill="url(#veh-tire)" />
              {/* Sidewall contour ring */}
              <ellipse cx="0.5" cy="0" rx="11" ry="16" fill="none" stroke="#3B424D" strokeWidth="1" />
              {/* Brushed alloy rim */}
              <ellipse cx="1" cy="0" rx="8.5" ry="12.5" fill="url(#veh-rim)" />
              {/* Perspective-correct spinning spokes centered inside rim */}
              <g transform="translate(1 0) scale(0.68 1)">
                <g className="gs-wheel-spin">
                  <circle cx="0" cy="0" r="10.5" fill="none" stroke="#4B5563" strokeWidth="1.2" />
                  {[0, 60, 120].map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="-10"
                      x2="0"
                      y2="10"
                      stroke="#4B5563"
                      strokeWidth="2.1"
                      strokeLinecap="round"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="3.4" fill="#1F2937" />
                  <circle cx="0" cy="0" r="1.4" fill="#E5E7EB" />
                </g>
              </g>
            </g>

            {/* Front Right Wheel */}
            <g transform="translate(395 410)">
              {/* Ground contact shadow */}
              <ellipse cx="0" cy="20.5" rx="15" ry="4.5" fill="#0B0D11" opacity="0.45" />
              {/* 3D tire tread depth */}
              <ellipse cx="-4.5" cy="-1" rx="14.5" ry="21" fill="#0D1014" />
              {/* Outer rubber sidewall (straight upright) */}
              <ellipse cx="0" cy="0" rx="14.5" ry="21" fill="url(#veh-tire)" />
              {/* Sidewall contour ring */}
              <ellipse cx="0.5" cy="0" rx="11.8" ry="17" fill="none" stroke="#3B424D" strokeWidth="1" />
              {/* Brushed alloy rim */}
              <ellipse cx="1" cy="0" rx="9" ry="13.5" fill="url(#veh-rim)" />
              {/* Perspective-correct spinning spokes centered inside rim */}
              <g transform="translate(1 0) scale(0.67 1)">
                <g className="gs-wheel-spin">
                  <circle cx="0" cy="0" r="11.2" fill="none" stroke="#4B5563" strokeWidth="1.2" />
                  {[0, 60, 120].map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="-10.8"
                      x2="0"
                      y2="10.8"
                      stroke="#4B5563"
                      strokeWidth="2.2"
                      strokeLinecap="round"
                      transform={`rotate(${deg})`}
                    />
                  ))}
                  <circle cx="0" cy="0" r="3.6" fill="#1F2937" />
                  <circle cx="0" cy="0" r="1.5" fill="#E5E7EB" />
                </g>
              </g>
            </g>
          </g>
        </g>
      </g>

      {/* ================= 6. FOREGROUND PROPS & 3D MAP PIN ================= */}
      <g className="gs-props">
        <g transform="translate(466 394)">
          <polygon points="0,12 16,4 32,12 16,20" fill="#FFFFFF" />
          <polygon points="0,12 16,20 16,52 0,44" fill="#E8ECEF" />
          <polygon points="16,20 32,12 32,44 16,52" fill="#CFD6DE" />
        </g>
        <g transform="translate(422 418)">
          <polygon points="0,10 14,3 28,10 14,17" fill="#FFFFFF" />
          <polygon points="0,10 14,17 14,42 0,35" fill="#E8ECEF" />
          <polygon points="14,17 28,10 28,35 14,42" fill="#CFD6DE" />
        </g>
        <g transform="translate(264 434)">
          <polygon points="0,10 14,3 28,10 14,17" fill="#FFFFFF" />
          <polygon points="0,10 14,17 14,38 0,31" fill="#E8ECEF" />
          <polygon points="14,17 28,10 28,31 14,38" fill="#CFD6DE" />
        </g>
        <g transform="translate(362 436)">
          <rect x="6" y="14" width="3.5" height="12" rx="1.5" fill="#8D6E63" />
          <circle cx="8" cy="11" r="9" fill="#7CB342" />
          <circle cx="13" cy="14" r="6.5" fill="#558B2F" />
        </g>
      </g>

      {/* 3D Amber Location Pin */}
      <g className="gs-pin" transform="translate(230 420)" filter="url(#cs3d-card-shadow)">
        <ellipse cx="0" cy="46" rx="12" ry="4.5" fill="#374151" opacity="0.25" />
        <path d="M0 44 C-15 24 -22 14 -22 2 A22 22 0 1 1 22 2 C22 14 15 24 0 44 Z" fill="#F59E0B" />
        <path
          d="M0 44 C-6 26 -8 14 -8 2 A22 22 0 0 1 22 2 C22 14 15 24 0 44 Z"
          fill="#D97706"
          opacity="0.35"
        />
        <circle cx="0" cy="2" r="8.5" fill="#FFFFFF" />
      </g>

      {/* Glossy 3D Amber Spheres */}
      <circle className="gs-orb" cx="122" cy="482" r="9" fill="url(#cs3d-orb)" />
      <circle className="gs-orb" cx="318" cy="542" r="6" fill="url(#cs3d-orb)" />
      <circle className="gs-orb" cx="592" cy="492" r="10" fill="url(#cs3d-orb)" />

      {/* ================= 7. FLOATING 3D CHAT BUBBLES & CLOUDS ================= */}
      <g className="gs-bubble gs-bubble-left" transform="translate(332 198)" filter="url(#cs3d-card-shadow)">
        <rect x="0" y="0" width="66" height="44" rx="12" fill="#FFFFFF" />
        <path d="M18 42 L14 54 L30 42 Z" fill="#FFFFFF" />
        <circle cx="19" cy="22" r="4.5" fill="#F59E0B" />
        <circle cx="33" cy="22" r="4.5" fill="#F59E0B" />
        <circle cx="47" cy="22" r="4.5" fill="#F59E0B" />
      </g>

      <g className="gs-bubble gs-bubble-right" transform="translate(658 176)" filter="url(#cs3d-card-shadow)">
        <rect x="0" y="0" width="68" height="46" rx="12" fill="#FFFFFF" />
        <path d="M40 44 L52 56 L52 44 Z" fill="#FFFFFF" />
        <circle cx="20" cy="23" r="4.5" fill="#F59E0B" />
        <circle cx="34" cy="23" r="4.5" fill="#F59E0B" />
        <circle cx="48" cy="23" r="4.5" fill="#F59E0B" />
      </g>

      <g className="gs-cloud-1" transform="translate(216 320)" filter="url(#cs3d-card-shadow)">
        <rect x="6" y="14" width="44" height="16" rx="8" fill="#FFFFFF" />
        <circle cx="18" cy="14" r="10" fill="#FFFFFF" />
        <circle cx="32" cy="11" r="12" fill="#FFFFFF" />
        <circle cx="44" cy="16" r="8" fill="#FFFFFF" />
      </g>

      <g className="gs-cloud-2" transform="translate(642 308)" filter="url(#cs3d-card-shadow)">
        <rect x="4" y="12" width="40" height="14" rx="7" fill="#FFFFFF" />
        <circle cx="16" cy="12" r="9" fill="#FFFFFF" />
        <circle cx="29" cy="10" r="10" fill="#FFFFFF" />
        <circle cx="38" cy="14" r="7" fill="#FFFFFF" />
      </g>
    </svg>
  );
}
