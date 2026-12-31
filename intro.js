/* The loading screen: a little jasmine vine made of letters, and a hello.
   Raw WebGL2, no libraries. Loaded right after <body> so it covers the page before first paint.
   - the vine grows while the page loads
   - the cursor is a glass lens: the letters turn back into real flowers under it
   - pick a blossom: it flutters off like a butterfly and tells you something about me
   - the sky and the hello follow the visitor's clock (jasmine opens at night)
   Leaving: the camera pulls back and the whole sky turns out to be the screen of the little computer on
   the page (#screen). The vine grows again in there and keeps working: lens, blossoms, sky and all.
   Add ?time=morning, afternoon, evening or night to compare skies. Replay with ⌘K, "replay the bloom". */
(() => {
const LINE = "i use data to look out for people. so far: 740K+ vulnerability records cleaned at BNY, and a safety app for chicago train riders.";
const FACTS = [ // an even number of them, on purpose
  ["matcha", "iced matcha or chai? both. it’s basically a food group."],
  ["dice", "i like even numbers. count the big vine: 6 blossoms, 4 buds, 8 leaves. (5 petals was nature’s idea.)"],
  ["integral", "i majored in cs because i loved calculus in high school. then an hour of code course made it official."],
  ["tree", "i like being outdoors, so i put some outdoors in here."],
  ["chip", "i like learning new tech and keeping up with what changed. something always changed."],
  ["train", "i made an iOS app for chicago train riders. it’s 5.0★ on the App Store."],
  ["matrix", "i checked all 256 pairs of 2×2 binary matrices to see how often AB = BA. only 82 do."],
  ["flower", "i’m president of Girls Who Code at Penn State."],
  ["heart", "my favorite color is navy blue. you’ll notice."],
  ["game", "i built a reaction game out of logic chips, no code. you can play it in here."],
  ["star", "i went to Grace Hopper ’24 as a fully funded AnitaB.org scholar."],
  ["berry", "i’m building something on a raspberry pi 5. it’s a surprise."],
];
const DRINK = ["chai", "matcha", "chai", "moon"]; // what's next to the hello at each time of day
const INKS = { w: "#ffffff", n: "#1f3a7a", h: "#4668d8", g: "#7dbb4e", G: "#5a9a3a", b: "#b9713f", t: "#e9c39a", p: "#ff9fc4", r: "#e2486b", y: "#ffd049", s: "#cfe8ff" }; // c = text color
const ART = {
  sunrise: "............|.....yy.....|.y...yy...y.|..y......y..|....yyyy....|...yyyyyy...|.y.yyyyyy.y.|..yyyyyyyy..|..yyyyyyyy..|hhhhhhhhhhhh|.hhhhhhhhhh.|............",
  sun: ".....yy.....|.y...yy...y.|..y......y..|....yyyy....|...yyyyyy...|yy.yyyyyy.yy|yy.yyyyyy.yy|...yyyyyy...|....yyyy....|..y......y..|.y...yy...y.|.....yy.....",
  sunset: "............|............|....pppp....|...pppppp...|..pppppppp..|..yyyyyyyy..|..yyyyyyyy..|nnnnnnnnnnnn|..yyyyyyyy..|...nnnnnn...|....yyyy....|............",
  bars: "............|.........hh.|.........hh.|.....yy..hh.|.....yy..hh.|.....yy..hh.|.pp..yy..hh.|.pp..yy..hh.|.pp..yy..hh.|.pp..yy..hh.|cccccccccccc|............",
  camera: "............|....nnnn....|.nnnnnnnnnn.|nnnnnnnnnnyn|nnnnwwwwnnnn|nnnwsssswnnn|nnnwshhswnnn|nnnwshhswnnn|nnnwsssswnnn|nnnnwwwwnnnn|.nnnnnnnnnn.|............",
  code: "............|nnnnnnnnnnnn|nrnynnnnnnnn|nnnnnnnnnnnn|nngnnnnnnnnn|nnngnnnnnnnn|nnnngnnnnnnn|nnngnnnnnnnn|nngnnwwwwnnn|nnnnnnnnnnnn|nnnnnnnnnnnn|............",
  wave: "............|wwwwwwwwwwww|whwwwwwwwwhw|wwhwwwwwwhww|wwwhwwwwhwww|wwwwhwwhwwww|wwwhwhhwhwww|wwhwwwwwwhww|whwwwwwwwwhw|wwwwwwwwwwww|............|............",
  matcha: "......pp....|.....p......|..wwwpwwww..|..wsspsssw..|..wssgssgw..|..wgssgggw..|..wgggggsw..|..wgsgggsw..|..wGggggGw..|...wGGGGw...|...wGGGGw...|...wwwwww...",
  chai: "...w..w.....|..w..w......|...w..w.....|............|..wwwwwww...|..wtbbbtwww.|..wbbbbbw.w.|..wwwwwww.w.|..wwwwwwwww.|..wwwwwww...|...wwwww....|.ttttttttt..",
  moon: "....yyyy....|..yyyy......|.yyyy.......|.yyy.....w..|yyyy........|yyyy...w....|yyyy........|.yyy......w.|.yyyy.......|..yyyy...y..|....yyyyy...|............",
  dice: "............|.wwwwwwwwww.|.wwwwwwwwww.|.wnnwwwwnnw.|.wnnwwwwnnw.|.wwwwwwwwww.|.wwwwwwwwww.|.wnnwwwwnnw.|.wnnwwwwnnw.|.wwwwwwwwww.|.ssssssssss.|............",
  integral: ".......ccc..|......cc.cc.|......cc....|.....cc.....|.....cc.....|.....cc.....|.....cc.....|.....cc.....|....cc......|.cc.cc......|..ccc.......|............",
  tree: ".....gg.....|.....gg.....|....gggg....|...ggggGg...|....gggg....|...ggggGg...|..ggggggGg..|...ggggGg...|..ggggggGg..|.gggggggGGg.|.....bb.....|.....bb.....",
  chip: "...y.yy.y...|..nnnnnnnn..|.ynssssssny.|..nswwwwsn..|.ynswyywsny.|.ynswyywsny.|..nswwwwsn..|.ynssssssny.|..nnnnnnnn..|...y.yy.y...|............|............",
  train: "............|..wwwwwwww..|.wrrrrrrrrw.|.wssswwsssw.|.wssswwsssw.|.wssswwsssw.|.wwwwwwwwww.|.wyywwwwyyw.|.wwwwwwwwww.|..nnnnnnnn..|..nn....nn..|............",
  matrix: "cc........cc|c..........c|c..yy..pp..c|c..yy..pp..c|c..........c|c..........c|c..pp..yy..c|c..pp..yy..c|c..........c|cc........cc|............|............",
  flower: "....www.....|....www.....|.ww.www.ww..|.wwwwywwww..|..wwyyyww...|...wwyww....|..wwwwwww...|.www.g.www..|.ww..g..ww..|.....gg.....|.....g......|.....g......",
  heart: "............|..hh...hh...|.hhhh.hhhh..|hhwhhhhhhhh.|hwhhhhhhhhh.|hhhhhhhhhhh.|.hhhhhhhhh..|..hhhhhhh...|...hhhhh....|....hhh.....|.....h......|............",
  game: "............|nnnnnnnnnnnn|nggnggnggrrn|nggnggnggrrn|nnnnnnnnnnnn|nnnnwwwwnnnn|nnnwrrrrwnnn|nnnwrrrrwnnn|nnnnwwwwnnnn|nnnnnnnnnnnn|............|............",
  star: ".....yy.....|.....yy.....|....yyyy....|yyyyyyyyyyyy|.yyyyyyyyyy.|..yyyyyyyy..|...yyyyyy...|...yyyyyy...|..yyyyyyyy..|..yyy..yyy..|.yy......yy.|............",
  berry: "....g..g....|.....gg.....|...gggggg...|..rprrprrr..|.rrrrrrrrrr.|.rprrprrprr.|.rrrrrrrrrr.|..rrprrprr..|..rrrrrrrr..|...rprrpr...|....rrrr....|.....rr.....",
};
const art = (k) => `<svg viewBox="0 0 12 12" shape-rendering="crispEdges" aria-hidden="true">${ART[k].split("|").map((r, y) => [...r].map((c, x) => c === "." ? "" : `<rect x="${x}" y="${y}" width="1.02" height="1.02" fill="${INKS[c] || "currentColor"}"/>`).join("")).join("")}</svg>`;
window.pixelArt = art; // the site uses the same drawings
// my name in pixels. the dot on the i is a jasmine
const NAME = [".####.|....##|.#####|##..##|##..##|.#####", ".#####|##....|.####.|....##|....##|#####.", "#########.|##..##..##|##..##..##|##..##..##|##..##..##|##..##..##", "##|##|##|##|##|##", "#####.|##..##|##..##|##..##|##..##|##..##", ".####.|##..##|######|##....|##..##|.####."];
const WORDS = "jasmine*matcha*swift*sql*calculus*python*AB=BA*chai*java*numpy*penn*state*cs*c++*";
const TIMES = ["morning", "afternoon", "evening", "night"];
const HELLO = ["good morning, i’m", "good afternoon, i’m", "good evening, i’m", "up late too? i’m"];
// sky: top, middle, low, horizon · light on the petals · shade on the petals · glow behind the vine · letters
const SKY = [
  ["#6f9be6", "#a9bdf0", "#f0c9dc", "#ffd9b0", "#fffaf2", "#aeb4ea", "#ffe9b8", "#ffffff"],
  ["#3f7fe0", "#69a5ee", "#a3cdf2", "#cfe6d8", "#ffffff", "#9db5ec", "#fff3b8", "#ffffff"],
  ["#5a5fc4", "#b57fc6", "#ef9a92", "#f9bd78", "#fff0dc", "#b98cc9", "#ffd07a", "#fffaf0"],
  ["#0e1840", "#1a2c6b", "#2e4a9c", "#5b6fbe", "#eef2ff", "#7484cf", "#7f9bff", "#dfe8ff"],
];

const params = new URLSearchParams(location.search);
const lab = params.has("time"), slow = parseFloat(params.get("slow")) || 1; // slow=4 plays the exit at quarter speed
const root = document.documentElement;
const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
const store = { get: () => { try { return sessionStorage.getItem("pins-intro"); } catch { return null; } }, set: () => { try { sessionStorage.setItem("pins-intro", "1"); } catch {} } };
const clock = () => { const t = TIMES.indexOf(params.get("time")); if (t >= 0) return t; const h = new Date().getHours(); return h < 5 || h >= 20 ? 3 : h < 12 ? 0 : h < 17 ? 1 : 2; };

const font = document.createElement("link"); font.rel = "stylesheet"; font.href = "https://fonts.googleapis.com/css2?family=Pinyon+Script&family=Pixelify+Sans:wght@400;500&display=swap";
const sheet = new Promise((r) => { font.onload = font.onerror = r; });
const css = document.createElement("style");
css.textContent = `
html.intro-on{overflow:hidden}
html.intro-on .pin{animation-play-state:paused}
html.intro-fly,html.intro-fly body{overflow:hidden}html.intro-fly .after{opacity:0}.after{transition:opacity .7s}
.intro.docked{position:absolute;z-index:0;touch-action:pan-y;border-radius:inherit}
.intro{position:fixed;inset:0;z-index:9999;touch-action:none;user-select:none;-webkit-user-select:none;color:#fff;overflow:hidden}
.intro:focus{outline:none}
.intro canvas{position:absolute;inset:0;width:100%;height:100%;display:block}
.intro.fine{cursor:none}.intro.fine.over{cursor:pointer}
.intro .hey{position:absolute;left:clamp(24px,9vw,150px);top:50%;transform:translateY(-52%);width:min(470px,calc(100vw - 48px));pointer-events:none;transition:opacity .35s,transform .5s cubic-bezier(.4,0,.2,1);text-shadow:0 1px 18px rgba(20,30,90,.28)}
.intro.out .hey,.intro.out .looks{opacity:0}.intro.out .hey{transform:translateY(-58%)}.intro.out{pointer-events:none}
.intro .hi{margin:0;font:400 clamp(19px,1.7vw,24px)/1.3 "Pixelify Sans","JetBrains Mono",monospace}
.intro .name{margin:0;height:calc(var(--tile)*24);--tile:clamp(6.5px,.62vw,9px)}
.intro .tell{display:flex;gap:18px;align-items:flex-start;margin:0 0 24px;min-height:78px}
.intro .art{flex:none;width:54px;height:54px;animation:bob 2.4s steps(4) infinite}
.intro .art svg{display:block;width:100%;height:100%;animation:popin .45s cubic-bezier(.2,1.7,.4,1)}
@keyframes bob{50%{transform:translateY(-6px)}}
@keyframes popin{from{transform:scale(0) rotate(-20deg)}}
.intro .say{margin:0;font:500 17px/1.5 "Space Grotesk",system-ui,sans-serif;text-wrap:pretty}
.intro .row{display:flex;align-items:center;gap:22px;flex-wrap:wrap}
.intro button{pointer-events:auto;cursor:pointer;border:0;font:600 16px/1 "Space Grotesk",system-ui,sans-serif;white-space:nowrap}
.intro .go{color:#1f3a7a;background:#fff;border-radius:999px;padding:15px 24px;transition:transform .25s cubic-bezier(.2,1.6,.4,1)}
.intro .go:hover{transform:scale(1.05)}
.intro .pick,.intro .tunes{color:#fff;background:none;padding:12px 0;text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:5px;text-shadow:inherit}
.intro .pick:hover,.intro .tunes:hover{text-decoration-thickness:2px}
.intro button:focus-visible{outline:2px solid #fff;outline-offset:4px;border-radius:999px}
html .intro.eve .hey{text-shadow:0 1px 2px rgba(70,20,90,.5),0 0 16px rgba(90,30,110,.45)}
.intro.day{color:#1b2f6b}.intro.day .hey{text-shadow:0 0 3px rgba(255,255,255,.5),0 0 18px rgba(255,255,255,.7)}.intro.day .go{background:#1f3a7a;color:#fff}.intro.day .pick,.intro.day .tunes,.intro.day .looks button{color:#1b2f6b}.intro.day button:focus-visible{outline-color:#1f3a7a}
.intro .in{opacity:0;animation:heyin .9s cubic-bezier(.2,.8,.2,1) forwards}
@keyframes heyin{from{opacity:0;transform:translateY(10px)}to{opacity:1;transform:none}}
.intro .looks{position:absolute;top:18px;left:50%;transform:translateX(-50%);display:flex;gap:2px;background:rgba(255,255,255,.22);border-radius:999px;padding:4px;transition:opacity .25s}
.intro .looks button{color:#fff;background:none;font-size:13px;padding:9px 13px;border-radius:999px}
.intro .looks button[aria-pressed=true]{background:#fff;color:#1f3a7a}
@media(max-width:700px){.intro .hey{top:76px;transform:none;left:24px}.intro.out .hey{transform:translateY(-10px)}.intro .name{--tile:min(6.8px,calc((100vw - 36px)/59))}.intro .tell{gap:14px;margin-bottom:14px;min-height:96px}.intro .art{width:46px;height:46px}.intro .say{font-size:16px}.intro .looks{top:10px}}`;
const bar = document.createElement("meta"); bar.name = "theme-color"; // tints the phone's status bar to match the sky
document.head.append(font, css);

/* ───── small maths ───── */
const clamp = (v, a = 0, b = 1) => Math.min(b, Math.max(a, v)), mix = (a, b, t) => a + (b - a) * t;
const smooth = (a, b, v) => { v = clamp((v - a) / (b - a)); return v * v * (3 - 2 * v); };
const qmul = (a, b) => [a[3] * b[0] + a[0] * b[3] + a[1] * b[2] - a[2] * b[1], a[3] * b[1] - a[0] * b[2] + a[1] * b[3] + a[2] * b[0], a[3] * b[2] + a[0] * b[1] - a[1] * b[0] + a[2] * b[3], a[3] * b[3] - a[0] * b[0] - a[1] * b[1] - a[2] * b[2]];
const qx = (a) => [Math.sin(a / 2), 0, 0, Math.cos(a / 2)], qy = (a) => [0, Math.sin(a / 2), 0, Math.cos(a / 2)], qz = (a) => [0, 0, Math.sin(a / 2), Math.cos(a / 2)];
const rot = (q, x, y, z) => { const [a, b, c, w] = q, tx = 2 * (b * z - c * y), ty = 2 * (c * x - a * z), tz = 2 * (a * y - b * x); return [x + w * tx + b * tz - c * ty, y + w * ty + c * tx - a * tz, z + w * tz + a * ty - b * tx]; };
const qlerp = (a, b, t) => { const s = a[0] * b[0] + a[1] * b[1] + a[2] * b[2] + a[3] * b[3] < 0 ? -1 : 1, r = a.map((v, i) => mix(v, b[i] * s, t)), l = Math.hypot(...r); return r.map((v) => v / l); };
const rgb = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);

const PAPER = "#f7f5f0", DAYINK = rgb("#1b2f6b"), FLIP = rgb("#ff9fc4");

/* ───── shaders: every petal, leaf and stem is one curved patch ───── */
const PLANT_V = `#version 300 es
layout(location=0) in vec2 ab; layout(location=1) in vec4 pl; layout(location=2) in vec4 q; layout(location=3) in vec4 k; layout(location=4) in vec2 e;
uniform vec2 uView; out vec2 vab; out vec3 vn; out float vz; flat out vec4 vk; flat out float vs;
vec3 r(vec4 q, vec3 p){ return p + 2.*cross(q.xyz, cross(q.xyz,p) + q.w*p); }
// k = kind (0 petal, 1 leaf, 2 tube, 3 bead), width, bend, logo tint
vec3 shape(vec2 s){
  float a=s.x, b=s.y, L=pl.w, W=k.y;
  if(k.x<.5){ float w=W*pow(max(sin(3.14159*pow(b*.97+.03,.82)),0.),.72)*(1.-.12*b); return vec3(a*w, b*L, -k.z*b*b*L + .22*a*a*w + .035*L*sin(b*5.+a*2.+e.x*6.)*a); }
  if(k.x<1.5){ float w=W*pow(max(sin(3.14159*pow(b,.62)),0.),.9)*(1.+.05*sin(b*16.+e.x*9.)); return vec3(a*w, b*L*(1.-.1*k.z), abs(a)*w*.38 - k.z*b*b*L*.55); }
  if(k.x<2.5){ float w=W*mix(1.,k.z,b); return vec3(cos(a*3.14159)*w, b*L, sin(a*3.14159)*w); }
  if(k.x>3.5) return vec3(a*W*.5,(b-.5)*L,0.);
  float f=b*3.14159; return vec3(cos(a*3.14159)*sin(f)*W, cos(f)*L, sin(a*3.14159)*sin(f)*W);
}
void main(){
  vec3 s=shape(ab), da=shape(ab+vec2(.03,0.))-shape(ab-vec2(.03,0.)); float b0=clamp(ab.y,.03,.97); vec3 db=shape(vec2(ab.x,b0+.03))-shape(vec2(ab.x,b0-.03));
  vec3 n=cross(da,db); vn=r(q, length(n)>1e-7?normalize(n):vec3(0,0,1)); vec3 p=pl.xyz+r(q,s);
  float w=1.-p.z/16.; gl_Position=vec4(p.xy*uView,-p.z/20.*w,w); vab=ab; vk=k; vs=e.x; vz=e.y;
}`;
const PLANT_F = `#version 300 es
precision highp float; in vec2 vab; in vec3 vn; in float vz; flat in vec4 vk; flat in float vs; uniform vec3 uLight, uShade, uTile, uFlip; out vec4 o;
void main(){
  float a=vab.x, b=vab.y; vec3 n=normalize(vn); bool back=n.z<0.; if(back) n=-n;
  float l=clamp(dot(n,normalize(vec3(-.42,.68,.6)))*.62+.42,0.,1.), rim=pow(1.-n.z,2.5); vec3 c;
  if(vk.x<.5){
    float vein=.5+.5*cos(a*15.*(1.-.35*b)); vec3 p=mix(uLight, vec3(1.,.72,.84), (back?.5:.12)*smoothstep(.15,1.,b)+vz*.5*smoothstep(.2,1.,b));
    p=mix(p, vec3(.94,.95,.55), smoothstep(.24,.0,b)*.85); p*=1.-.055*vein*smoothstep(.95,.3,b)-.07*exp(-a*a*50.);
    c=mix(uShade*mix(vec3(1),p,.55), p, smoothstep(.12,.86,l)); c+=.10*rim*uLight;
    c=mix(c, mix(vec3(1), vec3(.122,.227,.478), smoothstep(.62,.72,max(abs(a),(b-.5)*1.6))), vk.w);
  } else if(vk.x<1.5){
    float side=abs(fract(b*7.-abs(a)*1.5)-.5); vec3 g=mix(vec3(.10,.36,.25), vec3(.47,.70,.33), smoothstep(.1,1.,l)); g=mix(g, vec3(.70,.84,.48), exp(-a*a*260.)*.6+smoothstep(.06,.0,side)*.16);
    c=g*mix(uShade*1.25,uLight,smoothstep(.0,.7,l)); if(back) c=mix(c,vec3(.55,.72,.55)*uLight,.4);
  } else if(vk.x<2.5) c=mix(vz<.5?vec3(.20,.42,.25):vec3(.86,.90,.72), vz<.5?vec3(.45,.65,.33):uLight, l)*mix(uShade*1.2,vec3(1),l);
  else if(vk.x>3.5) c=(back?mix(uFlip,vec3(1.,.82,.36),step(.5,vs)):uTile)*(.80+.20*smoothstep(.2,1.,n.z))+(back?0.:.10*(1.-n.z));
  else c=mix(vec3(.86,.60,.14),vec3(1.,.87,.42),l);
  o=vec4(c,1.);
}`;
const POST_V = `#version 300 es
void main(){ vec2 p = vec2((gl_VertexID<<1)&2, gl_VertexID&2); gl_Position = vec4(p*2.-1.,0.,1.); }`;
const POST_F = `#version 300 es
precision highp float;
uniform vec2 uRes, uLens, uOrigin, uSun; uniform float uDpr, uTime, uWave, uPlain, uLensR, uCell, uN, uNight; uniform vec3 uSky[4], uGlow, uInk; uniform vec4 uReal[6], uName; uniform vec3 uNameC; uniform float uTod, uNameIn, uVine; uniform vec4 uHey; uniform sampler2D uScript; uniform sampler2D uScene, uText; out vec4 o;
float h(vec2 p){ p=fract(p*vec2(123.34,456.21)); p+=dot(p,p+45.32); return fract(p.x*p.y); }
float ns(vec2 p){ vec2 i=floor(p), f=fract(p); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
vec2 uv(vec2 p){ return vec2(p.x, uRes.y/uDpr-p.y)*uDpr/uRes; }
vec4 at(vec2 p, float lod){ return textureLod(uScene, uv(p), lod); }
vec4 blur(vec2 p, float r, float lod){ vec4 s=at(p,lod)*2.; float w=2.; for(int i=0;i<10;i++){ float a=float(i)*2.4, d=sqrt((float(i)+.5)/10.)*r; s+=at(p+vec2(cos(a),sin(a))*d,lod); w+=1.; } return s/w; }
float fbm(vec2 p){ float a=.5,s=0.; for(int i=0;i<4;i++){ s+=a*ns(p); p=p*2.03+7.1; a*=.5; } return s; }
float ridge(float x, float s, float k){ return ns(vec2(x/s+k,k))*.65+ns(vec2(x/s*2.7+k,k+4.))*.35; }
float bird(vec2 p, vec2 at, float t){ vec2 g=floor((p-at)/3.5); float w=abs(g.x), f=sin(t); return step(w,3.)*step(abs(g.y+floor(w*f*.75+.5)),.1); }
// morning, afternoon and evening, all snapped to a pixel grid like the night stars
vec3 outdoors(vec2 p, vec2 R, vec3 c){
  const float Z=5.; vec2 q=(floor(p/Z)+.5)*Z; float T=uTime, y=q.y/R.y, m=min(R.x,R.y), dz=(h(q)-.5)*.05, wide=step(700.,R.x), sx=R.x*mix(.30,uTod>1.5?.575:.50,wide);
  vec3 plain=c; vec2 hd=max(max(uHey.xy-p,p-uHey.zw),0.); float words=1.-smoothstep(0.,m*.16,length(hd)), vine=1.-smoothstep(m*.13,m*.36,abs(p.x-uVine)); vine*=smoothstep(uHey.w-40.,uHey.w+40.,p.y+wide*9999.);
  float calm=max(words*.80,vine*.62);
  float part=.20*exp(-dot(q-uLens,q-uLens)/14000.);
  if(uTod<.5){ // sunrise
    vec2 s=vec2(sx, R.y*mix(1.06,.70,smoothstep(0.,6.,T))); float d=length(q-s), r=m*.105, a=atan(q.y-s.y,q.x-s.x);
    c=mix(c,vec3(1.,.90,.74),.62*exp(-d/(r*2.6))); c+=vec3(1.,.80,.52)*.16*step(.5+dz*2.,.5+.5*sin(a*14.+T*.22))*exp(-d/(r*3.4))*step(r*1.25,d);
    float v=fbm(vec2(q.x/380.+T*.022,q.y/52.))-part; c=mix(c,vec3(1.,.95,.93),step(.55+dz,v)*.62*smoothstep(.12,.3,y)); c=mix(c,vec3(1.,.86,.86),step(.50+dz,v)*(1.-step(.55+dz,v))*.4*smoothstep(.12,.3,y));
    c=mix(c,mix(vec3(1.,.97,.84),vec3(1.,.82,.52),smoothstep(-r,r,q.y-s.y)),step(d,r));
  } else if(uTod<1.5){ // big slow clouds
    vec2 w=vec2(q.x/300.+T*.030,q.y/125.)+3.; float v=fbm(w)-part-y*.10, up=fbm(w-vec2(.03,.13)); float on=step(.515+dz*.6,v);
    c=mix(c, mix(vec3(.74,.86,.99),vec3(1.),step(.0,v-up+.03+dz)), on*.92*smoothstep(.95,.7,y)); c=mix(c,vec3(.92,.96,1.),(1.-on)*step(.485+dz,v)*.45);
  } else { // sunset
    vec2 s=vec2(sx, R.y*mix(.56,.80,smoothstep(0.,9.,T))); float d=length(q-s), r=m*.17;
    c=mix(c,vec3(1.,.80,.50),.60*exp(-d/(r*1.9)));
    c=mix(c,mix(vec3(1.,.95,.68),vec3(1.,.52,.42),smoothstep(-r*.9,r,q.y-s.y+dz*90.)),step(d,r));
    float v=fbm(vec2(q.x/460.-T*.02,q.y/42.)+5.)-part; c=mix(c,vec3(1.,.72,.62),step(.55+dz,v)*.55*smoothstep(.16,.4,y)); c=mix(c,vec3(.80,.42,.66),step(.60+dz,v)*.5*smoothstep(.16,.4,y));
    float st=step(.9972,h(floor(p/Z)+3.)); c+=st*(.3+.3*sin(T*1.6+h(q)*40.))*smoothstep(.34,.05,y);
  }
  // birds, heading out in the morning and home in the evening
  float dir=uTod>1.5?-1.:1., n=uTod<.5?5.:uTod<1.5?3.:7.; for(float i=0.;i<7.;i++){ if(i>=n) break; float k=i-floor(n/2.), bx=mod(T*34.+R.x*.20,R.x*1.5)-R.x*.2; if(dir<0.) bx=R.x-bx;
    c=mix(c,vec3(.13,.18,.42),.62*bird(q,vec2(bx-dir*abs(k)*30.,R.y*mix(.035,.17,wide)+k*mix(9.,17.,wide)+sin(T*.9+i)*6.),T*7.+i*1.3)); }
  c=mix(c,plain,calm);
  // hills
  for(float i=0.;i<3.;i++){ float base=mix(.885,.985,i/2.)-(1.-wide)*.0, amp=mix(.13,.075,i/2.), top=R.y*(base-amp*ridge(q.x+i*300.+T*(1.+i),mix(330.,230.,i/2.),i*7.+2.));
    if(i>1.5) top-=6.*step(.45,h(vec2(floor(p.x/Z+sin(T*1.2+p.x/90.)*.8),3.)))+5.*sin(T*1.1+q.x/70.);
    top=floor(top/Z)*Z; vec3 g = uTod<.5 ? (i<.5?vec3(.90,.74,.84):i<1.5?vec3(.73,.68,.86):vec3(.47,.64,.66)) : uTod<1.5 ? (i<.5?vec3(.55,.77,.83):i<1.5?vec3(.47,.74,.56):vec3(.56,.80,.42)) : (i<.5?vec3(.80,.43,.56):i<1.5?vec3(.52,.29,.54):vec3(.27,.18,.42));
    float in_=step(top,q.y); g*=1.+.10*step(q.y,top+Z)+dz; if(uTod<.5) g=mix(g,vec3(1.,.93,.90),.55*smoothstep(R.y*.07,0.,abs(q.y-top-R.y*.05-sin(q.x/160.+T*.3+i)*8.))); c=mix(c,g,in_); }
  // what floats by: pollen, dandelion fluff, fireflies
  float S=uTod<1.5?84.:62.; vec2 mv=uTod<.5?vec2(6.,-9.):uTod<1.5?vec2(40.,8.):vec2(3.,-2.); vec2 f=q-mv*T, id=floor(f/S); float e=h(id+uTod*9.); if(e>.55){
    vec2 at=(id+.5+.32*vec2(sin(T*.7+e*50.),cos(T*.9+e*80.)))*S+mv*T; float on=step(max(abs(q.x-at.x),abs(q.y-at.y)),Z*(e>.9?1.:.55))*(1.-max(words,vine*.85));
    if(uTod<.5) c=mix(c,vec3(1.,.97,.80),on*.75*smoothstep(.3,.7,y)); else if(uTod<1.5) c=mix(c,vec3(1.),on*.9*smoothstep(.2,.5,y)); else { float b=(1.-max(words,vine*.7))*smoothstep(.1,.9,sin(T*1.7+e*70.))*smoothstep(.62,.8,y); c=mix(c,vec3(1.,.93,.45),on*b); c+=vec3(1.,.75,.25)*.28*b*exp(-dot(p-at,p-at)/160.); } }
  return c;
}
vec3 sky(vec2 p, vec2 R, float inside){
  float y=p.y/R.y + (ns(vec2(p.x/520.+uTime*.03, p.y/420.-uTime*.02))-.5)*.34;
  vec3 c=mix(uSky[0],uSky[1],smoothstep(0.,.42,y)); c=mix(c,uSky[2],smoothstep(.34,.76,y)); c=mix(c,uSky[3],smoothstep(.70,1.08,y));
  c=mix(c,uGlow,.20*exp(-dot(p-uSun,p-uSun)/(R.y*R.y*.07)));
  if(uNight>.5){ vec2 g=floor(p/5.); float st=step(.9972,h(g+3.))*(1.-.85*step(uHey.x-12.,p.x)*step(p.x,uHey.z+12.)*step(uHey.y-8.,p.y)*step(p.y,uHey.w+8.)); c+=st*(.35+.35*sin(uTime*1.6+h(g)*40.))*smoothstep(.75,.1,p.y/R.y); }
  if(uTod<2.5) c=outdoors(p,R,c);
  // my name in script: the J always, the rest only through the lens
  vec2 nq=(p-uName.xy)/uName.zw; if(nq.x>0.&&nq.x<1.&&nq.y>0.&&nq.y<1.){ vec2 sc=texture(uScript,nq).rg; float ink=max(sc.r*smoothstep(0.,.12,uNameIn*1.5-nq.x*1.6-(1.-nq.y)*.5+.1), sc.g*inside); c=mix(c,uNameC,ink); }
  return c;
}
void main(){
  vec2 R=uRes/uDpr, p=vec2(gl_FragCoord.x, uRes.y-gl_FragCoord.y)/uDpr; float lod0=log2(uDpr);
  vec3 bg=sky(p,R,0.), c=bg; float A=1.;
  float halo=blur(p,64.,5.5+lod0).a; c=mix(c,uGlow,halo*.42*(1.-uPlain));
  // out of focus flowers, with my words typed over them
  vec4 s=blur(p,8.,2.6+lod0); c=mix(c, s.rgb/max(s.a,.001), s.a*.93*(1.-uPlain));
  vec2 S=vec2(uCell,uCell*1.28), g=floor(p/S), m=(g+.5)*S; vec4 t=at(m,2.6+lod0); float lum=dot(t.rgb/max(t.a,.001),vec3(.3,.59,.11));
  float on=smoothstep(.32,.62,t.a), idx=mod(g.x+g.y*23.,uN); vec2 f=(p-g*S)/S; float size=mix(1.35,.95,smoothstep(.25,.9,lum)); f=(f-.5)*size+.5;
  float ink=(f.x<0.||f.x>1.||f.y<0.||f.y>1.)?0.:texture(uText,vec2((idx+f.x)/uN,f.y)).r; float tw=.93+.07*sin(uTime*2.+h(g)*30.);
  vec3 ik=mix(uInk, vec3(.17,.27,.62), smoothstep(.70,.92,lum));
  c=mix(c, ik, ink*on*tw*mix(1.,.82,smoothstep(.70,.92,lum))*(1.-uPlain));
  // a picked blossom stops being letters and turns real
  float real=0.; for(int i=0;i<6;i++) if(uReal[i].w>.01) real=max(real, uReal[i].w*smoothstep(1.,.78,length(p-uReal[i].xy)/uReal[i].z));
  { vec2 e=smoothstep(vec2(-46.),vec2(-18.),p-uName.xy)*smoothstep(vec2(-46.),vec2(-18.),uName.xy+uName.zw-p); real=max(real,e.x*e.y); }
  if(real>0.){ vec4 v=at(p,0.); c=mix(c, mix(bg,uGlow,halo*.35)*(1.-v.a)+v.rgb, real*(1.-uPlain)); }
  // the glass lens
  vec2 d=p-uLens; float r=length(d)/max(uLensR,.001), inl=smoothstep(1.,1.-1.5/max(uLensR,2.),r);
  if(uLensR>1.){
    c*=1.-.13*smoothstep(1.35,.9,length(p-uLens-vec2(5.,13.))/uLensR)*(1.-inl);
    if(r<1.02){ float bend=pow(min(r,1.),5.); vec2 q=uLens+d*(.80+.30*bend); vec2 ca=d/uLensR*bend*7.;
      vec4 a=at(q-ca,0.), b=at(q,0.), e=at(q+ca,0.); vec3 sc=sky(q,R,1.)*mix(1.03,1.,step(uTod,1.5)); vec3 v=vec3(a.r+sc.r*(1.-a.a), b.g+sc.g*(1.-b.a), e.b+sc.b*(1.-e.a));
      vec2 n=d/uLensR; v+=.30*smoothstep(.10,.0,abs(r-.88))*smoothstep(.55,1.,dot(normalize(n+.0001),normalize(vec2(-.6,-.8)))); v+=.13*smoothstep(.07,.0,abs(r-.9))*smoothstep(.7,1.,dot(normalize(n+.0001),normalize(vec2(.6,.8)))); v+=.10*bend;
      v=mix(v,vec3(1),.75*smoothstep(1.6/uLensR,.0,abs(r-1.+1.2/uLensR))); c=mix(c,v,inl); } }
  c+=(h(gl_FragCoord.xy+fract(uTime)*61.)-.5)*.035;
  // leaving: the sky breaks into shrinking squares, outwards from the blossom
  float Q=max(20.,R.x/56.); vec2 k=floor(p/Q); float far=length(max(uOrigin,R-uOrigin)), th=length((k+.5)*Q-uOrigin)/far*.8+h(k)*.2, z=clamp((uWave-th)/.16,0.,1.);
  vec2 w=abs(fract(p/Q)-.5); if(uWave>0.) A=step(max(w.x,w.y),.5*(1.-z))*step(z,.999);
  vec4 x=at(p,0.)*uPlain; o=vec4(c*A*(1.-x.a)+x.rgb, max(A,x.a));
}`;

/* ───── the vine ───── */
const LEAVES = [[.16, 1, 1.5], [.24, -1, 1.35], [.40, 1, 1.4], [.47, -1, 1.15], [.63, 1, 1.05], [.70, -1, .95], [.80, -1, .75], [.89, 1, .65]];
// where on the stem, which way it leans, twig length, size, how open, tilt
const BLOOMS = [[.34, -1.05, 1.0, .80, 1, .25], [.52, 1.0, .95, .92, 1, -.3], [.60, -.95, 1.05, .98, 1, .2], [.77, .95, .85, .82, 1, -.2], [.84, -.9, .75, .72, 1, .3], [.99, -.25, .5, .9, 1, .05],
  [.44, 1.25, .8, .62, 0, .2], [.72, -1.2, .7, .55, 0, .1], [.91, .8, .65, .5, 0, 0], [.95, -1.15, .6, .44, 0, 0]];

let running = null, live = null; // live: the copy running inside the computer
function start({ replay = false, dock = false } = {}) {
  if (running) return; if (live) { live.stop(); live = null; }
  const home = () => document.getElementById("screen"); let docked = false, dockAt = 0, seen = true, still = false;
  let tod = clock();
  const el = document.createElement("div"); el.className = "intro"; el.tabIndex = -1; el.setAttribute("role", "dialog"); el.setAttribute("aria-label", "hello from jasmine");
  el.innerHTML = `<canvas aria-hidden="true"></canvas>
    <div class="hey"><p class="hi in" style="animation-delay:.15s"></p><h2 class="name" aria-label="Jasmine"></h2>
      <div class="tell in" style="animation-delay:.9s"><div class="art"></div><p class="say" aria-live="polite">${LINE}</p></div>
      <div class="row in" style="animation-delay:1.1s"><button class="go">come on in</button><button class="tunes">with music ♪</button><button class="pick">pick a blossom</button></div></div>
    ${lab ? `<div class="looks" role="group" aria-label="compare skies">${TIMES.map((t, i) => `<button data-t="${i}">${t}</button>`).join("")}</div>` : ""}`;
  const $ = (s) => el.querySelector(s), cv = $("canvas"), go = $(".go"), say = $(".say");
  const gl = cv.getContext("webgl2", { alpha: true, premultipliedAlpha: true, antialias: false });
  if (!gl) return;
  if (!dock) root.classList.add("intro-on"); document.body.prepend(el); running = el;
  const prog = (vs, fs) => { const p = gl.createProgram(); for (const [t, s] of [[gl.VERTEX_SHADER, vs], [gl.FRAGMENT_SHADER, fs]]) { const h = gl.createShader(t); gl.shaderSource(h, s); gl.compileShader(h); if (!gl.getShaderParameter(h, gl.COMPILE_STATUS)) throw Error(gl.getShaderInfoLog(h)); gl.attachShader(p, h); } gl.linkProgram(p); return p; };
  const locs = (p) => new Proxy({}, { get: (c, n) => c[n] ??= gl.getUniformLocation(p, n) });
  let plant, post, done = false, raf = 0;
  try { plant = prog(PLANT_V, PLANT_F); post = prog(POST_V, POST_F); } catch (e) { console.warn("intro skipped:", e.message); el.remove(); running = null; root.classList.remove("intro-on"); return; }
  const P = locs(plant), U = locs(post);

  // one patch, drawn a few hundred times
  const NA = 12, NB = 14, vb = [], ix = []; for (let j = 0; j <= NB; j++) for (let i = 0; i <= NA; i++) vb.push(i / NA * 2 - 1, j / NB);
  for (let j = 0; j < NB; j++) for (let i = 0; i < NA; i++) { const a = j * (NA + 1) + i; ix.push(a, a + 1, a + NA + 1, a + 1, a + NA + 2, a + NA + 1); }
  const MAX = 760, FL = 14, inst = new Float32Array(MAX * FL); let n = 0;
  const vao = gl.createVertexArray(); gl.bindVertexArray(vao);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ARRAY_BUFFER, new Float32Array(vb), gl.STATIC_DRAW); gl.enableVertexAttribArray(0); gl.vertexAttribPointer(0, 2, gl.FLOAT, false, 0, 0);
  gl.bindBuffer(gl.ELEMENT_ARRAY_BUFFER, gl.createBuffer()); gl.bufferData(gl.ELEMENT_ARRAY_BUFFER, new Uint16Array(ix), gl.STATIC_DRAW);
  const ib = gl.createBuffer(); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferData(gl.ARRAY_BUFFER, inst.byteLength, gl.DYNAMIC_DRAW);
  [[1, 4, 0], [2, 4, 16], [3, 4, 32], [4, 2, 48]].forEach(([l, s, o]) => { gl.enableVertexAttribArray(l); gl.vertexAttribPointer(l, s, gl.FLOAT, false, FL * 4, o); gl.vertexAttribDivisor(l, 1); });
  const empty = gl.createVertexArray();
  const put = (p, L, q, kind, w, bend, tint = 0, seed = 0, extra = 0) => { if (n >= MAX || L < .002) return; inst.set([p[0], p[1], p[2], L, ...q, kind, w, bend, tint, seed, extra], n++ * FL); };

  let quality = 1, pace = .016, frames = 0, W, H, dpr, u, small, cell, msaa, fbo, tex, cx, base, top; const textTex = gl.createTexture(), nameTex = gl.createTexture(); let hey = [0, 0, 1, 1], box = [0, 0, 1, 1], tile = 8, tx0 = 0, ty0 = 0;
  function resize() {
    W = el.clientWidth; H = el.clientHeight; if (!W || !H) return; small = docked || W <= 700; dpr = Math.min(devicePixelRatio || 1, 2) * quality; cell = dpr < 1.3 && devicePixelRatio > 1.5 ? 11 : small ? 8 : 9;
    u = small ? Math.min(H / 15.5, W / 5.6) : Math.min(H / 9.6, W / 13); cx = small ? .55 : W / u * .215; base = -H / u / 2 - .6; if (docked) { cell = 6; u = H / 8.4; cx = W / u * .5 - 2.75; base = -H / u / 2 - .6; top = 2.75; } const hb = $(".hey"); if (!docked) top = small ? (H / 2 - hb.offsetTop - hb.offsetHeight) / u - 1.25 : 3.05;
    cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr);
    if (msaa) { gl.deleteFramebuffer(msaa.f); msaa.r.forEach((r) => gl.deleteRenderbuffer(r)); gl.deleteFramebuffer(fbo); gl.deleteTexture(tex); }
    msaa = { f: gl.createFramebuffer(), r: [] }; gl.bindFramebuffer(gl.FRAMEBUFFER, msaa.f);
    for (const [fmt, a] of [[gl.RGBA8, gl.COLOR_ATTACHMENT0], [gl.DEPTH_COMPONENT24, gl.DEPTH_ATTACHMENT]]) { const r = gl.createRenderbuffer(); msaa.r.push(r); gl.bindRenderbuffer(gl.RENDERBUFFER, r); gl.renderbufferStorageMultisample(gl.RENDERBUFFER, Math.min(4, gl.getParameter(gl.MAX_SAMPLES)), fmt, cv.width, cv.height); gl.framebufferRenderbuffer(gl.FRAMEBUFFER, a, gl.RENDERBUFFER, r); }
    tex = gl.createTexture(); gl.bindTexture(gl.TEXTURE_2D, tex); gl.texStorage2D(gl.TEXTURE_2D, Math.floor(Math.log2(Math.max(cv.width, cv.height))) + 1, gl.RGBA8, cv.width, cv.height);
    gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR_MIPMAP_LINEAR);
    fbo = gl.createFramebuffer(); gl.bindFramebuffer(gl.FRAMEBUFFER, fbo); gl.framebufferTexture2D(gl.FRAMEBUFFER, gl.COLOR_ATTACHMENT0, gl.TEXTURE_2D, tex, 0);
    // where my name sits, and the script version of it
    if (docked) { hey = [0, 0, 0, 0]; box = [-9999, -9999, 1, 1]; tx0 = ty0 = -9999; }
    else { const r = $(".hey").getBoundingClientRect(); hey = [r.left, r.top, r.right, r.bottom]; }
    if (!docked) { const nb = $(".name").getBoundingClientRect(); tile = parseFloat(getComputedStyle($(".name")).height) / 24; const pad = tile * 5; box = [nb.left - pad, nb.top - tile * 2, tile * 66, tile * 25];
    { const c = document.createElement("canvas"); c.width = box[2] * dpr; c.height = box[3] * dpr; const x = c.getContext("2d"), fs = tile * 19; x.scale(dpr, dpr); x.font = `400 ${fs}px "Pinyon Script", cursive`; x.globalCompositeOperation = "lighter";
      const bx = pad + tile * 1.5, by = tile * 17; x.fillStyle = "#f00"; x.fillText("J", bx, by); x.fillStyle = "#0f0"; tx0 = nb.left + tile * 14; ty0 = nb.top + tile * 9;
      const w = x.measureText("asmine").width, want = tile * 41; x.save(); x.translate(pad + tile * 13, by); x.scale(want / w, Math.min(1.35, want / w)); x.fillText("asmine", 0, 0); x.restore();
      gl.bindTexture(gl.TEXTURE_2D, nameTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE); }
    }
    // the letters
    const w = Math.round(cell * dpr), h = Math.round(w * 1.28), c = document.createElement("canvas"); c.width = w * WORDS.length; c.height = h; const x = c.getContext("2d"); x.fillStyle = "#fff"; x.font = `600 ${h * .92}px "JetBrains Mono", ui-monospace, monospace`; x.textAlign = "center"; x.textBaseline = "middle";
    [...WORDS].forEach((ch, i) => x.fillText(ch, (i + .5) * w, h * .54)); gl.bindTexture(gl.TEXTURE_2D, textTex); gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, c); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE); gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  }
  const X = (px) => (px - W / 2) / u, Y = (py) => (H / 2 - py) / u, sx = (p) => W / 2 + p[0] / (1 - p[2] / 16) * u, sy = (p) => H / 2 - p[1] / (1 - p[2] / 16) * u;
  document.head.append(bar); let pal; const setTime = (t) => { if (!docked) bar.content = SKY[t][0]; tod = t; pal = SKY[t].map(rgb); document.documentElement.dataset.sky = TIMES[t]; if (!docked) { $(".hi").textContent = HELLO[t]; if (!deck.length) $(".art").innerHTML = art(DRINK[t]); } if (home()) home().style.background = `linear-gradient(${SKY[t].slice(0, 4).join(",")})`; window.onSky?.(t, TIMES[t]); el.classList.toggle("day", t < 2); el.classList.toggle("eve", t === 2); if (!docked) el.style.background = `linear-gradient(${SKY[t].slice(0, 4).join(",")})`; el.querySelectorAll("[data-t]").forEach((b) => b.setAttribute("aria-pressed", +b.dataset.t === t)); };

  /* input: the lens chases the cursor. with no cursor it wanders over the flowers by itself */
  const M = { x: innerWidth * .7, y: innerHeight * .5, on: false, at: 0 }, lens = { x: 0, y: 0, vx: 0, vy: 0, r: 0 };
  let deck = [], wave = 0; const wind = { x: 0, v: 0 }; let touched = false, over = null;
  const tiles = []; let dotAt = 0; { let x = 0; NAME.forEach((g, i) => { const rows = g.split("|"); if (i === 3) dotAt = x + 1; rows.forEach((r, y) => [...r].forEach((c, k) => { if (c === "#") tiles.push({ x: x + k + .5, y: y + .5, ox: (Math.random() - .5) * 60, oy: -Math.random() * 60 - 30, vx: 0, vy: 0, s: Math.random(), hide: 0 }); })); x += rows[0].length + 1; }); }
  const blooms = BLOOMS.map(([t, lean, len, size, full, tilt], i) => ({ t, lean, len, size, full, tilt, i, open: 0, near: 0, ph: i * 1.7, fly: null, p: [0, 0, 0], e2: [0, 0, 0], q: [0, 0, 0, 1], grown: 0, away: 0 }));
  const nearest = (px, py, max) => { let b = null, d = max; for (const f of blooms) { if (!f.full || f.fly || f.grown < .8) continue; const e = Math.hypot(sx(f.p) - px, sy(f.p) - py); if (e < d) d = e, b = f; } return b; };
  const track = (e) => { const r = el.getBoundingClientRect(); M.x = e.clientX - r.left; M.y = e.clientY - r.top; M.on = true; M.at = performance.now(); };
  el.addEventListener("pointermove", (e) => { track(e); if (e.pointerType === "mouse") el.classList.toggle("fine", !e.target.closest("button")); touched = true; over = nearest(M.x, M.y, u * .95); el.classList.toggle("over", !!over); });
  el.addEventListener("pointerleave", () => { if (docked) { M.on = false; el.classList.remove("fine", "over"); } });
  el.addEventListener("pointerdown", (e) => { if (e.target.closest("button")) return; track(e); touched = true; const b = nearest(M.x, M.y, u * 1.05); if (b) return pick(b);
    if (M.x > tx0 - 20 && M.x < tx0 + tile * 42 && M.y > ty0 - tile * 3 && M.y < ty0 + tile * 8) for (const t of tiles) { const dx = tx0 + t.x * tile - M.x, dy = ty0 + t.y * tile - M.y, d = Math.hypot(dx, dy) + 8, f = 5200 / (d + 30); t.vx += dx / d * f + (Math.random() - .5) * 20; t.vy += dy / d * f - Math.random() * 26; } });
  el.addEventListener("click", (e) => { const t = e.target.closest("[data-t]"); if (t) { setTime(+t.dataset.t); params.set("time", TIMES[tod]); history.replaceState(null, "", "?" + params); } else if (e.target.closest(".go")) leave(); else if (e.target.closest(".tunes")) { window.tune?.(); leave(); } else if (e.target.closest(".pick")) { touched = true; const c = blooms.filter((b) => b.full && !b.fly && b.grown > .8); if (c.length) pick(c[Math.floor(Math.random() * c.length)]); } });
  el.addEventListener("wheel", (e) => { if (!docked && e.deltaY > 20 && time > .8) leave(); }, { passive: true });
  const key = (e) => { if (docked || exitAt || e.key === "Tab") return; e.stopPropagation(); const btn = e.target.closest?.(".intro button"); if (e.key === "Escape" || (!btn && (e.key === "Enter" || e.key === " "))) { e.preventDefault(); leave(); } };
  addEventListener("keydown", key, true);

  /* pick a blossom: it flutters off, and the hello changes to something about me, one letter at a time */
  let typing = 0;
  function tell(txt) { clearInterval(typing); let i = 0; say.setAttribute("aria-label", txt); say.textContent = ""; typing = setInterval(() => { i += 2; say.textContent = txt.slice(0, i); if (i >= txt.length) clearInterval(typing); }, 26); }
  function letGo(b, dur = 6.5) { wind.v += b.lean > 0 ? -1.1 : 1.1; b.fly = { t: 0, dur, x: b.p[0], y: b.p[1], z: b.p[2], vx: (Math.random() - .5) * 2, vy: 2.6, ph: 0, s: Math.random() * 6 }; }
  function pick(b) { if (!deck.length) deck = (docked ? FACTS.slice(5) : [...FACTS]).sort(() => Math.random() - .5); const [k, line] = deck.pop(); if (docked) { letGo(b, 4.5); return window.onBlossom?.(line, art(k)); } $(".art").innerHTML = art(k); tell(line); letGo(b); wave = time; $(".pick").textContent = "pick another"; }

  /* real loading progress: fonts plus the pictures you'd see first */
  let grow = 0, readyAt = 0, fonts = false, domDone = false, first = null, last = performance.now(), time = 0;
  const domReady = () => { domDone = true; if (docked || dock) return; for (const k of document.body.children) if (k !== el && k.tagName !== "SCRIPT") k.inert = true; el.focus({ preventScroll: true }); };
  if (document.readyState === "loading") addEventListener("DOMContentLoaded", domReady, { once: true }); else domReady();
  const letters = sheet.then(() => Promise.all(['100px "Pinyon Script"', '50px "Pixelify Sans"', '600 12px "JetBrains Mono"'].map((f) => document.fonts.load(f, "Jasmine"))));
  letters.then(() => !done && W && resize()).catch(() => {}); // late fonts still get drawn
  Promise.race([letters, new Promise((r) => setTimeout(r, 2500))]).catch(() => {}).then(() => { fonts = true; });
  const loaded = () => { if (docked) return 1; if (!domDone) return .3; first ||= [...document.images].filter((i) => i.getBoundingClientRect().top < innerHeight * 1.1); return .4 + (fonts ? .2 : 0) + .4 * (first.length ? first.filter((i) => i.complete).length / first.length : 1); };

  /* leaving */
  let exitAt = 0, R = null, S0 = 1;
  function leave() {
    if (exitAt || done || docked) return; if (!home()) return finish();
    exitAt = performance.now(); store.set(); clearInterval(typing); el.classList.add("out"); el.classList.remove("fine");
    for (const k of document.body.children) k.inert = false; document.activeElement?.blur?.(); bar.content = getComputedStyle(root).getPropertyValue("--s1").trim() || PAPER;
    root.classList.remove("intro-on"); root.classList.add("intro-fly"); scrollTo(0, 0);
    const r = home().getBoundingClientRect(); R = { x: r.left, y: r.top, w: r.width, h: r.height }; S0 = Math.max(W / R.w, H / R.h) * 1.02; Object.assign(el.style, { inset: "0 auto auto 0", width: W + "px", height: H + "px" });
  }
  // the page starts zoomed in on the computer's screen, and the sky shrinks along with it
  function pullBack(ex) {
    const e = ex < .1 ? 0 : clamp((ex - .1) / 1.15), z = e < .5 ? 4 * e * e * e : 1 - Math.pow(-2 * e + 2, 3) / 2, S = Math.exp(mix(Math.log(S0), 0, z)), f = (S0 - S) / (S0 - 1), c = [mix(W / 2, R.x + R.w / 2, f), mix(H / 2, R.y + R.h / 2, f)];
    const reach = (m, half, size) => (Math.max(Math.min(m + half, size) - m, m - Math.max(m - half, 0)) + 1) / (size / 2), E = Math.max(reach(c[0], R.w * S / 2, W), reach(c[1], R.h * S / 2, H)), w = Math.min(W, R.w * S / E), h = Math.min(H, R.h * S / E), rad = 14 * S / E;
    el.style.transform = `translate(${c[0] - W / 2}px,${c[1] - H / 2}px) scale(${E})`; el.style.clipPath = `inset(${(H - h) / 2}px ${(W - w) / 2}px round ${z < .02 ? 0 : rad}px)`; el.style.background = "none";
    const stage = document.querySelector(".stagehand"); if (stage) { stage.style.transformOrigin = `${R.x + R.w / 2 - stage.offsetLeft}px ${R.y + R.h / 2 - stage.offsetTop}px`; stage.style.transform = `translate(${c[0] - R.x - R.w / 2}px,${c[1] - R.y - R.h / 2}px) scale(${S})`; }
  }
  function moveIn() { // from the whole window into the computer
    docked = true; exitAt = 0; const st = document.querySelector(".stagehand"); if (st) st.style.transform = st.style.transformOrigin = "";
    root.classList.remove("intro-on", "intro-fly"); $(".hey")?.remove(); $(".looks")?.remove(); el.className = "intro docked"; el.removeAttribute("style"); el.removeAttribute("role"); el.removeAttribute("aria-label"); el.setAttribute("aria-hidden", "true"); bar.remove();
    home().prepend(el); running = null; live = api; deck = []; grow = 0; readyAt = 0; time = 1; dockAt = performance.now(); quality = 1; Object.assign(lens, { x: 0, y: 0, vx: 0, vy: 0, r: 0 }); M.on = false;
    for (const b of blooms) { b.fly = null; b.away = b.near = b.open = 0; } removeEventListener("keydown", key, true);
    new IntersectionObserver((es) => (seen = es[es.length - 1].isIntersecting)).observe(el); resize(); setTime(tod);
  }
  const api = { stop: () => finish(), sky: (t) => { setTime(t ?? (tod + 1) % 4); dockAt = performance.now(); if (still) freeze(); }, pick: () => { const c = blooms.filter((b) => b.full && !b.fly && b.grown > .8); if (c.length) pick(c[Math.floor(Math.random() * c.length)]); } };
  function finish() {
    if (done) return; done = true; cancelAnimationFrame(raf); clearInterval(typing); removeEventListener("resize", resize); removeEventListener("keydown", key, true);
    for (const k of document.body.children) k.inert = false; root.classList.remove("intro-on", "intro-fly"); const st = document.querySelector(".stagehand"); if (st) st.style.transform = "";
    el.remove(); bar.remove(); if (running === el) running = null; if (live === api) live = null; gl.getExtension("WEBGL_lose_context")?.loseContext();
  }

  /* drawing the vine. t runs 0 (off the bottom of the screen) to 1 (the tip, leaning toward the hello) */
  const stem = (t) => { const i = 1 - t, sway = Math.sin(time * .75 + t * 2) * .13 * t * t + wind.x * t * t, h = top - base;
    const c = [[cx + 1.0, base], [cx + 1.9, base + h * .42], [cx + .5, base + h * .72], [cx - 1.15, top]], w = [i * i * i, 3 * i * i * t, 3 * i * t * t, t * t * t];
    return [c.reduce((s, p, k) => s + p[0] * w[k], 0) + sway, c.reduce((s, p, k) => s + p[1] * w[k], 0) - Math.abs(sway) * .2, Math.sin(t * 5) * .22]; };
  const tube = (a, b, w0, w1, pale = 0) => { const d = [b[0] - a[0], b[1] - a[1], b[2] - a[2]], L = Math.hypot(...d); if (L < .001) return; const v = d.map((k) => k / L), w = 1 + v[1], q = w < .001 ? [1, 0, 0, 0] : [v[2], 0, -v[0], w], l = Math.hypot(...q); put(a, L * 1.06, q.map((k) => k / l), 2, w0, w1 / w0, 0, 0, pale); };
  function flower(p, q, s, open, ph, blush, tint = 0, flap = 0) { // open: 0 bud, 1 flat
    for (let g = 0; g < 5; g++) { const a = g * 1.25664, side = Math.abs(Math.sin(a)), wave = flap * (.5 + .5 * Math.sin(ph - (1 - side) * .7)) * mix(.45, 1.2, side), hinge = mix(1.5, .12, open) + wave, z = qmul(q, qz(a + (1 - open) * .5)), o = rot(z, 0, .09 * s, 0);
      put([p[0] + o[0], p[1] + o[1], p[2] + o[2]], .91 * s, qmul(z, qx(hinge)), 0, mix(.13, .315, open) * s, mix(.0, .22, open) * (1 - tint), tint, g * .21, blush); }
    const o = rot(q, 0, 0, .03 * s); put([p[0] + o[0], p[1] + o[1], p[2] + o[2]], .10 * s * smooth(.3, .8, open), q, 3, .10 * s, 0);
  }

  function frame(now) {
    if (done) return; if (!still) raf = requestAnimationFrame(frame); if (docked && !still && (!seen || now - last < 24 || !W)) return;
    const real_dt = clamp((now - last) / 1000, .001, .2), dt = Math.min(real_dt, .05); last = now; time += real_dt;
    // slow device? draw fewer pixels until it keeps up
    if (time > .5 && !exitAt && !docked) { pace += (real_dt - pace) * .06; if (++frames > 24 && pace > .024 && quality > .55) { quality *= .7; frames = 0; pace = .016; resize(); } }
    const ex = exitAt ? (now - exitAt) / 1000 / slow : 0; if (exitAt && ex > 1.3) { moveIn(); return; } if (exitAt) pullBack(ex);
    const goal = time > 6 ? 1 : Math.min(loaded(), smooth(-.7, 2.4, time) * 1.001); grow += (goal - grow) * Math.min(1, real_dt * 5); if (goal >= 1 && grow > .99) grow = 1;
    if (grow === 1 && !readyAt) { readyAt = now; if (!touched) setTimeout(() => !exitAt && !done && !docked && !blooms.some((b) => b.fly) && letGo(blooms[4], 9), 500); }
    if (readyAt && !touched && !docked && !lab && !replay && now - readyAt > 9000) leave();
    const back = exitAt ? smooth(.0, .85, ex) : 0, G = grow * (1 - back);

    // lens
    const idle = !M.on || (now - M.at > 6000 && !el.classList.contains("fine")), leg = Math.floor(time / 3.4) % 6, onName = leg === 3 && !docked, stop = blooms[[0, 2, 1, 1, 3, 5][leg]], wx = onName ? tx0 + tile * 41 * (time / 3.4 % 1) : sx(stop.fly ? stop.e2 : stop.p) + Math.sin(time * 1.1) * 16, wy = onName ? ty0 + tile * 3 : sy(stop.fly ? stop.e2 : stop.p) + Math.cos(time * .9) * 16, pull = idle ? 9 : 190, drag = idle ? 5.5 : 21;
    const tx = idle ? wx : M.x, ty = idle ? wy : M.y; if (!lens.x) lens.x = W / 2 + cx * u, lens.y = H * .6;
    lens.vx += ((tx - lens.x) * pull - lens.vx * drag) * dt; lens.vy += ((ty - lens.y) * pull - lens.vy * drag) * dt; lens.x += lens.vx * dt; lens.y += lens.vy * dt;
    const lr = exitAt ? 0 : smooth(.6, 1.6, time) * (docked ? H * .125 : small ? 54 : over ? 92 : 78); lens.r += (lr - lens.r) * Math.min(1, dt * (exitAt ? 14 : 8));

    { const near = !idle && !exitAt ? Math.exp(-(((lens.x - W / 2) / u - cx) ** 2) / 3) : 0; wind.v += (clamp(lens.vx / u, -14, 14) * near * .9 - wind.x * 26 - wind.v * 2.6) * dt; wind.x += wind.v * dt; }
    n = 0; const SEG = 34, real = new Float32Array(24); let rn = 0;
    let a = stem(0); for (let i = 1; i <= SEG; i++) { const t = i / SEG * Math.min(1, G * 1.12); const b = stem(t); if (t > (i - 1) / SEG * .001) tube(a, b, mix(.075, .03, t), mix(.075, .03, t)); a = b; }
    for (const [t, side, L] of LEAVES) { const g = smooth(t, t + .22, G * 1.22); if (g <= 0) continue; const p = stem(t), sw = Math.sin(time * 1.1 + t * 9) * .07, q = qmul(qz(-side * (mix(.2, 1.12, g) + sw)), qmul(qy(side * .45), qx(mix(-.6, .25, g)))); put(p, L * g * .92, q, 1, .30 * L * g, .55, 0, t); }
    for (const b of blooms) {
      const g = smooth(b.t * .92, b.t * .92 + .2, G * 1.22); b.grown = g; const s0 = stem(b.t);
      const sw = Math.sin(time * .9 + b.ph) * .06, dir = -b.lean + sw, L = b.len * g, end = [s0[0] - Math.sin(dir) * L, s0[1] + Math.cos(dir) * L * .8, s0[2] + .35 * g]; const mid = [mix(s0[0], end[0], .55), mix(s0[1], end[1], .4), s0[2] + .1];
      if (g > .02) { tube(s0, mid, .026, .022); tube(mid, end, .022, .03); const e2 = [end[0] - Math.sin(dir) * .16 * b.size, end[1] + Math.cos(dir) * .16 * b.size, end[2] + .12 * b.size]; tube(end, e2, .05 * b.size * g, .075 * b.size * g, b.full ? 1 : 0); b.e2 = e2; } else b.e2 = end;
      const close = !exitAt && !b.fly ? 1 - smooth(docked ? 20 : 60, docked ? 90 : 190, Math.hypot(sx(b.p) - lens.x, sy(b.p) - lens.y)) : 0; b.near += (close - b.near) * Math.min(1, dt * 5);
      const night = tod === 3 ? 1 : .9, want = b.full ? smooth(.45, 1, g) * night * (.86 + .14 * Math.sin(time * 1.3 + b.ph)) * (exitAt ? 1 - smooth(.1, .5, ex) : 1)   : smooth(.25, .9, b.near) * .85; b.open += (want - b.open) * Math.min(1, dt * 4); b.ph += dt * (1 + b.near * 9);
      const face = b.full ? qmul(qz(b.tilt + sw - b.lean * .25), qmul(qy(b.lean * .42 + (lens.x - sx(b.p)) / W * .5 * b.near), qx(-.42))) : qlerp(qmul(qz(dir), qx(-1.35)), qmul(qz(b.tilt), qx(-.42)), b.open);
      let p = b.e2, q = face, s = b.size * smooth(0, 1, g) * (b.full ? 1 : 1 + b.open * .35), flap = b.near * (b.full ? .42 : .15);
      if (b.fly) { const f = b.fly; f.t += dt; f.ph += dt * (13 + Math.hypot(f.vx, f.vy) * 1.5);
        const home = f.t > f.dur, calm = !idle && M.on, gx = home ? b.e2[0] : calm ? X(M.x) + Math.cos(time * 1.7 + f.s) * 1.25 : (small ? -1.7 : X(Math.max(hey[2], tx0 + tile * 46) + u * 1.75)) + Math.sin(time * .8 + f.s) * (small ? .5 : .6), gy = home ? b.e2[1] : calm ? Y(M.y) + Math.sin(time * 2.1 + f.s) * .95 : (small ? top - 2.2 : 2.2) + Math.sin(time * 1.5 + f.s) * .7;
        const k = home ? 7 + (f.t - f.dur) * 9 : 5; f.vx += ((gx - f.x) * k - f.vx * 3.6) * dt; f.vy += ((gy - f.y) * k - f.vy * 3.6 + Math.sin(f.ph) * 5) * dt; for (const c of blooms) if (c.fly && c !== b && !home) { const dx = f.x - c.fly.x, dy = f.y - c.fly.y, d = Math.hypot(dx, dy) + .05; if (d < 1.7) { f.vx += dx / d * (1.7 - d) * 26 * dt; f.vy += dy / d * (1.7 - d) * 26 * dt; } } { const px = sx([f.x, f.y, f.z]), py = sy([f.x, f.y, f.z]), m = u * .8; if (!home && px > hey[0] - m && px < Math.max(hey[2], tx0 + tile * 46) + m && py > hey[1] - m && py < hey[3] + m) { if (small) f.vy -= 45 * dt; else f.vx += 45 * dt; } } f.x += f.vx * dt; f.y += f.vy * dt; f.z = mix(f.z, home ? b.e2[2] : 1, Math.min(1, dt * 3));
        b.away += ((home && Math.hypot(gx - f.x, gy - f.y) < .5 ? 0 : 1) - b.away) * Math.min(1, dt * 5); p = [f.x, f.y, f.z]; q = qlerp(face, qmul(qz(clamp(-f.vx * .14, -.8, .8)), qx(-.62)), b.away); flap = b.away * .95; s *= mix(1, .8, b.away) * (1 - smooth(.1, .9, ex));
        if (home && Math.hypot(b.e2[0] - f.x, b.e2[1] - f.y) < .07) { b.fly = null; b.away = 0; }
        b.scale = s / b.size; b.p = p; b.q = q; if (s > .01) { flower(p, q, s, Math.max(b.open, .8 * b.away), f.ph, .25); if (rn < 6) real.set([sx(p), sy(p), s * u * 1.5, smooth(.1, .8, b.away)], rn++ * 4); } continue; }
      b.p = p; b.q = q; b.scale = s / b.size;
      if (s > .01) flower(p, q, s, b.open, b.ph, b.full ? .12 : .85, 0, flap);
      if (docked && b.full && rn < 6 && s > .01) real.set([sx(p), sy(p), s * u * 1.35, smooth(.3, .9, g)], rn++ * 4); // too small for letters: show the real flower
    }
    // my name: tiles fly in, flip over in a wave now and then, and step aside for the lens
    if (!docked) {
    if (time - wave > 16) wave = time;
    const outN = exitAt ? smooth(0, .55, ex) : 0;
    for (const t of tiles) { const go_ = time > .25 + t.x * .022 + t.s * .25; if (go_) { t.vx += (-t.ox * 60 - t.vx * 8.5) * dt; t.vy += (-t.oy * 60 - t.vy * 8.5) * dt; t.ox += t.vx * dt; t.oy += t.vy * dt; }
      const px = tx0 + t.x * tile + t.ox * tile * .1, py = ty0 + t.y * tile + t.oy * tile * .1 - outN * tile * (4 + t.s * 14), dl = Math.hypot(px - lens.x, py - lens.y), want = lens.r > 20 && dl < lens.r + tile * .4 ? 1 : 0; t.hide += (want - t.hide) * Math.min(1, dt * 16);
      const k = clamp((time - wave - .4 - t.x * .028 - t.y * .02) / .45), flip = k * k * (3 - 2 * k) * Math.PI * 2 + (Math.abs(t.ox) + Math.abs(t.oy)) * .12, vis = smooth(.2, .5, time - .15 - t.x * .02) * (1 - t.hide) * (1 - outN); if (vis < .02) continue;
      const w = tile * .94 / u * vis; put([X(px), Y(py), .02], w, qmul(qy(flip), qx(t.hide * 1.4)), 4, w, 0, 0, t.s); }
    // the dot on the i, and a tendril under it all
    { const dp = [X(tx0 + dotAt * tile), Y(ty0 - tile * 2.3 + Math.sin(time * 1.4) * tile * .25), .1], ds = tile * 2.5 / u * smooth(1.1, 1.9, time) * (1 - outN); if (ds > .01) flower(dp, qmul(qz(time * .35), qx(-.25)), ds, .86 + .14 * Math.sin(time * 1.6), time * 4, .35, 0, .22);
      const g = smooth(.9, 2.8, time) * (1 - outN), at = (t) => { const c = t > .8 ? (t - .8) / .2 : 0, a = c * 5.2, r = tile * 2.6 * (1 - c * .62), bx = tx0 + tile * mix(-1, 43, Math.min(t, .8) / .8), by = ty0 + tile * (8.1 + Math.sin(t * 13 + time * .8) * .55 * (1 - c)); return c ? [X(bx + Math.sin(a) * r), Y(by - tile * 2.6 + Math.cos(a) * r), .05] : [X(bx), Y(by), .05]; };
      let p0 = at(0); for (let i = 1; i <= 44; i++) { const p1 = at(i / 44 * g); tube(p0, p1, tile * .17 / u, tile * .15 / u); p0 = p1; }
      [[.12, 1], [.28, -1], [.46, 1], [.64, -1]].forEach(([t, side]) => { const k = smooth(t, t + .14, g); if (k > .01) put(at(t), tile * 3.1 / u * k, qmul(qz(side > 0 ? -1.0 + Math.sin(time + t * 9) * .1 : -2.2 + Math.sin(time + t * 9) * .1), qx(.2)), 1, tile * .95 / u * k, .4, 0, t); }); }
    }

    gl.bindFramebuffer(gl.FRAMEBUFFER, msaa.f); gl.viewport(0, 0, cv.width, cv.height); gl.clearColor(0, 0, 0, 0); gl.clear(gl.COLOR_BUFFER_BIT | gl.DEPTH_BUFFER_BIT); gl.enable(gl.DEPTH_TEST);
    gl.useProgram(plant); gl.uniform2f(P.uView, 2 * u / W, 2 * u / H); gl.uniform3fv(P.uLight, pal[4]); gl.uniform3fv(P.uShade, pal[5]); gl.uniform3fv(P.uTile, tod < 2 ? DAYINK : [1, 1, 1]); gl.uniform3fv(P.uFlip, FLIP); gl.bindVertexArray(vao); gl.bindBuffer(gl.ARRAY_BUFFER, ib); gl.bufferSubData(gl.ARRAY_BUFFER, 0, inst, 0, n * FL); gl.drawElementsInstanced(gl.TRIANGLES, ix.length, gl.UNSIGNED_SHORT, 0, n);
    gl.bindFramebuffer(gl.READ_FRAMEBUFFER, msaa.f); gl.bindFramebuffer(gl.DRAW_FRAMEBUFFER, fbo); gl.blitFramebuffer(0, 0, cv.width, cv.height, 0, 0, cv.width, cv.height, gl.COLOR_BUFFER_BIT, gl.NEAREST);
    gl.bindFramebuffer(gl.FRAMEBUFFER, null); gl.disable(gl.DEPTH_TEST); gl.useProgram(post); gl.bindVertexArray(empty);
    gl.activeTexture(gl.TEXTURE1); gl.bindTexture(gl.TEXTURE_2D, textTex); gl.uniform1i(U.uText, 1); gl.activeTexture(gl.TEXTURE2); gl.bindTexture(gl.TEXTURE_2D, nameTex); gl.uniform1i(U.uScript, 2); gl.uniform4f(U.uName, ...box); gl.uniform4f(U.uHey, ...hey); gl.uniform1f(U.uVine, W / 2 + (cx + .35) * u); gl.uniform3fv(U.uNameC, tod < 2 ? DAYINK : [1, 1, 1]); gl.activeTexture(gl.TEXTURE0); gl.bindTexture(gl.TEXTURE_2D, tex); gl.generateMipmap(gl.TEXTURE_2D); gl.uniform1i(U.uScene, 0);
    gl.uniform2f(U.uRes, cv.width, cv.height); gl.uniform2f(U.uLens, lens.x, lens.y); gl.uniform2f(U.uSun, lens.x, lens.y); gl.uniform2f(U.uOrigin, W / 2, H / 2); gl.uniform3fv(U["uSky[0]"], pal.slice(0, 4).flat()); gl.uniform4fv(U["uReal[0]"], real); gl.uniform3fv(U.uGlow, pal[6]); gl.uniform3fv(U.uInk, pal[7]);
    for (const [k, v] of [["uDpr", dpr], ["uTime", time], ["uLensR", lens.r], ["uCell", cell], ["uN", WORDS.length], ["uNight", tod === 3 ? 1 : 0], ["uTod", tod], ["uNameIn", docked ? 0 : smooth(.2, 1.3, time) * (exitAt ? 1 - smooth(0, .4, ex) : 1)], ["uPlain", smooth(0, .3, ex)], ["uWave", exitAt ? smooth(.8, 1.28, ex) * 1.18 : docked ? (1 - smooth(0, .7, (now - dockAt) / 1000)) * 1.18 : 0]]) gl.uniform1f(U[k], v);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  setTime(tod); resize(); addEventListener("resize", resize); cv.addEventListener("webglcontextlost", () => finish()); 
  // reduced motion: grow the vine out of sight and show one still picture of it
  function freeze() { still = true; let t = last; for (let i = 0; i < 90; i++) frame(t += 60); dockAt = 0; frame(t + 9e3); }
  if (dock) { moveIn(); if (reduced) { freeze(); addEventListener("resize", freeze); } }
  if (!still) raf = requestAnimationFrame(frame);
}

window.playIntro = () => { scrollTo(0, 0); start({ replay: true }); };
let flatSky = clock(); // no WebGL? the computer still gets a plain sky, and the buttons still work
const flat = (t) => { flatSky = t; const s = document.getElementById("screen"); if (s) s.style.background = `linear-gradient(${SKY[t].slice(0, 4).join(",")})`; window.onSky?.(t, TIMES[t]); };
window.jasmine = { sky: (t) => live ? live.sky(t) : flat(t ?? (flatSky + 1) % 4), pick: () => { if (live) return live.pick(); const [k, line] = FACTS[5 + Math.floor(Math.random() * (FACTS.length - 5))]; window.onBlossom?.(line, art(k)); } };
if (lab || (!reduced && !store.get() && !location.hash)) start();
else addEventListener("DOMContentLoaded", () => { start({ dock: true }); if (!live) flat(flatSky); });
})();
