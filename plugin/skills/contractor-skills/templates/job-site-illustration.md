# Job site: after illustrations

Two simple drawings for the After page. Pick the one that fits the job, copy its fenced block into the page's `<figure class="illustration">`, and fill it in. Both are plain inline SVG, so they print and work offline. Always caption them "Illustration, not to scale" (the After page template already has that caption).

Rules:

- Replace each `{{COLOR ...}}`, `{{ROOF}}`, `{{SIDING}}` and similar value with a plain color like `#5b6470` that matches the scope (for example a charcoal shingle, white trim). If the color was never given, use a neutral one and say "color not chosen" in the caption line.
- Write one callout per visible scope item, a few words each, and keep the scope item number in the "What changes" list under the drawing. Delete callouts and parts you don't need. Don't add a callout for anything outside the scope.
- Don't add text, logos, prices or links to the drawing. Don't add other drawings, images or fonts.
- If neither drawing fits the job (for example a sewer line or an electrical panel), don't force one: use the empty state on the After page instead.

## Exterior: house front

For roofing, gutters, siding, trim, windows, doors and other outside work you can see from the street.

````html
<svg viewBox="0 0 960 560" role="img" aria-labelledby="ill-title">
<title id="ill-title">{{one line: what the drawing shows}}</title>
<defs>
<linearGradient id="ill-sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#e8f1f8"/><stop offset="1" stop-color="#f8fbfd"/></linearGradient>
<pattern id="ill-shingle" width="36" height="18" patternUnits="userSpaceOnUse"><rect width="36" height="18" fill="{{ROOF}}"/><path d="M0 17.5H36M18 0V9M0 9H36M9 9V18M27 9V18" stroke="#000" stroke-opacity=".22" stroke-width="1.2"/></pattern>
<pattern id="ill-siding" width="40" height="14" patternUnits="userSpaceOnUse"><rect width="40" height="14" fill="{{SIDING}}"/><path d="M0 13.5H40" stroke="#000" stroke-opacity=".12"/></pattern>
</defs>
<rect width="960" height="560" fill="url(#ill-sky)"/>
<rect y="470" width="960" height="90" fill="#dfe8d9"/>
<rect y="468" width="960" height="4" fill="#c5d3bd"/>
<!-- chimney: delete this group if the house has none -->
<g><rect x="575" y="128" width="46" height="96" fill="#9a5b46"/><rect x="569" y="120" width="58" height="12" fill="#7d4636"/><path d="M575 205 h46" stroke="{{FLASHING}}" stroke-width="6"/></g>
<!-- walls -->
<rect x="210" y="262" width="540" height="208" fill="url(#ill-siding)" stroke="#5a6b7b" stroke-width="2"/>
<!-- roof: gable over the walls -->
<polygon points="180,268 480,92 780,268" fill="url(#ill-shingle)" stroke="#2f3c4e" stroke-width="3" stroke-linejoin="round"/>
<path d="M480 92 L180 268" stroke="{{TRIM}}" stroke-width="6" stroke-linecap="round"/>
<path d="M480 92 L780 268" stroke="{{TRIM}}" stroke-width="6" stroke-linecap="round"/>
<!-- ridge cap -->
<path d="M462 103 L480 92 L498 103" fill="none" stroke="{{RIDGE}}" stroke-width="10" stroke-linejoin="round"/>
<!-- gutter -->
<rect x="176" y="268" width="608" height="10" rx="3" fill="{{TRIM}}" stroke="#5a6b7b"/>
<rect x="190" y="278" width="10" height="190" fill="{{TRIM}}" stroke="#5a6b7b"/>
<!-- windows and door -->
<g fill="#cfe3f1" stroke="{{TRIM}}" stroke-width="6"><rect x="262" y="314" width="96" height="84"/><rect x="602" y="314" width="96" height="84"/></g>
<g stroke="{{TRIM}}" stroke-width="3"><path d="M310 314V398M262 356H358M650 314V398M602 356H698"/></g>
<rect x="440" y="340" width="80" height="130" fill="#3d4f63" stroke="{{TRIM}}" stroke-width="6"/>
<circle cx="505" cy="408" r="4" fill="#e3c27a"/>
<rect x="420" y="468" width="120" height="8" fill="#b9c2cc"/>
<!-- callouts: one per visible scope item. Move the dot onto the part it names, delete unused callouts. -->
<g font-family="system-ui, sans-serif" font-size="15" fill="#0b1220">
<g><circle cx="480" cy="96" r="6" fill="#cc0c1f"/><path d="M480 96 L540 46 H700" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="548" y="40">{{callout 1, for example "New ridge cap"}}</text></g>
<g><circle cx="330" cy="190" r="6" fill="#cc0c1f"/><path d="M330 190 L230 120 H60" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="60" y="113">{{callout 2, for example "New shingles, street slope"}}</text></g>
<g><circle cx="740" cy="272" r="6" fill="#cc0c1f"/><path d="M740 272 L800 222 H930" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="930" y="215" text-anchor="end">{{callout 3}}</text></g>
</g>
</svg>
````

## Interior: one room, corner view

For bathrooms, kitchens, flooring, cabinets and other one-room interior work. Slot A sits on the left wall, slot B on the right wall, slot C is flat on the left wall.

````html
<svg viewBox="0 0 960 600" role="img" aria-labelledby="ill-title">
<title id="ill-title">{{one line: what the drawing shows}}</title>
<rect width="960" height="600" fill="#f6f8fb"/>
<polygon points="255,430 480,300 480,100 255,230" fill="{{WALL LEFT}}" stroke="#5a6b7b" stroke-width="2" stroke-linejoin="round"/>
<polygon points="480,300 705,430 705,230 480,100" fill="{{WALL RIGHT}}" stroke="#5a6b7b" stroke-width="2" stroke-linejoin="round"/>
<polygon points="480,300 705,430 480,560 255,430" fill="{{FLOOR}}" stroke="#5a6b7b" stroke-width="2" stroke-linejoin="round"/>
<path d="M515 320L289 450M445 320L671 450M549 340L324 470M411 340L636 470M584 360L359 490M376 360L601 490M619 380L393 510M341 380L567 510M653 400L428 530M307 400L532 530M688 420L463 550M272 420L497 550" stroke="#000" stroke-opacity=".12"/>
<!-- slot C: flat item on the left wall (window, mirror, wall cabinet). Delete if not needed. -->
<polygon points="419,220 333,270 333,205 419,155" fill="{{COLOR C}}" stroke="#2f3c4e" stroke-width="2" stroke-linejoin="round"/>
<!-- slot A: item against the left wall (vanity, base cabinets, bench). Delete if not needed. -->
<g><polygon points="445,235 506,270 402,330 341,295" fill="{{COLOR A}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="506,355 402,415 402,330 506,270" fill="{{COLOR A}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="506,355 402,415 402,330 506,270" fill="#000" fill-opacity=".10"/><polygon points="341,380 402,415 402,330 341,295" fill="{{COLOR A}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="341,380 402,415 402,330 341,295" fill="#000" fill-opacity=".22"/></g>
<!-- slot B: item against the right wall (tub, shower base, range, counter run). Delete if not needed. -->
<g><polygon points="567,290 696,365 632,402 502,328" fill="{{COLOR B}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="696,425 632,462 632,402 696,365" fill="{{COLOR B}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="696,425 632,462 632,402 696,365" fill="#000" fill-opacity=".10"/><polygon points="502,388 632,462 632,402 502,328" fill="{{COLOR B}}" stroke="#2f3c4e" stroke-width="1.5" stroke-linejoin="round"/><polygon points="502,388 632,462 632,402 502,328" fill="#000" fill-opacity=".22"/></g>
<!-- callouts: one per visible scope item. Delete a callout when you delete its slot. -->
<g font-family="system-ui, sans-serif" font-size="15" fill="#0b1220">
<g><circle cx="376" cy="210" r="6" fill="#cc0c1f"/><path d="M376 210 L286 140 H60" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="60" y="133">{{callout for slot C}}</text></g>
<g><circle cx="424" cy="282" r="6" fill="#cc0c1f"/><path d="M424 282 L314 372 H60" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="60" y="365">{{callout for slot A}}</text></g>
<g><circle cx="599" cy="346" r="6" fill="#cc0c1f"/><path d="M599 346 L719 256 H930" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="930" y="249" text-anchor="end">{{callout for slot B}}</text></g>
<g><circle cx="471" cy="495" r="6" fill="#cc0c1f"/><path d="M471 495 L621 525 H930" fill="none" stroke="#cc0c1f" stroke-width="2"/><text x="930" y="518" text-anchor="end">{{callout for the floor}}</text></g>
</g>
</svg>
````
