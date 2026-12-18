/* Família FR · cena de Natal da abertura (só no Natal; fora dele a abertura usa a viagem pela galáxia).
   O trenó decola, as renas pousam no telhado, o Papai Noel desce pela chaminé, deixa um presente
   e a pessoa toca em "Abrir presente" para cair nos planos.
   Tudo desenhado em SVG; cada quadro é calculado só a partir do tempo (dá para pular para o fim). */
window.FR_CENA_NATAL = function(s){
  const NS = "http://www.w3.org/2000/svg";
  const cl = v => v < 0 ? 0 : v > 1 ? 1 : v;
  const seg = (t, a, b) => cl((t - a) / (b - a));
  const suave = x => x * x * (3 - 2 * x);
  const lerp = (a, b, p) => a + (b - a) * p;
  const rnd = (a, b) => a + Math.random() * (b - a);

  /* ---------- desenhos ---------- */
  const pinheiro = (x, y, k) => `<g transform="translate(${x} ${y}) scale(${k})">
    <rect x="-4" y="-14" width="8" height="14" fill="#3b2a1e"/>
    <path d="M0 -92 L26 -50 L16 -50 L34 -22 L-34 -22 L-16 -50 L-26 -50 Z" fill="#14432a"/>
    <path d="M0 -92 L10 -75 Q0 -70 -10 -75 Z M-16 -50 L16 -50 Q0 -44 -16 -50 Z M-34 -22 L34 -22 Q0 -14 -34 -22 Z" fill="#eef4fa"/></g>`;
  const renaLado = (id, nariz) => `<g id="${id}">
    <g class="pt"><path d="M8 -14 L10 0" stroke="#5a3519" stroke-width="3" stroke-linecap="round"/></g>
    <g class="pt2"><path d="M4 -14 L4 0" stroke="#4a2c14" stroke-width="3" stroke-linecap="round"/></g>
    <path d="M14 -20 q6 -4 7 -1" stroke="#8b5a2f" stroke-width="3" stroke-linecap="round" fill="none"/>
    <ellipse cx="2" cy="-19" rx="14" ry="7.5" fill="#8b5a2f"/><ellipse cx="2" cy="-16" rx="10" ry="4" fill="#b07a45"/>
    <path d="M-10 -22 L-15 -32" stroke="#8b5a2f" stroke-width="6" stroke-linecap="round"/>
    <path d="M-15 -36 C-14 -42 -10 -46 -6 -48 M-12 -41 L-6 -42 M-18 -37 C-20 -43 -24 -46 -27 -47 M-21 -42 L-25 -40" stroke="#e8cfa6" stroke-width="1.6" stroke-linecap="round" fill="none"/>
    <ellipse cx="-19" cy="-34" rx="7" ry="4.6" fill="#9c6a3a"/><ellipse cx="-13" cy="-38" rx="2.4" ry="1.2" fill="#7a4e28" transform="rotate(-30 -13 -38)"/>
    <circle cx="-17" cy="-35" r="1" fill="#1d1208"/>
    <circle cx="-26" cy="-33" r="${nariz ? 2.6 : 1.6}" fill="${nariz ? "#ff2d2d" : "#2a1a10"}"/>${nariz ? `<circle cx="-26" cy="-33" r="6" fill="#ff2d2d" opacity=".3"/>` : ""}
    <path d="M-11 -25 Q2 -16 15 -23" stroke="#c62828" stroke-width="3" fill="none"/><circle cx="2" cy="-18.5" r="1.8" fill="#ffd54a"/>
    <g class="pf"><path d="M-8 -14 L-10 0" stroke="#5a3519" stroke-width="3" stroke-linecap="round"/></g>
    <g class="pf2"><path d="M-4 -14 L-4 0" stroke="#4a2c14" stroke-width="3" stroke-linecap="round"/></g></g>`;
  // Papai Noel de lado (olhando para a direita), origem nos pés
  const noel = (id) => `<g id="${id}"><g class="nk">
    <g class="l1"><path d="M-3 -12 L-4 -2" stroke="#b71c1c" stroke-width="5" stroke-linecap="round"/><path d="M-7 -1 h7" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"/></g>
    <g class="l2"><path d="M3 -12 L4 -2" stroke="#c62828" stroke-width="5" stroke-linecap="round"/><path d="M1 -1 h7" stroke="#1b1b1b" stroke-width="4.5" stroke-linecap="round"/></g>
    <path d="M-14 -33 C-20 -30 -21 -16 -13 -13 C-8 -12 -8 -30 -14 -33 Z" fill="#7a5230"/>
    <ellipse cx="0" cy="-22" rx="11" ry="12" fill="#d32f2f"/>
    <path d="M-2 -34 v22" stroke="#fafafa" stroke-width="3"/>
    <rect x="-11" y="-21" width="22" height="3.6" fill="#1b1b1b"/><rect x="2" y="-21.6" width="5" height="4.8" rx="1" fill="#ffd54a"/>
    <g class="br"><path d="M6 -28 Q12 -24 12 -18" stroke="#d32f2f" stroke-width="4.4" fill="none" stroke-linecap="round"/><circle cx="12" cy="-17" r="2.4" fill="#1b1b1b"/></g>
    <circle cx="2" cy="-38" r="7" fill="#f4c7a1"/>
    <path d="M-1 -36 C-2 -29 5 -26 9 -30 C10 -33 9 -36 8 -37 C6 -35 2 -35 -1 -36 Z" fill="#fafafa"/>
    <circle cx="6" cy="-40" r="1" fill="#2b1a10"/><circle cx="9" cy="-37.5" r="1.3" fill="#e57373"/>
    <path d="M-5 -42 C-4 -49 4 -51 9 -46 L-5 -42 Z" fill="#d32f2f"/><path d="M-5 -42 C-8 -46 -12 -46 -13 -42" stroke="#d32f2f" stroke-width="3.5" fill="none" stroke-linecap="round"/>
    <circle cx="-13.5" cy="-41" r="2.6" fill="#fafafa"/><rect x="-6" y="-44" width="16" height="3.4" rx="1.7" fill="#fafafa" transform="rotate(-12 2 -42)"/>
  </g></g>`;
  const trenoLado = `<g id="trl">
    <path d="M-26 -22 L-62 -24 M-26 -18 L-96 -24" stroke="#ffd54a" stroke-width="1" fill="none"/>
    ${renaLado("rl2", false).replace('<g id="rl2">', '<g id="rl2" transform="translate(-96 0)">')}
    ${renaLado("rl1", true).replace('<g id="rl1">', '<g id="rl1" transform="translate(-62 0)">')}
    <g id="noel-sentado" transform="translate(6 -8) scale(.95)">${noel("ns")}</g>
    <path d="M-34 0 H34" stroke="#ffd54a" stroke-width="2.6" stroke-linecap="round"/><path d="M-34 0 C-42 0 -44 -8 -38 -10" stroke="#ffd54a" stroke-width="2.6" fill="none" stroke-linecap="round"/>
    <path d="M-22 -4 V0 M20 -4 V0" stroke="#ffd54a" stroke-width="2"/>
    <path d="M-30 -26 C-30 -18 -26 -6 -18 -4 H28 C32 -4 34 -10 32 -16 L30 -28 C26 -22 18 -18 4 -18 H-14 C-20 -18 -24 -22 -30 -26 Z" fill="#c62828"/>
    <path d="M-30 -26 C-24 -22 -20 -18 -14 -18 H4 C18 -18 26 -22 30 -28" stroke="#ffd54a" stroke-width="1.8" fill="none"/>
    <rect x="12" y="-30" width="12" height="10" rx="1.5" fill="#d4ff3a"/><rect x="16.8" y="-30" width="2.2" height="10" fill="#c62828"/>
  </g>`;
  const presente = `<g id="pres"><g id="pres-in">
    <ellipse cx="0" cy="1" rx="24" ry="4" fill="#000" opacity=".25"/>
    <rect x="-20" y="-30" width="40" height="30" rx="3" fill="#d4ff3a"/><rect x="-20" y="-30" width="40" height="8" fill="#b8e21f" opacity=".6"/>
    <rect x="-3" y="-30" width="6" height="30" fill="#d32f2f"/>
    <text x="-11" y="-8" text-anchor="middle" font-family="Poppins,system-ui,sans-serif" font-weight="800" font-size="9" fill="#141a00">FR</text>
    <g id="tampa"><rect x="-23" y="-38" width="46" height="10" rx="2.5" fill="#c5ee2f"/><rect x="-3" y="-38" width="6" height="10" fill="#b71c1c"/>
      <path d="M0 -38 C-14 -52 -22 -40 -6 -38 Z M0 -38 C14 -52 22 -40 6 -38 Z" fill="#d32f2f"/><circle cx="0" cy="-38.5" r="3.2" fill="#b71c1c"/></g>
  </g></g>`;

  /* ---------- cena ---------- */
  const est = Array.from({length: 70}, () => `<circle cx="${rnd(-700, 1100).toFixed(0)}" cy="${rnd(-200, 430).toFixed(0)}" r="${rnd(.5, 1.7).toFixed(1)}" fill="#fff" opacity="${rnd(.3, .95).toFixed(2)}"/>`).join("");
  const luzesBeiral = Array.from({length: 14}, (_, i) => { const x = 74 + i * 19, c = ["#ff3b3b","#ffd54a","#d4ff3a","#4fc3f7","#ff7ad9"][i % 5];
    return `<circle class="lz" cx="${x}" cy="${569 + (i % 2) * 3}" r="3.2" fill="${c}"/>`; }).join("");
  const luzesArvore = Array.from({length: 18}, (_, i) => { const yy = 330 + i * 16, w = (yy - 300) * .42, x = 300 + (i % 2 ? 1 : -1) * rnd(.2, .9) * w, c = ["#ff3b3b","#ffd54a","#d4ff3a","#4fc3f7","#ff7ad9"][i % 5];
    return `<circle class="lz" cx="${x.toFixed(0)}" cy="${yy}" r="4" fill="${c}"/>`; }).join("");
  const svg = document.createElementNS(NS, "svg");
  svg.setAttribute("class", "fx-casa"); svg.setAttribute("viewBox", "0 0 400 800"); svg.setAttribute("preserveAspectRatio", "xMidYMid meet");
  svg.innerHTML = `<defs>
      <linearGradient id="ceuN" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#050c20"/><stop offset=".6" stop-color="#15295a"/><stop offset="1" stop-color="#2b4a86"/></linearGradient>
      <radialGradient id="luaG"><stop offset="0" stop-color="#fff7d6" stop-opacity=".5"/><stop offset="1" stop-color="#fff7d6" stop-opacity="0"/></radialGradient>
      <radialGradient id="janG"><stop offset="0" stop-color="#ffd27a" stop-opacity=".55"/><stop offset="1" stop-color="#ffb347" stop-opacity="0"/></radialGradient>
      <linearGradient id="paredeG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5a1f1b"/><stop offset="1" stop-color="#7a2b24"/></linearGradient>
      <radialGradient id="fogoG"><stop offset="0" stop-color="#ffcf5a" stop-opacity=".55"/><stop offset="1" stop-color="#ff7a2f" stop-opacity="0"/></radialGradient>
      <radialGradient id="brilhoP"><stop offset="0" stop-color="#fffbe0" stop-opacity=".95"/><stop offset=".35" stop-color="#d4ff3a" stop-opacity=".45"/><stop offset="1" stop-color="#d4ff3a" stop-opacity="0"/></radialGradient>
      <clipPath id="clipChamine"><rect x="-2000" y="-2000" width="4400" height="2413"/></clipPath>
      <clipPath id="clipLareira"><rect x="66" y="515" width="88" height="140"/></clipPath>
    </defs>
    <g id="fora">
      <g id="cam">
        <rect x="-1500" y="-800" width="3400" height="2400" fill="url(#ceuN)"/>
        ${est}
        <circle cx="318" cy="118" r="70" fill="url(#luaG)"/><circle cx="318" cy="118" r="26" fill="#f6f1d8"/><circle cx="308" cy="110" r="5" fill="#e4dcbc"/><circle cx="326" cy="128" r="3.5" fill="#e4dcbc"/>
        <path d="M-1500 640 Q-300 560 100 620 Q260 590 420 612 Q900 560 1900 630 V1600 H-1500 Z" fill="#cfdcec"/>
        ${pinheiro(-20, 640, .9)}${pinheiro(40, 650, .6)}${pinheiro(372, 645, .8)}${pinheiro(430, 640, 1)}
        <g id="fumaca"><circle cx="275" cy="400" r="7" fill="#c9d3e0" opacity=".5"/><circle cx="280" cy="380" r="9" fill="#c9d3e0" opacity=".35"/><circle cx="286" cy="356" r="11" fill="#c9d3e0" opacity=".22"/></g>
        <rect x="262" y="420" width="26" height="52" fill="#9c4a3a"/><path d="M262 434 h26 M262 448 h26 M262 462 h26 M275 420 v14 M268 434 v14 M282 448 v14 M272 462 v10" stroke="#6e2e22" stroke-width="1.2"/>
        <rect x="258" y="412" width="34" height="10" rx="4" fill="#f3f7fb"/>
        <path d="M70 566 L100 470 L300 470 L330 566 Z" fill="#4a2c2a"/><path d="M84 540 L316 540 M92 514 L308 514 M98 492 L302 492" stroke="#3a2120" stroke-width="2"/>
        <path d="M96 484 L100 470 L300 470 L304 484 Q290 491 276 484 Q258 494 240 485 Q220 492 200 484 Q178 493 160 485 Q140 492 122 485 Q108 491 96 484 Z" fill="#f3f7fb"/>
        <rect x="110" y="566" width="180" height="134" fill="#a0522d"/><path d="M110 590 h180 M110 616 h180 M110 642 h180 M110 668 h180" stroke="#8a4524" stroke-width="1.4"/>
        <path d="M66 566 L334 566 L330 574 Q310 582 290 575 Q270 584 250 576 Q230 584 210 576 Q190 584 170 576 Q150 584 130 576 Q110 584 90 576 Q76 580 70 574 Z" fill="#f3f7fb"/>
        ${luzesBeiral}
        <circle cx="150" cy="612" r="40" fill="url(#janG)"/><circle cx="250" cy="612" r="40" fill="url(#janG)"/>
        <rect x="130" y="592" width="40" height="40" rx="3" fill="#ffd27a"/><path d="M150 592 v40 M130 612 h40" stroke="#8a4524" stroke-width="3"/>
        <rect x="230" y="592" width="40" height="40" rx="3" fill="#ffd27a"/><path d="M250 592 v40 M230 612 h40" stroke="#8a4524" stroke-width="3"/>
        <rect x="185" y="640" width="30" height="60" rx="3" fill="#5a2d1a"/><circle cx="200" cy="656" r="8" fill="none" stroke="#2e7d32" stroke-width="4"/><path d="M196 663 l4 -4 l4 4" fill="#d32f2f"/><circle cx="210" cy="672" r="1.6" fill="#ffd54a"/>
        <path d="M-1500 700 Q-200 680 200 700 Q600 684 1900 700 V1600 H-1500 Z" fill="#eef4fa"/>
        <g id="treno-voo">${trenoLado}</g>
        <g clip-path="url(#clipChamine)" id="noel-teto-c"><g id="noel-teto">${noel("nt")}</g></g>
        <g id="fuligem" opacity="0"><circle cx="268" cy="404" r="9" fill="#5b5f66"/><circle cx="282" cy="398" r="11" fill="#6b7078"/><circle cx="276" cy="390" r="8" fill="#80858c"/></g>
      </g>
      <rect id="preto" x="-1500" y="-800" width="3400" height="2400" fill="#000" opacity="0"/>
    </g>
    <g id="dentro" opacity="0">
      <rect x="-1500" y="-800" width="3400" height="1452" fill="url(#paredeG)"/>
      <path d="${Array.from({length: 60}, (_, i) => `M${-1500 + i * 56} -800 V652`).join(" ")}" stroke="#6a2620" stroke-width="10" opacity=".55"/>
      <rect x="-1500" y="650" width="3400" height="1000" fill="#6d4326"/><path d="${Array.from({length: 40}, (_, i) => `M-1500 ${668 + i * 24} H1900`).join(" ")}" stroke="#5a361e" stroke-width="2"/>
      <rect x="-1500" y="646" width="3400" height="8" fill="#4a2a14"/>
      <rect x="40" y="230" width="90" height="110" rx="6" fill="#0f1f45"/><circle cx="60" cy="260" r="2" fill="#fff"/><circle cx="96" cy="250" r="1.5" fill="#fff"/><circle cx="112" cy="290" r="2" fill="#fff"/><circle cx="74" cy="300" r="1.4" fill="#fff"/>
      <path d="M40 318 Q85 302 130 318 V340 H40 Z" fill="#eef4fa"/><path d="M85 230 v110 M40 285 h90" stroke="#5a2d1a" stroke-width="5"/><rect x="40" y="230" width="90" height="110" rx="6" fill="none" stroke="#5a2d1a" stroke-width="6"/>
      <path d="M30 228 Q85 248 140 228" stroke="#1f6b35" stroke-width="7" fill="none" stroke-linecap="round"/><circle cx="58" cy="236" r="3" fill="#ff3b3b"/><circle cx="85" cy="241" r="3" fill="#ffd54a"/><circle cx="112" cy="236" r="3" fill="#4fc3f7"/>
      <ellipse cx="210" cy="712" rx="170" ry="34" fill="#8e1d1d"/><ellipse cx="210" cy="712" rx="152" ry="26" fill="none" stroke="#ffd54a" stroke-width="2" opacity=".6"/>
      <circle cx="110" cy="600" r="120" fill="url(#fogoG)"/>
      <rect x="35" y="438" width="150" height="214" fill="#9c4a3a"/>
      <path d="${Array.from({length: 9}, (_, i) => `M35 ${462 + i * 22} H185`).join(" ")} ${Array.from({length: 9}, (_, i) => Array.from({length: 4}, (_, j) => `M${55 + j * 38 + (i % 2) * 19} ${440 + i * 22} v22`).join(" ")).join(" ")}" stroke="#7a3428" stroke-width="1.5"/>
      <path d="M66 652 V545 Q66 515 110 515 Q154 515 154 545 V652 Z" fill="#1a0c06"/>
      <g id="fogo"><path d="M80 650 Q82 610 96 598 Q94 620 104 626 Q102 596 116 580 Q118 610 128 616 Q132 600 140 596 Q142 630 140 650 Z" fill="#ff7a2f"/>
        <path d="M92 650 Q96 626 106 616 Q108 632 116 636 Q118 618 126 610 Q132 632 128 650 Z" fill="#ffd23f"/><path d="M102 650 Q106 636 112 632 Q116 642 118 650 Z" fill="#fff6c8"/>
        <rect x="76" y="644" width="70" height="8" rx="4" fill="#5a3519"/></g>
      <rect x="20" y="420" width="180" height="20" rx="3" fill="#e9e2d3"/><rect x="26" y="440" width="168" height="5" fill="#cfc6b4"/>
      <path d="M30 420 Q110 436 190 420" stroke="#1f6b35" stroke-width="6" fill="none"/><circle cx="60" cy="427" r="3" fill="#ff3b3b"/><circle cx="110" cy="430" r="3" fill="#ffd54a"/><circle cx="160" cy="427" r="3" fill="#ff3b3b"/>
      ${[50, 98, 146].map((x, i) => `<g transform="translate(${x} 444)"><path d="M0 0 h18 v26 q0 8 -8 8 h-14 q-6 0 -6 -6 q0 -6 6 -6 h4 z" fill="${["#d32f2f","#2e7d32","#d32f2f"][i]}"/><rect x="-1" y="0" width="20" height="7" rx="2" fill="#fafafa"/></g>`).join("")}
      <g id="arvore"><rect x="292" y="618" width="16" height="26" fill="#5a3519"/><path d="M276 640 h48 l-6 14 h-36 z" fill="#b71c1c"/>
        <path d="M300 300 L336 372 H318 L356 452 H334 L376 548 H350 L392 628 H208 L250 548 H224 L266 452 H244 L282 372 H264 Z" fill="#1f6b35"/>
        <path d="M300 300 L336 372 H318 L356 452 H334 L376 548 H350 L392 628 H300 Z" fill="#14522a"/>
        <path d="M270 390 Q300 404 330 386 M258 470 Q300 490 344 466 M240 566 Q300 590 362 560" stroke="#ffd54a" stroke-width="2.5" fill="none"/>
        ${luzesArvore}
        <path d="M300 276 l6 13 l14 2 l-10 10 l3 14 l-13 -7 l-13 7 l3 -14 l-10 -10 l14 -2 z" fill="#ffd54a"/>
        <rect x="332" y="626" width="30" height="24" rx="2" fill="#4fc3f7"/><rect x="345" y="626" width="4" height="24" fill="#fafafa"/>
        <rect x="236" y="632" width="24" height="18" rx="2" fill="#ff7ad9"/><rect x="246" y="632" width="4" height="18" fill="#ffd54a"/></g>
      <g clip-path="url(#clipLareira)" id="noel-dentro-c"><g id="noel-dentro">${noel("nd")}</g></g>
      <rect id="escuro" x="-1500" y="-800" width="3400" height="2400" fill="#000" opacity="0"/>
      <g id="raios" opacity="0"><path d="${Array.from({length: 14}, (_, i) => { const a = i * Math.PI / 7, b = a + .12; return `M0 0 L${(Math.cos(a) * 700).toFixed(0)} ${(Math.sin(a) * 700).toFixed(0)} L${(Math.cos(b) * 700).toFixed(0)} ${(Math.sin(b) * 700).toFixed(0)} Z`; }).join(" ")}" fill="#fffbe0" opacity=".18"/></g>
      <circle id="brilho" cx="0" cy="0" r="150" fill="url(#brilhoP)" opacity="0"/>
      ${presente}
      <g id="confete"></g>
    </g>`;
  s.prepend(svg);
  const $ = id => svg.getElementById ? svg.getElementById(id) : svg.querySelector("#" + id);
  const el = {cam: $("cam"), preto: $("preto"), dentro: $("dentro"), fora: $("fora"), trv: $("treno-voo"), ns: $("noel-sentado"), nt: $("noel-teto"), ntc: $("noel-teto-c"),
    nd: $("noel-dentro"), ndc: $("noel-dentro-c"), fum: $("fumaca"), ful: $("fuligem"), fogo: $("fogo"), pres: $("pres"), presIn: $("pres-in"), tampa: $("tampa"), brilho: $("brilho"),
    raios: $("raios"), escuro: $("escuro"), conf: $("confete"), rl1: $("rl1"), rl2: $("rl2")};
  const pernasRena = [el.rl1, el.rl2].map(r => ["pf","pf2","pt","pt2"].map(c => r.querySelector("." + c)));
  const pernasNoel = n => [n.querySelector(".l1"), n.querySelector(".l2"), n.querySelector(".br"), n.querySelector(".nk")];
  const PNT = pernasNoel(el.nt), PND = pernasNoel(el.nd), PNS = pernasNoel(el.ns);
  const luzes = [...svg.querySelectorAll(".lz")];
  const tr = (e, x, y, k = 1, r = 0, sx = 1) => e.setAttribute("transform", `translate(${x.toFixed(2)} ${y.toFixed(2)}) rotate(${r.toFixed(2)}) scale(${(k * sx).toFixed(3)} ${k.toFixed(3)})`);
  const rot = (e, a, ox, oy) => e.setAttribute("transform", `rotate(${a.toFixed(1)} ${ox} ${oy})`);
  const op = (e, v) => e.setAttribute("opacity", cl(v).toFixed(3));

  // anda / pula: mexe pernas e braço do Papai Noel
  const anda = (P, t, andando, aceno) => {
    const a = andando ? Math.sin(t * 16) * 24 : 0;
    rot(P[0], a, -3, -12); rot(P[1], -a, 3, -12);
    rot(P[2], aceno ? -110 + Math.sin(t * 14) * 22 : (andando ? -a * .6 : 0), 6, -28);
    P[3].setAttribute("transform", `translate(0 ${andando ? (-Math.abs(Math.sin(t * 16)) * 2.4).toFixed(2) : 0})`);
  };

  /* ---------- texto e botão ---------- */
  const css = document.createElement("style");
  css.textContent = `.fx-casa{position:absolute;inset:0;width:100%;height:100%;opacity:0;transition:opacity .6s}
  .fx-casa.on{opacity:1}
  .fx-splash .msg-n{position:absolute;left:0;right:0;top:9vh;z-index:4;text-align:center;padding:0 22px;font:800 clamp(24px,6.6vw,40px)/1.15 Poppins,system-ui,sans-serif;color:#f3f4ef;opacity:0;transform:translateY(12px);transition:opacity .5s,transform .5s;pointer-events:none;text-shadow:0 2px 18px rgba(0,0,0,.6)}
  .fx-splash .msg-n small{display:block;margin-bottom:8px;font:700 13px Poppins,system-ui,sans-serif;letter-spacing:.28em;color:#ffe08a}
  .fx-splash .msg-n em{font-style:normal;color:#d4ff3a}
  .fx-splash .msg-n.on{opacity:1;transform:none}
  .fx-splash .abrir{position:absolute;left:50%;bottom:9vh;z-index:5;transform:translateX(-50%) scale(.6);opacity:0;pointer-events:none;border:0;border-radius:999px;padding:17px 34px;
    background:#d4ff3a;color:#141a00;font:800 18px Poppins,system-ui,sans-serif;letter-spacing:.02em;cursor:pointer;transition:opacity .4s,transform .4s;box-shadow:0 10px 30px rgba(212,255,58,.35)}
  .fx-splash .abrir.ok{opacity:1;pointer-events:auto;transform:translateX(-50%);animation:fxBotao 1.3s .4s ease-out infinite}
  .fx-splash.presente .pular{opacity:0;pointer-events:none}`;
  document.head.appendChild(css);
  const msg = document.createElement("div"); msg.className = "msg-n"; s.appendChild(msg);
  const btn = document.createElement("button"); btn.type = "button"; btn.className = "abrir"; btn.textContent = "🎁 Abrir presente"; s.appendChild(btn);
  const fala = (html) => { if(msg.dataset.h === html) return; msg.dataset.h = html; msg.classList.remove("on"); if(html){ msg.innerHTML = html; void msg.offsetWidth; msg.classList.add("on"); } };

  /* ---------- linha do tempo ---------- */
  const PRONTO = 11.2;            // momento em que o presente fica esperando o toque
  let t0 = null, rodando = true, fog = null, aoFim = null, abriu = null, conf = [], fimChamado = false;
  // caminho do trenó até o telhado (curva de Bézier)
  const voo = p => { const a = [560, 150], b = [250, 300], c = [212, 470]; const q = 1 - p;
    return [q*q*a[0] + 2*q*p*b[0] + p*p*c[0], q*q*a[1] + 2*q*p*b[1] + p*p*c[1], 2*q*(b[0]-a[0]) + 2*p*(c[0]-b[0]), 2*q*(b[1]-a[1]) + 2*p*(c[1]-b[1])]; };

  function quadro(agora){
    if(!rodando) return;
    const t = t0 === null ? -1 : (agora - t0) / 1000;
    if(t >= 0){
      // 1) decolagem: o trenó em pé sobe e sai da tela
      if(fog){ const p = seg(t, 0, 1.3); fog.style.transform = `translateY(${(-Math.pow(p, 2) * 115).toFixed(2)}vh)`; fog.style.opacity = t > 1.3 ? 0 : 1; }
      if(t > 1.1) svg.classList.add("on");
      // luzes piscando
      luzes.forEach((l, i) => l.setAttribute("opacity", (.45 + .55 * (Math.sin(agora / 260 + i * 1.7) > 0 ? 1 : .2)).toFixed(2)));
      // 2) trenó voa até o telhado
      const pv = seg(t, 1.6, 3.8), pe = 1 - Math.pow(1 - pv, 2.2);
      let [x, y, dx, dy] = voo(pe);
      if(t > 3.8){ const b = seg(t, 3.8, 4.15); y -= Math.sin(b * Math.PI) * 6; }
      const ang = t < 3.8 ? Math.atan2(dy, -dx) * -180 / Math.PI * .35 : 0;
      tr(el.trv, x, y, 1, ang);
      el.trv.setAttribute("opacity", t < 1.6 ? 0 : 1);
      const voando = t < 3.85, ga = voando ? Math.sin(t * 15) * 10 : Math.sin(t * 3) * 2;
      pernasRena.forEach(([f1, f2, b1, b2], i) => { const o = i * .9;
        rot(f1, voando ? 42 + ga : ga, -8, -14); rot(f2, voando ? 34 - ga : -ga, -4, -14);
        rot(b1, voando ? -44 - ga : -ga * .5, 8, -14); rot(b2, voando ? -36 + ga : ga * .5, 4, -14); });
      anda(PNS, t, false, t > 3.9 && t < 4.15);
      // 3) Papai Noel sai do trenó, pula na chaminé e desce
      el.ns.setAttribute("opacity", t < 4.15 ? 1 : 0);
      if(t >= 4.15 && t < 6.2){
        let nx, ny;
        if(t < 4.6){ const p = suave(seg(t, 4.15, 4.6)); nx = lerp(218, 250, p); ny = lerp(462, 470, p) - Math.sin(p * Math.PI) * 26; }
        else if(t < 5.25){ const p = suave(seg(t, 4.6, 5.25)); nx = lerp(250, 275, p); ny = lerp(470, 412, p) - Math.sin(p * Math.PI) * 38; }
        else if(t < 5.6){ nx = 275; ny = 412; }
        else { const p = seg(t, 5.6, 6.1); nx = 275; ny = 412 + Math.pow(p, 1.6) * 60; }
        tr(el.nt, nx, ny, 1); el.nt.setAttribute("opacity", 1);
        anda(PNT, t, t < 5.25, t >= 5.25 && t < 5.6);
        el.ntc.setAttribute("clip-path", t >= 5.6 ? "url(#clipChamine)" : "none");
      } else el.nt.setAttribute("opacity", 0);
      op(el.fum, 1 - seg(t, 5.2, 5.6));
      const pf = seg(t, 6.0, 6.6); op(el.ful, pf > 0 ? Math.sin(pf * Math.PI) : 0); el.ful.setAttribute("transform", `translate(275 404) scale(${(1 + pf * 1.4).toFixed(2)}) translate(-275 -404)`);
      // 4) câmera entra na chaminé
      const zc = suave(seg(t, 6.1, 6.9)), k = 1 + zc * 7;
      // aproxima da casa enquanto o trenó pousa, depois entra na chaminé
      const k0 = 1 + .4 * suave(seg(t, 2.6, 4.2)), cxz = 240 + 35 * k0, cyz = 470 - 58 * k0;
      el.cam.setAttribute("transform", `translate(${cxz.toFixed(2)} ${cyz.toFixed(2)}) scale(${k.toFixed(3)}) translate(${(-cxz).toFixed(2)} ${(-cyz).toFixed(2)}) translate(240 470) scale(${k0.toFixed(3)}) translate(-240 -470)`);
      op(el.preto, seg(t, 6.45, 6.9));
      el.fora.setAttribute("opacity", t > 7.2 ? 0 : 1);
      // 5) dentro da casa
      op(el.dentro, seg(t, 6.9, 7.3));
      el.fogo.setAttribute("transform", `translate(110 650) scale(1 ${(1 + Math.sin(agora / 90) * .06).toFixed(3)}) translate(-110 -650)`);
      const K = 2.3;
      let nx = 110, ny = 470, nsx = 1, vis = 0, clip = true, andando = false, aceno = false;
      if(t >= 7.3 && t < 7.95){ const p = seg(t, 7.3, 7.9); ny = lerp(470, 650, Math.pow(p, 1.7)); vis = 1; }
      else if(t >= 7.95 && t < 8.7){ const p = suave(seg(t, 7.95, 8.7)); nx = lerp(110, 196, p); ny = 650; vis = 1; clip = false; andando = true; }
      else if(t >= 8.7 && t < 9.5){ nx = 196; ny = 650; vis = 1; clip = false; aceno = t > 9.0; }
      else if(t >= 9.5 && t < 10.1){ const p = suave(seg(t, 9.5, 10.1)); nx = lerp(196, 110, p); ny = 650; nsx = -1; vis = 1; clip = false; andando = true; }
      else if(t >= 10.1 && t < 10.7){ const p = seg(t, 10.1, 10.6); nx = 110; ny = 650 - Math.pow(p, 1.4) * 220; nsx = -1; vis = 1; }
      tr(el.nd, nx, ny, K, 0, nsx); el.nd.setAttribute("opacity", vis);
      el.ndc.setAttribute("clip-path", clip ? "url(#clipLareira)" : "none");
      anda(PND, t, andando, aceno);
      // 6) presente: aparece na mão, cai no chão, cresce no meio da tela
      if(abriu === null){
        let px = 262, py = 600, pk = 1.4, pa = 0, pr = 0;
        if(t < 8.7) pa = 0;
        else if(t < 9.0){ const p = seg(t, 8.7, 9.0); py = lerp(600, 668, p * p); pa = 1; }
        else { py = 668; pa = 1; }
        const g = suave(seg(t, 10.3, 11.2));
        px = lerp(262, 200, g); py = lerp(py, 560, g); pk = lerp(1.4, 3.4, g);
        if(t > PRONTO) pr = Math.sin(agora / 180) * 3;
        tr(el.pres, px, py, pk, pr); op(el.pres, pa);
        op(el.escuro, g * .45);
        el.brilho.setAttribute("transform", `translate(200 ${(560 - 50).toFixed(0)}) scale(${(1 + Math.sin(agora / 300) * .08).toFixed(3)})`); op(el.brilho, g);
        if(t > 8.75 && t < 10.3) fala("");
        if(t >= PRONTO){ fala(`<small>HO HO HO!</small>Chegou um presente<br>pra <em>você</em> 🎁`); btn.classList.add("ok"); s.classList.add("presente"); }
      } else abrir(agora);
    }
    requestAnimationFrame(quadro);
  }

  /* ---------- abrir o presente ---------- */
  function abrir(agora){
    const u = (agora - abriu) / 1000;
    const sh = u < .6 ? Math.sin(u * 50) * 7 * (1 - u / .6 * .4) : 0;
    tr(el.pres, 200, 560, 3.4, sh);
    const pl = seg(u, .55, 1.3);
    el.tampa.setAttribute("transform", `translate(0 ${(-pl * 70).toFixed(2)}) rotate(${(-pl * 40).toFixed(1)} 0 -33)`); op(el.tampa, 1 - seg(u, 1.0, 1.4));
    op(el.raios, seg(u, .55, .9)); el.raios.setAttribute("transform", `translate(200 450) rotate(${(u * 25).toFixed(1)}) scale(${(.3 + seg(u, .55, 1.4) * .9).toFixed(3)})`);
    el.brilho.setAttribute("transform", `translate(200 450) scale(${(1 + seg(u, .55, 1.6) * 3).toFixed(3)})`); op(el.brilho, 1);
    if(u > .6 && !conf.length){
      const cores = ["#d4ff3a","#ff3b3b","#ffd54a","#4fc3f7","#ff7ad9","#fafafa"];
      for(let i = 0; i < 70; i++){
        const r = document.createElementNS(NS, "rect"); r.setAttribute("width", rnd(4, 8).toFixed(1)); r.setAttribute("height", rnd(6, 12).toFixed(1)); r.setAttribute("fill", cores[i % cores.length]);
        el.conf.appendChild(r);
        const a = rnd(-Math.PI * .95, -Math.PI * .05), v = rnd(260, 620);
        conf.push({r, x: 200, y: 440, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: rnd(-200, 200), rot: rnd(0, 360)});
      }
    }
    const dt = 1 / 60;
    conf.forEach(c => { c.vy += 700 * dt; c.x += c.vx * dt; c.y += c.vy * dt; c.vx *= .985; c.rot += c.g * dt; c.r.setAttribute("transform", `translate(${c.x.toFixed(1)} ${c.y.toFixed(1)}) rotate(${c.rot.toFixed(0)})`); });
    if(u > .9) fala(`<small>SEU PRESENTE CHEGOU</small>O seu <em>melhor resultado</em><br>começa aqui 💪`);
    // portal de luz a partir do presente: abre direto nos planos
    if(u > 2.1){
      const p = seg(u, 2.1, 2.9), W = s.clientWidth, H = s.clientHeight, R = Math.hypot(W, H) * 1.05 * suave(p);
      let cx = W / 2, cy = H * .56;
      try{ const m = svg.getScreenCTM(), sr = s.getBoundingClientRect(); cx = m.a * 200 + m.e - sr.left; cy = m.d * 450 + m.f - sr.top; }catch(e){}
      const mk = `radial-gradient(circle at ${cx}px ${cy}px, transparent ${R}px, #000 ${R + 2}px)`;
      s.style.webkitMaskImage = mk; s.style.maskImage = mk;
      if(p === 0 || fimChamado) return;
      if(p < 1 && !s.dataset.rolou){ s.dataset.rolou = 1; const alvo = document.getElementById("planos"); if(alvo){ document.documentElement.style.overflow = ""; alvo.scrollIntoView({block: "start"}); } }
    }
    if(u > 2.95 && !fimChamado){ fimChamado = true; rodando = false; aoFim && aoFim(); const alvo = document.getElementById("planos"); if(alvo) alvo.scrollIntoView({block: "start"}); }
  }
  btn.addEventListener("click", () => {
    if(abriu !== null) return; abriu = performance.now(); btn.classList.remove("ok"); fala("");
    try{ navigator.vibrate && navigator.vibrate([20, 40, 20, 40, 80]); }catch(e){}
  });
  requestAnimationFrame(quadro);

  return {
    espera: true, // o fim depende do toque em "Abrir presente"
    lancar(rect, depois){
      fog = s.querySelector(".fog-s"); if(fog){ fog.style.animation = "none"; fog.style.transition = "none"; }
      aoFim = depois; t0 = performance.now();
    },
    pular(){ if(t0 !== null && abriu === null) t0 = Math.min(t0, performance.now() - PRONTO * 1000); }
  };
};
