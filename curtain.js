/* Живой бархатный занавес: рисуется шейдером поверх страницы, складки собираются и расходятся сами */
(function () {
  'use strict';
  const cv = document.getElementById('curtain');
  const still = new URLSearchParams(location.search).has('still');
  const calm = still || matchMedia('(prefers-reduced-motion: reduce)').matches;
  const gl = cv.getContext('webgl', { alpha: true, premultipliedAlpha: true, antialias: false, powerPreference: 'low-power' });

  const FS = `
precision highp float;
uniform vec2 R; uniform float T,O,K,D,W,H;
float hash(vec2 p){p=fract(p*vec2(123.34,456.21));p+=dot(p,p+45.32);return fract(p.x*p.y);}
vec4 over(vec4 a,vec4 b){return a+b*(1.-a.a);}
vec3 velvet(float h,float nx){
  vec3 c=mix(vec3(.010,.072,.054),vec3(.040,.235,.175),pow(h,1.15));
  c+=vec3(.10,.30,.225)*pow(abs(nx),5.)*h*.55;
  c+=vec3(.16,.34,.26)*pow(h,12.)*.30;
  return c;
}
vec3 gold(float k){return mix(vec3(.36,.23,.09),vec3(1.,.86,.58),k);}
void main(){
  vec2 f=gl_FragCoord.xy; vec2 p=f/R; float hp=R.x*.5;
  float x=abs(p.x*2.-1.), y=p.y, yt=R.y-f.y;
  vec4 c=vec4(0.);

  // кулисы
  float tie=.40;
  float top=smoothstep(tie,1.,y), bot=smoothstep(tie,0.,y);
  float w=W*(.60+.80*top*top+.26*bot*bot);
  float sway=sin(T*.7+y*4.)*.0022+sin(T*.43+y*9.)*.0012;
  float e=mix(-.03,1.-w,O)-K*.10*(1.-y)*(1.-y)+sway*(.4+O);
  float s=(x-e)/(1.03-e);
  float px=(x-e)*hp;
  if(px>0.){
    float N=clamp(hp/(66.*D),4.4,11.)*mix(1.,.62,O);
    float ph=s*N*6.2832+.55*sin(y*4.2+s*8.+T*.45)*(.35+abs(K))+1.1*sin(s*N*2.2+1.3);
    float h=.5+.5*cos(ph), nx=-sin(ph);
    vec3 v=velvet(h,nx);
    v*=mix(.62,1.16,smoothstep(0.,.85,y));
    v*=1.+.22*(1.-x);
    v+=(hash(floor(f*1.))-.5)*.018;
    // подхват шнуром
    float ty=tie+.018*(1.-s)*(1.-s)-.006; float td=abs(y-ty)*R.y/D;
    float on=smoothstep(.8,1.,O);
    if(td<5.5){float tw=.5+.5*sin((f.x+f.y*1.6)/D*.9);v=mix(v,gold(.25+.65*tw*(1.-td/6.)),on);}
    v*=1.-.45*on*exp(-max(0.,(ty-y))*R.y/D/16.)*step(y,ty);
    // кант и бахрома
    float ed=px/D;
    if(ed<7.){float tw=.5+.5*sin((f.y-px*1.2)/D*.75);v=gold(.22+.70*tw*(1.-abs(ed-3.5)/4.4));}
    float yb=f.y/D;
    if(yb>26.&&yb<33.){v=gold(.30+.55*(1.-abs(yb-29.5)/4.)*(.6+.4*h));}
    if(yb<26.){float st=.5+.5*sin(f.x/D*1.5);v=gold(.10+.50*st*h)*mix(.55,1.,yb/26.);}
    float a=smoothstep(0.,1.5,px);
    c=vec4(v*a,a);
  } else {
    // тень занавеса на сцену
    float sh=.62*exp(px/D/26.)*smoothstep(0.,.05,x);
    c=vec4(0.,0.,0.,sh);
  }

  // ламбрекен
  float nh=max(1.,floor(hp/(190.*D)+.5));
  float u=x*nh+.5, fr=fract(u);
  float arc=sin(3.14159*fr);
  float hh=H*D*(.70+.34*arc)+sin(T*.6+u*2.)*1.2*D;
  float q=yt/hh;
  if(q<1.){
    float ph=q*19.+arc*2.6+.4*sin(fr*6.28);
    float h=.5+.5*cos(ph), nx=-sin(ph);
    vec3 v=velvet(h*.85,nx)*(.66+.38*arc)*mix(.62,1.05,q);
    v+=(hash(floor(f))-.5)*.016;
    float bd=(hh-yt)/D;
    if(bd>8.&&bd<12.5)v=gold(.35+.55*(1.-abs(bd-10.2)/2.6));
    if(bd<8.){float st=.5+.5*sin(f.x/D*1.7);v=gold(.14+.55*st)*mix(.55,1.,bd/8.);}
    float a=smoothstep(0.,1.2,hh-yt);
    c=over(vec4(v*a,a),c);
  } else {
    float sh=.50*exp(-(yt-hh)/D/15.);
    c=over(vec4(0.,0.,0.,sh*(1.-c.a)),c);
  }
  gl_FragColor=c;
}`;

  const S = { O: calm ? 1 : 0, K: 0, ok: false };
  const api = { S, close: null, open: null, ready: null, calm };
  window.Curtain = api;

  if (!gl) { cv.remove(); document.documentElement.classList.add('no-gl'); api.close = api.open = () => Promise.resolve(); return; }

  const sh = (t, src) => { const o = gl.createShader(t); gl.shaderSource(o, src); gl.compileShader(o); if (!gl.getShaderParameter(o, gl.COMPILE_STATUS)) console.error(gl.getShaderInfoLog(o)); return o; };
  const pr = gl.createProgram();
  gl.attachShader(pr, sh(gl.VERTEX_SHADER, 'attribute vec2 a;void main(){gl_Position=vec4(a,0.,1.);}'));
  gl.attachShader(pr, sh(gl.FRAGMENT_SHADER, FS));
  gl.linkProgram(pr); gl.useProgram(pr);
  gl.bindBuffer(gl.ARRAY_BUFFER, gl.createBuffer());
  gl.bufferData(gl.ARRAY_BUFFER, new Float32Array([-1, -1, 3, -1, -1, 3]), gl.STATIC_DRAW);
  gl.enableVertexAttribArray(0); gl.bindAttribLocation(pr, 0, 'a'); gl.vertexAttribPointer(gl.getAttribLocation(pr, 'a'), 2, gl.FLOAT, false, 0, 0);
  const U = {}; for (const n of ['R', 'T', 'O', 'K', 'D', 'W', 'H']) U[n] = gl.getUniformLocation(pr, n);

  let q = Math.min(devicePixelRatio || 1, 1.5), vw = 0, vh = 0, wide = .06, val = 62;
  function size() {
    vw = cv.clientWidth; vh = cv.clientHeight;
    cv.width = Math.max(2, Math.round(vw * q)); cv.height = Math.max(2, Math.round(vh * q));
    gl.viewport(0, 0, cv.width, cv.height);
    const cs = getComputedStyle(document.documentElement);
    wide = (parseFloat(cs.getPropertyValue('--drape')) || 12) * 2 / vw;
    val = parseFloat(cs.getPropertyValue('--valance')) || 62;
  }
  function draw(t) {
    gl.uniform2f(U.R, cv.width, cv.height); gl.uniform1f(U.T, t); gl.uniform1f(U.O, S.O); gl.uniform1f(U.K, S.K);
    gl.uniform1f(U.D, q); gl.uniform1f(U.W, wide); gl.uniform1f(U.H, val);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }
  size(); draw(1);
  addEventListener('resize', () => { size(); draw(performance.now() / 1000); });

  let moving = false, last = 0, slow = 0, prev = 0;
  function loop(now) {
    requestAnimationFrame(loop);
    if (document.hidden) return;
    if (moving) {
      // если ноутбук не успевает, рисуем занавес чуть грубее
      const dt = now - prev; prev = now;
      if (dt > 30 && dt < 200 && ++slow > 10 && q > .7) { q = Math.max(.7, q * .75); slow = 0; size(); }
    } else if (now - last < 40) return;
    last = now; draw(now / 1000);
  }
  if (!calm) requestAnimationFrame(loop);

  const ease = t => t < .5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
  let run = 0;
  function to(v, ms) {
    if (calm) { S.O = v; S.K = 0; draw(1); return Promise.resolve(); }
    const id = ++run, from = S.O, t0 = performance.now(); moving = true; prev = t0; slow = 0;
    return new Promise(res => {
      let done = false;
      const fin = () => { if (done) return; done = true; if (id === run) { S.O = v; S.K = 0; moving = false; } res(); };
      (function step(now) {
        if (id !== run) return fin();
        const t = Math.min(1, (now - t0) / ms), k = ease(Math.max(0, t));
        S.O = from + (v - from) * k; S.K = Math.sin(Math.PI * Math.max(0, t)) * (v > from ? 1 : -.8);
        t < 1 ? requestAnimationFrame(step) : fin();
      })(t0);
      setTimeout(fin, ms + 400);
    });
  }
  api.open = (ms = 2300) => to(1, ms);
  api.close = (ms = 700) => to(0, ms);
  S.ok = true;
})();
