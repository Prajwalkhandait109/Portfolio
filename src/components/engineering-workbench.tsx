"use client";

import { useWorkbenchMotion } from "./use-workbench-motion";

/** Face AI's worker in five lines of pseudocode. Conceptual, not the employer's source. */
const workerSteps = [
  "job = queue.next()",
  "image = store.load(job)",
  "faces = model.run(image)",
  "match = search(org, faces)",
  "callback(job, match)",
];

/** A conceptual workbench: one Face AI job on screen, and a small board beside it. */
export function EngineeringWorkbench() {
  const { root } = useWorkbenchMotion();
  return (
    <figure ref={root} className="engineering-workbench">
      <div className="bench-stage">
      <svg viewBox="0 0 600 470" role="img" aria-labelledby="workbench-title workbench-description">
        <title id="workbench-title">One job through Face AI, simplified</title>
        <desc id="workbench-description">An illustrated laptop shows a background worker in five steps: take a job from the queue, load its image, run the model, search the requesting organization, and send the result by callback. A signal then travels to a connected computing board. This is an illustration, not running code.</desc>
        <defs>
          <linearGradient id="bench-screen" x2="1" y2="1"><stop stopColor="#263d61" /><stop offset="1" stopColor="#14243d" /></linearGradient>
          <linearGradient id="bench-base" x2="0" y2="1"><stop stopColor="#edf5df" /><stop offset="1" stopColor="#d2e7d5" /></linearGradient>
          <linearGradient id="bench-laptop" x2="0" y2="1"><stop stopColor="#b9ccff" /><stop offset="1" stopColor="#809fe8" /></linearGradient>
        </defs>
        <ellipse cx="306" cy="406" rx="220" ry="32" fill="#253349" opacity=".07" />
        <path d="M38 299 327 191 565 313 276 432 38 318Z" fill="#b4cebb" />
        <path d="m38 299 289-108 238 122-289 119Z" fill="url(#bench-base)" stroke="#9bbda7" strokeWidth="1.5" />
        <path d="m72 298 251-90m-221 106 251-90m-217 108 251-90m-217 108 251-90m-217 108 251-90m-217 108 251-90" stroke="#8eb29d" opacity=".2" />
        <path d="m149 269 229 119m-182-137 229 119m-182-137 229 119" stroke="#8eb29d" opacity=".2" />
        {/* Notebook: the first sketch, left on the work surface. */}
        <g className="bench-notebook" strokeLinejoin="round">
          <path d="m63 307 76-29 72 38-77 31Z" fill="#c7b699" />
          <path d="m63 301 76-29 72 38-77 31Z" fill="#fff9ed" stroke="#c7b699" />
          <path d="m101 286 72 38" stroke="#d8b69a" />
          <path d="m119 292 19-7 23 12-19 7Zm25 20 18-7m-47 10 18-7" fill="none" stroke="#7186b4" strokeWidth="2" />
        </g>
        {/* Laptop: a single object, with a sloped screen and tactile base. */}
        <path d="m143 296 269-40 67 53v9l-272 49-64-56Z" fill="#6383c9" stroke="#355895" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m143 296 269-40 67 53-272 49Z" fill="url(#bench-laptop)" stroke="#355895" strokeWidth="1.5" strokeLinejoin="round" />
        <path d="m151 91 252-38q14-2 14 12v194l-274 42V105q0-12 8-14Z" fill="#456bb6" stroke="#294a86" strokeWidth="2" />
        <path d="m160 107 239-36v174l-239 36Z" fill="url(#bench-screen)" />
        <g transform="matrix(1,-0.15,0,1,174,119)">
          <circle cx="0" cy="0" r="3" fill="#ffb889" /><circle cx="12" cy="0" r="3" fill="#e8d893" /><circle cx="24" cy="0" r="3" fill="#9bd9bd" />
          <text x="45" y="4" className="bench-screen-label" fill="#bdcef0">Face AI worker</text>
          <path d="M-1 15h210" stroke="#496080" />
          <g className="bench-prompt">
            <rect x="0" y="22" width="207" height="25" rx="5" fill="#354c70" />
            <text x="8" y="39" className="bench-screen-prompt" fill="#fff9ed"># One job, start to finish</text>
          </g>
          <g className="bench-code" fontFamily="monospace" fontSize="12">
            {workerSteps.map((line, index) => <g key={line} transform={`translate(0, ${65 + index * 18})`}>
              <clipPath id={`bench-code-line-${index}`}><rect className="bench-code-reveal" data-width={line.length * 7.2} data-characters={line.length} x="0" y="-13" width="210" height="17" /></clipPath>
              <text clipPath={`url(#bench-code-line-${index})`} fill={["#b9ceff", "#a5e2c5", "#ffd29d", "#b9ceff", "#a5e2c5"][index]} textLength={line.length * 7.2} lengthAdjust="spacingAndGlyphs" xmlSpace="preserve">{line}</text>
            </g>)}
          </g>
          <path d="M0-11v14" transform="translate(146,137)" stroke="#fff9ed" strokeWidth="2" className="bench-cursor" />
          <g className="bench-thinking" opacity="0" fill="#c6b7ff"><circle cx="4" cy="60" r="2" /><circle cx="14" cy="60" r="2" /><circle cx="24" cy="60" r="2" /></g>
          <text x="0" y="155" className="bench-screen-label bench-generating" fill="#c6b7ff" opacity="0">Working on a job...</text>
          <text x="0" y="155" className="bench-screen-label bench-complete" fill="#a5e2c5">Result sent by callback</text>
        </g>
        <g transform="matrix(1,-0.16,0.9,0.7,174,301)" fill="#4263a0" stroke="#a9c0ef" strokeWidth="1">
          {[0, 1, 2].map(row => Array.from({ length: 10 }, (_, col) => <rect key={`${row}-${col}`} x={col * 20} y={row * 12} width="16" height="8" rx="2" />))}
          <rect x="60" y="36" width="90" height="8" rx="2" />
        </g>
        <path d="m284 334 49-8 12 9-49 9Z" fill="#9cb7f1" stroke="#6488ce" />
        {/* A connected edge device gives the illustration a physical destination. */}
        <path d="M448 302q78-21 78 25t-40 34" fill="none" stroke="#496895" strokeWidth="4" strokeLinecap="round" />
        <path d="M448 302q78-21 78 25t-40 34" className="bench-signal" fill="none" stroke="#ffd09b" strokeWidth="4" strokeLinecap="round" />
        <g strokeLinejoin="round">
          <path d="m392 363 72-27 62 32v12l-74 28-60-33Z" fill="#a46738" stroke="#895f3f" />
          <path d="m392 363 72-27 62 32-74 28Z" fill="#ffcc8e" stroke="#b9804c" />
          <path d="m413 361 44-16 44 23-45 17Z" fill="#2c6c60" stroke="#21554c" />
          <path d="m435 361 19-7 22 12-20 7Z" fill="#1e3443" stroke="#9bc5ab" />
          <path d="m424 356 7 4m-3-8 7 4m29 17 7 4m-3-8 7 4m-35 4-7 3m4-7-7 3m39-14 7-3" stroke="#b3d2af" strokeWidth="2" />
          <circle cx="490" cy="371" r="3" fill="#b8ecc6" className="bench-led" />
          <circle cx="490" cy="371" r="8" fill="none" stroke="#438665" strokeWidth="2" opacity="0" className="bench-halo" />
          <path d="m405 374 13 7v8l-13-7Z" fill="#e2e8ed" stroke="#677c8e" />
        </g>
        {/* One floating idea, kept separate from the project explanations below. */}
        <g className="bench-idea">
          <path d="m451 115 42-15 37 22v45l-42 16-37-23Z" fill="#e8efff" stroke="#a7bce2" strokeWidth="1.5" />
          <path d="m451 115 37 22 42-15m-42 15v46" fill="none" stroke="#a7bce2" strokeWidth="1.5" />
          <path d="m462 134 8-3m-8 3 8 12m35-7 10 4-10 12" fill="none" stroke="#4164aa" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
        </g>
        <path d="M99 152h16m-8-8v16M456 224h12m-6-6v12" stroke="#c1a278" strokeWidth="2" strokeLinecap="round" />
        <circle cx="113" cy="218" r="4" fill="#c7dbc5" /><circle cx="524" cy="229" r="3" fill="#b7c9f1" />
      </svg>
      </div>
      <figcaption><p>What a Face AI worker does with each image, simplified.</p></figcaption>
    </figure>
  );
}
