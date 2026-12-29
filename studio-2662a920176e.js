
const assets = JSON.parse(document.getElementById('assets').textContent);
function readAsset(name) {
  if (!Object.hasOwn(assets,name)) throw Error('Missing local asset '+name);
  const src = atob(assets[name]), bytes = new Uint8Array(src.length);
  for(let i=0;i<src.length;i++) bytes[i]=src.charCodeAt(i);
  return bytes.buffer;
}
function assetPath(url){
  return decodeURIComponent(new URL(url,document.baseURI).pathname.slice(new URL('.',document.baseURI).pathname.length));
}
// Public build only. Fetch individual notes or the selected original backing.
// Browser audio buffers detach on decode, so share the decoded buffer in the
// instrument caches instead of reusing a response's ArrayBuffer.
const studioFiles=JSON.parse(document.getElementById('media').textContent);
const tabURL=new URL(studioFiles.alpha,document.baseURI).href;
async function siteFile(name){
  if(!Object.hasOwn(studioFiles,name))throw Error('Unknown Studio file '+name);
  const response=await fetch(studioFiles[name],{credentials:'omit'});
  if(!response.ok)throw Error('Could not load '+name+' ('+response.status+')');
  return response;
}
async function localFile(url){
  const name=assetPath(url);
  return Object.hasOwn(assets,name)?new Response(readAsset(name)):siteFile(name);
}
let tryVorbis=!!document.createElement('audio').canPlayType('audio/ogg; codecs="vorbis"');
async function decodeSample(ctx,name){
  const load=async path=>ctx.decodeAudioData(await (await siteFile(path)).arrayBuffer());
  if(!name.endsWith('.ogg'))return load(name);
  // iPadOS releases differ in support for Ogg in Web Audio, even when
  // the media element recognizes it. Fall back on a real decoder failure.
  if(tryVorbis){
    try{return await load(name)}
    catch(err){if(err.name!=='EncodingError'&&err.name!=='NotSupportedError')throw err;tryVorbis=false}
  }
  return load(name.slice(0,-4)+'.mp3');
}

const noteBank = {"archtop": {"48": [{"cents": -7.5, "file": "archtop-48-0.mp3", "gain": 0.6082}, {"cents": -9.0, "file": "archtop-48-1.mp3", "gain": 0.5909}, {"cents": -7.5, "file": "archtop-48-2.mp3", "gain": 0.8834}], "51": [{"cents": -1.5, "file": "archtop-51-0.mp3", "gain": 0.6921}, {"cents": -1.5, "file": "archtop-51-1.mp3", "gain": 0.7802}, {"cents": -0.75, "file": "archtop-51-2.mp3", "gain": 0.8125}], "54": [{"cents": 0.5, "file": "archtop-54-0.mp3", "gain": 0.6278}, {"cents": 0.25, "file": "archtop-54-1.mp3", "gain": 0.6072}, {"cents": 1.25, "file": "archtop-54-2.mp3", "gain": 0.7171}], "57": [{"cents": -4.0, "file": "archtop-57-0.mp3", "gain": 0.6303}, {"cents": -3.75, "file": "archtop-57-1.mp3", "gain": 0.5774}, {"cents": -2.5, "file": "archtop-57-2.mp3", "gain": 0.6792}], "60": [{"cents": -1.75, "file": "archtop-60-0.mp3", "gain": 0.6043}, {"cents": -1.25, "file": "archtop-60-1.mp3", "gain": 0.5978}, {"cents": -0.5, "file": "archtop-60-2.mp3", "gain": 0.5942}], "63": [{"cents": -1.25, "file": "archtop-63-0.mp3", "gain": 0.5978}, {"cents": -1.25, "file": "archtop-63-1.mp3", "gain": 0.6135}, {"cents": -0.5, "file": "archtop-63-2.mp3", "gain": 0.6305}], "66": [{"cents": 3.0, "file": "archtop-66-0.mp3", "gain": 0.6212}, {"cents": 3.0, "file": "archtop-66-1.mp3", "gain": 0.5715}, {"cents": 4.0, "file": "archtop-66-2.mp3", "gain": 0.7928}], "69": [{"cents": -3.25, "file": "archtop-69-0.mp3", "gain": 0.5978}, {"cents": -2.0, "file": "archtop-69-1.mp3", "gain": 0.6467}, {"cents": -2.0, "file": "archtop-69-2.mp3", "gain": 0.7571}], "72": [{"cents": -3.5, "file": "archtop-72-0.mp3", "gain": 0.5275}, {"cents": -4.25, "file": "archtop-72-1.mp3", "gain": 0.4906}, {"cents": -1.75, "file": "archtop-72-2.mp3", "gain": 0.69}], "75": [{"cents": 0.0, "file": "archtop-75-0.mp3", "gain": 0.5195}, {"cents": 1.25, "file": "archtop-75-1.mp3", "gain": 0.4692}, {"cents": 2.0, "file": "archtop-75-2.mp3", "gain": 0.8436}], "78": [{"cents": 0.5, "file": "archtop-78-0.mp3", "gain": 0.3978}, {"cents": 0.75, "file": "archtop-78-1.mp3", "gain": 0.4462}, {"cents": 2.5, "file": "archtop-78-2.mp3", "gain": 0.7447}], "81": [{"cents": -1.0, "file": "archtop-81-0.mp3", "gain": 0.4422}, {"cents": -0.25, "file": "archtop-81-1.mp3", "gain": 0.4991}, {"cents": 1.0, "file": "archtop-81-2.mp3", "gain": 0.6105}], "84": [{"cents": -0.75, "file": "archtop-84-0.mp3", "gain": 0.6931}, {"cents": 0.0, "file": "archtop-84-1.mp3", "gain": 0.6871}, {"cents": -1.25, "file": "archtop-84-2.mp3", "gain": 0.7486}]}, "lift": {"48": [{"cents": 0, "file": "lift-48-0.mp3", "gain": 0.4503}], "51": [{"cents": 0, "file": "lift-51-0.mp3", "gain": 0.4976}], "54": [{"cents": 0, "file": "lift-54-0.mp3", "gain": 0.603}], "57": [{"cents": 0, "file": "lift-57-0.mp3", "gain": 0.395}], "60": [{"cents": 0, "file": "lift-60-0.mp3", "gain": 0.599}], "63": [{"cents": 0, "file": "lift-63-0.mp3", "gain": 0.5586}], "66": [{"cents": 0, "file": "lift-66-0.mp3", "gain": 0.5136}], "69": [{"cents": 0, "file": "lift-69-0.mp3", "gain": 0.5187}], "72": [{"cents": 0, "file": "lift-72-0.mp3", "gain": 0.6325}], "75": [{"cents": 0, "file": "lift-75-0.mp3", "gain": 0.6315}], "78": [{"cents": 0, "file": "lift-78-0.mp3", "gain": 0.6757}], "81": [{"cents": 0, "file": "lift-81-0.mp3", "gain": 0.7737}], "84": [{"cents": 0, "file": "lift-84-0.mp3", "gain": 0.5039}]}, "nylon": {"48": [{"cents": 3.5, "file": "nylon-48-0.mp3", "gain": 0.428}], "50": [{"cents": 6.25, "file": "nylon-50-0.mp3", "gain": 0.5701}], "52": [{"cents": 4.75, "file": "nylon-52-0.mp3", "gain": 0.5192}], "53": [{"cents": 6.25, "file": "nylon-53-0.mp3", "gain": 0.5582}], "54": [{"cents": 4.75, "file": "nylon-54-0.mp3", "gain": 0.4661}], "55": [{"cents": 2.25, "file": "nylon-55-0.mp3", "gain": 0.575}], "56": [{"cents": 6.25, "file": "nylon-56-0.mp3", "gain": 0.3921}], "57": [{"cents": 10.75, "file": "nylon-57-0.mp3", "gain": 0.4778}], "58": [{"cents": 12.25, "file": "nylon-58-0.mp3", "gain": 0.4246}], "59": [{"cents": 15.25, "file": "nylon-59-0.mp3", "gain": 0.4335}], "60": [{"cents": 8.75, "file": "nylon-60-0.mp3", "gain": 0.7037}], "61": [{"cents": 17.5, "file": "nylon-61-0.mp3", "gain": 0.5741}], "62": [{"cents": 8.0, "file": "nylon-62-0.mp3", "gain": 0.6548}], "63": [{"cents": 9.0, "file": "nylon-63-0.mp3", "gain": 0.4128}], "64": [{"cents": -0.75, "file": "nylon-64-0.mp3", "gain": 0.6184}], "65": [{"cents": 3.0, "file": "nylon-65-0.mp3", "gain": 0.6308}], "66": [{"cents": 3.0, "file": "nylon-66-0.mp3", "gain": 0.5195}], "67": [{"cents": 3.25, "file": "nylon-67-0.mp3", "gain": 0.5356}], "69": [{"cents": 4.75, "file": "nylon-69-0.mp3", "gain": 0.4035}], "70": [{"cents": 1.0, "file": "nylon-70-0.mp3", "gain": 0.8417}], "71": [{"cents": 14.75, "file": "nylon-71-0.mp3", "gain": 0.4932}], "72": [{"cents": 10.75, "file": "nylon-72-0.mp3", "gain": 0.8214}], "73": [{"cents": 9.75, "file": "nylon-73-0.mp3", "gain": 0.4622}], "74": [{"cents": 10.75, "file": "nylon-74-0.mp3", "gain": 0.5528}], "75": [{"cents": 4.0, "file": "nylon-75-0.mp3", "gain": 0.831}], "76": [{"cents": 5.75, "file": "nylon-76-0.mp3", "gain": 0.9342}], "77": [{"cents": -1.0, "file": "nylon-77-0.mp3", "gain": 0.5689}], "78": [{"cents": 1.0, "file": "nylon-78-0.mp3", "gain": 0.6382}], "79": [{"cents": -0.75, "file": "nylon-79-0.mp3", "gain": 0.4642}], "80": [{"cents": -2.0, "file": "nylon-80-0.mp3", "gain": 0.4542}], "81": [{"cents": 9.0, "file": "nylon-81-0.mp3", "gain": 0.5671}], "82": [{"cents": 4.5, "file": "nylon-82-0.mp3", "gain": 0.5968}], "83": [{"cents": 3.5, "file": "nylon-83-0.mp3", "gain": 0.7886}], "84": [{"cents": 6.75, "file": "nylon-84-0.mp3", "gain": 1.0277}]}, "bridge": {"48": [{"file": "48-01.mp3", "cents": -4.9, "gain": 1.5124}, {"file": "48-02.mp3", "cents": -2.51, "gain": 1.4785}], "50": [{"file": "50-01.mp3", "cents": -2.14, "gain": 1.1777}, {"file": "50-02.mp3", "cents": 0.79, "gain": 1.2044}], "52": [{"file": "52-01.mp3", "cents": 1.0, "gain": 1.3586}, {"file": "52-02.mp3", "cents": 3.33, "gain": 1.2557}], "55": [{"file": "55-01.mp3", "cents": -7.06, "gain": 1.4378}, {"file": "55-02.mp3", "cents": -0.32, "gain": 1.3344}], "59": [{"file": "59-01.mp3", "cents": -0.08, "gain": 1.2955}, {"file": "59-02.mp3", "cents": -0.01, "gain": 1.8261}], "61": [{"file": "61-01.mp3", "cents": -0.16, "gain": 1.8751}, {"file": "61-02.mp3", "cents": 0.22, "gain": 2.2354}], "64": [{"file": "64-01.mp3", "cents": -1.55, "gain": 1.1189}, {"file": "64-02.mp3", "cents": -2.32, "gain": 1.8118}], "67": [{"file": "67-01.mp3", "cents": 0.02, "gain": 1.3215}, {"file": "67-02.mp3", "cents": 0.16, "gain": 1.3263}], "71": [{"file": "71-01.mp3", "cents": -0.73, "gain": 1.0843}, {"file": "71-02.mp3", "cents": 0.03, "gain": 1.0713}], "72": [{"file": "72-01.mp3", "cents": -1.54, "gain": 1.1434}, {"file": "72-02.mp3", "cents": -1.01, "gain": 1.5269}], "74": [{"file": "74-01.mp3", "cents": 2.88, "gain": 0.893}, {"file": "74-02.mp3", "cents": 3.06, "gain": 0.9732}], "77": [{"file": "77-01.mp3", "cents": 1.52, "gain": 1.0756}, {"file": "77-02.mp3", "cents": 2.06, "gain": 0.825}], "80": [{"file": "80-01.mp3", "cents": -0.28, "gain": 0.8318}, {"file": "80-02.mp3", "cents": 0.74, "gain": 0.8378}], "82": [{"file": "82-01.mp3", "cents": 2.55, "gain": 0.8515}, {"file": "82-02.mp3", "cents": -0.07, "gain": 1.3431}], "85": [{"file": "85-01.mp3", "cents": -2.04, "gain": 1.2792}, {"file": "85-02.mp3", "cents": -3.6, "gain": 1.573}]}};
// The pack's cells own the rhythm. AlphaTex adds per-string playing techniques.
// No computer clock or timers drive the audio. Render one exact loop at a time.
function makeGuitar(bank, decodeFile) {
  const rate = 44100;
  const tuning = [40, 45, 50, 55, 59, 64];
  const decoded = new Map();
  const roots = Object.fromEntries(Object.keys(bank).map(k=>[k,Object.keys(bank[k]).map(Number)]));
  const sounds = {
    // Based on the chosen round-two C touch. Keep the attack and shorten
    // the room so the release is clear over an acoustic piano.
    picked: {name:'Fingerstyle',description:'Clean finger attack with a short room',
      source:'archtop',room:.143,cutoff:5250,decay:.63,onset:.006,top:.49,mid:-3.15,
      lift:.035,hold:.185,fade:.925,swell:.08,travel:.26,vibrato:.85,motion:5.15,stroke:1},
    warm: {name:'Warm clean', description:'Rounded, close finger attack',
      source:'archtop', room:.142, cutoff:4400, decay:1.12, onset:.0045, top:.39, mid:-2.3,
      lift:.065, hold:.49, fade:.90, swell:.02, vibrato:1, stroke:0},
    steel: {name:'Steel', description:'Pedal-like swell into held notes',
      source:'archtop', room:.205, cutoff:4500, decay:1.46, onset:.034, top:.39, mid:-3.2,
      lift:.021, hold:.90, fade:.966, swell:.49, vibrato:.67, stroke:2},
    round: {name:'Round', description:'Intimate, dark and dry',
      source:'nylon', room:.094, cutoff:2790, decay:1.05, onset:.009, top:.30, mid:-1.8,
      lift:.042, hold:.64, fade:.923, swell:.10, vibrato:1, stroke:0},
    singing: {name:'Singing', description:'Gentle pick, supported sustain and a hint of width',
      source:'archtop', room:.195, cutoff:3030, decay:1.29, onset:.021, top:.30, mid:-3.8,
      lift:.031, hold:.82, fade:.96, swell:.30, vibrato:1.22, stroke:1}
  };
  function sample(take) {
    if (!decoded.has(take.file)) {
      const ctx = new OfflineAudioContext(1, 1, rate);
      decoded.set(take.file, decodeFile(ctx, 'instruments/' + take.file)
        .then(b => b.getChannelData(0)).catch(err => { decoded.delete(take.file); throw err; }));
    }
    return decoded.get(take.file);
  }
  function score(phrase, lines) {
    const tex = [...phrase.tex.matchAll(/(\d+)\.([1-6])\b(?:\{([^}]*)\})?/g)];
    const notes = [], prev = [];
    for (const [bar, cells] of phrase.cells.entries()) {
      const i = bar + phrase.from;
      const step = (lines[i+1] - lines[i])/16;
      for (const [pos, string, fret, len, bend, release] of cells) {
        const token = tex[notes.length];
        if (!token || +token[1] !== fret || 6-token[2] !== string)
          throw Error('Tab and performance data disagree at note ' + (notes.length+1));
        const flags = (token[3] || '').split(/\s+/);
        const at = lines[i]-lines[phrase.from]+pos*step;
        const n = { at, length: len*step, string, midi: tuning[string]+fret, bend, release,
          vibrato: flags.includes('v'), scoop: flags.includes('sib'), slide: flags.includes('sl'),
          hammer: flags.includes('h'), accent: pos%4 === 0, bar, pos,
          upper:cells.some(c=>c[0]===pos && c[1]<string),
          lower:cells.some(c=>c[0]===pos && c[1]>string) };
        const last = prev[string];
        if (last) last.nextOnString = at;
        if (last && Math.abs(last.at + last.length - at)<.004 && (last.hammer || last.slide)) {
          last.target = n.midi-last.midi;
          n.legato = last.slide ? 'slide' : 'hammer';
        }
        prev[string] = n;
        notes.push(n);
      }
    }
    if (tex.length !== notes.length) throw Error('Incomplete performance data');
    return notes;
  }
  const smooth = x => x<=0 ? 0 : x>=1 ? 1 : x*x*(3-2*x);
  function nearest(group, midi) {
    return roots[group].reduce((a,b)=>Math.abs(midi-b)<Math.abs(midi-a) ? b : a);
  }

  // Movement is in score time, vibrato in wall time. The target pitch is
  // already stationary when the hand starts adding vibrato.
  function pitch(n, time, speed, voice) {
    const t = time*speed, d = n.length;
    let p = 0;
    if (n.scoop) {
      // A slide-in crosses frets quickly and settles before the note blooms.
      const x = t/Math.min(voice==='steel' ? .126 : .079,d*.24);
      p -= 1.15*(1-smooth((x-.16)/.37)) + .80*(1-smooth((x-.58)/.42));
    }
    if (n.bend) {
      const travel = Math.min(d*.51,sounds[voice].travel ?? (voice==='steel' ? .55 : .48));
      const x = (t-.095*d)/travel;
      p += n.bend*(.72*smooth(x)+.28*smooth((x-.15)/.58));
      p += .024*smooth((x-.8)/.2)*(1-smooth((x-1)/.32));
      if (n.release) p -= n.bend*smooth((t/d-.69)/.285);
    }
    if (n.slide && n.target) {
      const x = 1+(t-d)/Math.min(.122,d*.68);
      const steps = Math.abs(n.target);
      const crossed = steps*smooth(x);
      p += Math.sign(n.target)*(Math.floor(crossed)+smooth((crossed%1-.17)/.67));
    }
    if (n.vibrato || n.bend) {
      const start = n.bend ? Math.min(.70*d,(sounds[voice].travel ?? .48)+.205) : Math.min(.22,d*.35);
      const age = Math.max(0, time-start/speed);
      const phase = age*((sounds[voice].motion ?? 4.74)+.11*(n.midi%5))+.09*Math.sin(age*5);
      const depth = sounds[voice].vibrato*(n.vibrato ? .16 : .117)*smooth(age/.21);
      p += depth*(.22+.78*Math.sin(2*Math.PI*phase))*(n.release ? 1-smooth((t/d-.7)/.25) : 1);
    }
    return p;
  }

  function plan(notes, shift, voice, source=sounds[voice].source) {
    const repeats = {};
    return notes.map((n,i)=>{
      const midi = n.midi+shift;
      const root = nearest(source,midi);
      const count = repeats[midi] || 0;
      repeats[midi] = count+1;
      const takes = bank[source][root];
      const stroke = sounds[voice].stroke;
      const strong = stroke===2 && takes.length>2 && n.length>.31 && !n.legato &&
        !n.upper && !n.lower && !n.vibrato;
      const take = takes[strong || (voice==='picked'&&n.handGain>1.09&&takes.length>2)?2:(count+stroke)%Math.min(2,takes.length)];
      const release = bank.lift[nearest('lift',midi)][0];
      const next = notes[i+1];
      const change = next && !n.upper && !n.lower && next.string!==n.string;
      // Different strings can overlap. The same string has to stop first.
      const reach = n.nextOnString===undefined ? Infinity : n.nextOnString-n.at;
      const detached = !n.bend && !n.vibrato && !n.legato && n.length>.28 && n.pos!==0;
      const gap = n.legato || n.target!==undefined ? 0 :
        detached ? Math.min(n.length*.16,.081) : Math.min(n.length*.085,.043);
      const gate = n.bend || n.legato || n.target!==undefined || n.upper || n.lower ||
        n.vibrato || n.length>.65 ? 1 : sounds[voice].gate ?? 1;
      const stop = Math.min(reach,n.length*gate+(voice==='steel' ? .013 : change && !detached ? .023 : -gap));
      const timeFeel = n.pos===0 ? 0 : .007*Math.sin(n.at*4.8) + (n.pos%4===0 ? .002 : .009);
      const offset = timeFeel + (n.upper ? (voice==='steel' ? .002 : .011) : 0);
      let touch = n.pos===0 ? 1.05 : n.accent ? .97 : n.pos%2===0 ? .85 : .78;
      touch *= 1+.055*Math.sin(i*3.1+n.at*2.4);
      if(n.legato) touch *= n.legato==='slide' ? .79 : .86;
      if(n.lower) touch *= n.bend ? .84 : .64;
      if(n.upper) touch *= .76;
      if(n.bend || n.length>.7) touch *= 1.05;
      if(n.length<.24 && !n.legato) touch*=.90;
      const semitones = midi-root-take.cents/100;
      return {n, root, offset:n.handOffset??offset,stop:n.handGain?Math.min(n.length,reach):stop,
        touch:n.handGain??touch,count,take,semitones,release,
        data:sample(take), lift:sample(release)};
    });
  }

  function sustainCurve(y, repeat, sustain) {
    const interval=1024, frames=Math.ceil(repeat/interval)+2;
    const curve=new Float32Array(frames);
    let reference=0;
    for(let i=0;i<frames;i++) {
      const left=Math.max(0,i*interval-2205),right=Math.min(y.length,i*interval+2205);
      let energy=0;
      for(let j=left;j<right;j++) energy+=y[j]*y[j];
      const rms=Math.sqrt(energy/(right-left));
      if(i<=3) reference=Math.max(reference,rms);
      const target=Math.min(3.8,(reference/Math.max(.005,rms))**sustain);
      curve[i]=i===0 ? 1 : .76*curve[i-1]+.24*target;
    }
    return x=>{
      const pos=Math.min(x,repeat)/interval, i=Math.floor(pos);
      return curve[i]+(pos-i)*(curve[i+1]-curve[i]);
    };
  }

  function playString(dry, part, y, lift, speed, tone) {
    const p=sounds[tone];
    const {n, root, stop, offset, touch, count, take, semitones, release}=part;
    const frames = dry.length;
    const start = Math.round(rate*Math.max(0,n.at/speed+offset));
    const duration = stop/speed;
    const tail = n.target!==undefined ? .013 : tone==='picked'?Math.min(.31,duration*1.4):Math.min(.085,duration*.22);
    const samples = Math.ceil((duration+tail)*rate);
    const legato = n.legato;
    const attack = legato ? .009 : Math.min(p.onset,duration*(p.attackLimit ?? .14));
    // Retain the real pick transient except when a finger changes a sounding note.
    let pos = legato ? (n.legato==='slide' ? .062 : .029)*rate : 1;
    const period = rate/(440*2**((root+take.cents/100-69)/12));
    const span = Math.round(Math.round(.205*rate/period)*period);
    const repeat = Math.round(Math.min(y.length*.68,rate*.84));
    const hold = (duration+tail)*2**((semitones+(n.bend||0))/12) > repeat/rate;
    const fade = p.fade;
    const gain = take.gain*touch;
    // A bent note or a held harmony gets slow, limited gain recovery.
    // Measure each string separately so the lower voice cannot duck the upper.
    const holdGain = n.length>.21 ? sustainCurve(y, repeat,
      Math.min(.94,p.hold+(n.bend || n.upper ? .12 : 0))) : null;
    const rise = Math.min(duration*.44,.255);
    const step = 2**(semitones/12);
    const swell = (n.lower || n.upper ? p.pedal ?? p.swell : p.swell) * Math.min(1,duration/.48);
    let low = 0, decay = 1;
    for(let j=0;j<samples && pos<y.length-2;j++) {
      const t = j/rate;
      const damper=tone==='picked'&&t>duration?Math.exp(-1.9*(t-duration)/tail)*(1-smooth((t-duration)/tail)):1-smooth((t-duration)/tail);
      const env = smooth(t/attack)*damper*(1-swell*(1-smooth(t/rise)));
      const k = pos|0, f = pos-k;
      let v = y[k]+(y[k+1]-y[k])*f;
      if (hold && pos>repeat-.06*rate) {
        const next = y[k-span]+(y[k+1-span]-y[k-span])*f;
        const u = smooth(1+(pos-repeat)/(.06*rate));
        v += (next*fade-v)*u;
        if(pos>=repeat) { pos-=span; decay*=fade; }
      }
      // A muted attack and a fading top end give connected notes a new
      // fingering without a second pick. The dynamics precede the room send.
      const bright = (legato ? .21 : p.top)*(1-.29*smooth(t/.12));
      low += bright*(v-low);
      const strength = holdGain ? holdGain(j*step) : 1;
      if(n.handGain&&start+j>=frames)break;
      dry[(start+j)%frames] += low*env*gain*strength*decay;
      const drift = .009*Math.sin(count*2.7+n.string)*smooth(t/.12);
      pos += 2**((semitones+pitch(n,t,speed,tone)+drift)/12);
    }
    if (n.target===undefined && n.length>.16) {
      const end = start+Math.round(duration*rate), amount = p.lift*touch*release.gain;
      for(let j=0;j<lift.length;j++) {
        if(n.handGain&&end+j>=frames)break;
        dry[(end+j)%frames] += amount*lift[j]*smooth(j/60);
      }
    }
  }
  function filter(ctx, type, hz, gain=0, q=.707) {
    const node=ctx.createBiquadFilter();
    node.type=type;
    node.frequency.value=hz;
    node.gain.value=gain;
    node.Q.value=q;
    return node;
  }

  // Short reflections give the note a location. The stereo tail is diffuse,
  // with the high end dying away faster than the body of the guitar.
  function space(ctx,p) {
    const ir=ctx.createBuffer(2,Math.floor(p.decay*rate),rate);
    let seed=137;
    for (let side=0;side<2;side++) {
      const d=ir.getChannelData(side);
      let filtered=0;
      for (let i=0;i<d.length;i++) {
        const t=i/rate;
        seed=(Math.imul(1664525,seed)+1013904223)>>>0;
        const v=seed/2147483648-1;
        filtered+=(v-filtered)*.236;
        d[i]=smooth((t-.023)/.045)*(.041*filtered*Math.exp(-6.9*t/p.decay)
            +.009*(v-filtered)*Math.exp(-13.8*t/p.decay));
      }
      const times=side ? [.0132,.0225,.0398,.0614,.085] : [.0101,.0287,.0359,.0522,.079];
      times.forEach((t,i)=>d[Math.floor(rate*t)]+=[.36,-.259,.18,-.15,.09][i]);
    }
    const reverb=ctx.createConvolver();
    reverb.normalize=false;
    reverb.buffer=ir;
    return reverb;
  }
  function levelPick(dry) {
    // Slow optical-style leveling preserves the transient and keeps quiet
    // sustained notes audible. One pass around the seam primes the detector.
    let power = 0;
    for(let i=-Math.min(dry.length,rate);i<dry.length;i++) {
      const x=dry[i<0 ? i+dry.length : i];
      const c=x*x>power ? .0022 : .00017;
      power+=c*(x*x-power);
      if(i>=0) dry[i]=x/(1+power/.056)**.31;
    }
  }
  async function render(notes, frames, shift, speed, tone) {
    const p=sounds[tone];
    const dry=new Float32Array(frames);
    const parts=plan(notes,shift,tone);
    await Promise.all(parts.flatMap(part=>[part.data,part.lift]));
    for(const part of parts) playString(dry,part,await part.data,await part.lift,speed,tone);
    if (p.layer) {
      // Both pickups or courses follow the same individual string bends.
      const course=new Float32Array(frames);
      const layer=plan(notes,shift+p.layer.shift,tone,p.layer.source);
      for(const part of layer) {
        part.offset+=p.layer.delay;
        playString(course,part,await part.data,await part.lift,speed,tone);
      }
      for(let i=0;i<frames;i++) dry[i]+=p.layer.gain*course[i];
    }
    if(tone==='round') {
      // Keep the rounded nylon attack, then carry the note with the pickup.
      const electric=new Float32Array(frames);
      const layer=plan(notes,shift,'warm');
      await Promise.all(layer.map(part=>part.data));
      for (const part of layer) playString(electric,part,await part.data,await part.lift,speed,'warm');
      for(let i=0;i<frames;i++) dry[i]=.72*dry[i]+.40*electric[i];
    }
    levelPick(dry);
    const ctx=new OfflineAudioContext(2,frames+Math.ceil(rate*p.decay),rate);
    const input=ctx.createBufferSource();
    input.buffer=ctx.createBuffer(1,frames,rate);
    input.buffer.copyToChannel(dry,0);
    const direct=input.connect(filter(ctx,'highpass',85))
      .connect(filter(ctx,'peaking',820,p.mid,.78))
      .connect(filter(ctx,'lowpass',p.cutoff));
    direct.connect(ctx.destination);
    if (tone==='singing' || p.width) {
      // Two faint, slowly drifting reflections leave the dry centre intact.
      for (const side of [-1,1]) {
        const shimmer=ctx.createDelay(), pan=ctx.createStereoPanner(), mix=ctx.createGain();
        shimmer.delayTime.value=side<0 ? .018 : .025;
        pan.pan.value=side*.84;
        mix.gain.value=p.width ?? .086;
        const drift=ctx.createOscillator(), depth=ctx.createGain();
        drift.frequency.value=side<0 ? .49 : .61;
        depth.gain.value=.00055*side;
        drift.connect(depth).connect(shimmer.delayTime);
        drift.start();
        direct.connect(shimmer).connect(pan).connect(mix).connect(ctx.destination);
      }
    }
    const send=direct.connect(filter(ctx,'highpass',195)).connect(filter(ctx,'lowpass',4650));
    const wet=ctx.createGain();
    wet.gain.value=p.room;
    send.connect(space(ctx,p)).connect(wet).connect(ctx.destination);
    input.start();
    const result=await ctx.startRendering();
    const channels=[0,1].map(c=>{
      const y=result.getChannelData(c);
      if(!notes[0]?.handGain)for(let i=frames;i<y.length;i++) y[i%frames]+=y[i];
      return y.subarray(0,frames);
    });
    let energy=0,peak=0;
    for (const ch of channels) for(const v of ch) {
      energy+=v*v;
      peak=Math.max(peak,Math.abs(v));
    }
    const gain=Math.min(.83/peak,.103/Math.sqrt(energy/(2*frames)));
    for(const ch of channels) for(let i=0;i<frames;i++) ch[i]*=gain;
    return channels;
  }
  return {sounds,score,pitch,render};
}

// Original flatpicking studies. The pitches are diatonic degrees, 1 being
// the root. Durations are eighth notes. A leading > accents a stroke.
const linesForPicking=[
  ['Briar path','run','Pick the high answer lightly. Pull through the quick descending pairs into the low G.',
    'r >-2 -1:.5 1:.5 2:.5 3:.5 >5:1.5 3:.5 2:.5 3:.5 5 | >8:2 7:.5 5:.5 6:.5 5:.5 3 2:.5 1:.5 >2:1.5 3:.5 | 1:.5 -1:.5 -2 -4:.5 -2:.5 -1:.5 1:.5 >-1:1.5 -2:.5 -3:.5 -4:.5 -5 | >-6:5 r:3'],
  ['Bell tree','roll','Let the open strings overlap. Carry the low moving voice through the repeated high notes.',
    'r:1.5 -2:.5 1:.5 3:.5 >5 3:.5 1:.5 -1:.5 1:.5 3:.5 >6:1.5 | 5:.5 3:.5 1 2:.5 3:.5 >5 3:.5 2:.5 1:.5 -2:.5 >-1:2 | r:.5 1:.5 3:.5 5:.5 >8:1.5 6:.5 5 3:.5 2:.5 1:.5 -1:.5 -2 | 1:5 r:3'],
  ['Foxglove','lilt','Lean on the long sixth. Keep the two little pickups much quieter than the melody.',
    'r:.5 2:.5 3 5:.5 6:2.5 5 3:.5 2:.5 1 | 3:1.5 2:.5 1:.5 -1:.5 1 >5:2 r 3:.5 5:.5 | >6:1.5 8:.5 9 8:.5 6:.5 5:1.5 3:.5 2:.5 3:.5 5 | >1:5 r:3'],
  ['Back porch','answer','Leave the first call hanging on the second. Answer with a low walk and a long tonic.',
    'r 5:.5 6:.5 >8:1.5 5:.5 3 1:.5 3:.5 2:2 | r:2 -2:.5 -1:.5 1:.5 2:.5 >3:1.5 2:.5 1 -1:.5 -2:.5 | -4:.5 -2:.5 -1:.5 1:.5 3:1.5 2:.5 >1:3 r'],
  ['Orchard light','roll','A high melody over a ringing open string. Lean into the offbeats.',
    'r >3 5 8 6 5 >3 2 | 1 3 5 >6:1.5 5:.5 3 2 1 | >-2 1 2 3 5 3 >2:1.5 3:.5 | 2 -2 -1 0 >1:3 r'],
  ['The long way','run','Start below the beat, climb in pairs and let the high answer settle.',
    'r:2 -2 -1 >1 2 3 5 | >6:1.5 5:.5 3 2 3 5 >8:2 | 7 6 5 3 >4 3 2 0 | 1:3 r'],
  ['Open window','lilt','Let the long notes breathe between the groups of three.',
    '>5:3 3 2 1 >2 3 | 5:2 6 8 >9:2 8 6 | 5 3 4 2 >1:3 r'],
  ['Half past','run','Accent the unexpected landing. Keep the descending pairs light.',
    'r 5:.5 6:.5 >8 5 6 3 >5 2 | 3 1 2 -2 >1 -1 -2:2 | >-4 -3 -2 -1 1:3 r'],
  ['River crossing','roll','Alternate bass and treble strings, then bring the voices together.',
    '>1 3 5 -2 3 >6 -1 3 | >5 1 3 8 5 >6 3 2 | >1:2 -2 -1 1:3 r'],
  ['Under the bridge','answer','Answer the question an octave lower with a strong downbeat.',
    '>8:2 7 5 6:1.5 5:.5 3 2 | 3:3 r >1 0 -2 -1 | 1:1.5 0:.5 -2 -4 >-6:3 r'],
  ['Sunday train','run','Give the pickup a lift, then ease through the last turnaround.',
    'r -4 -3 -2 >1:1.5 2:.5 3 2 | >5 3 2 1 -1 -2 >-4 -2 | -3 -4 -5 -4 >-6:3 r'],
  ['Pine shade','lilt','Sing the first three notes. Let the answer arrive a little late.',
    'r >3 5 6:3 5 3 | >2:1.5 1:.5 -1 -2 1:2 3 2 | 1:3 r'],
  ['Side road','answer','Two short calls, then a running descent back to the root.',
    '>3 2 5:2 r 3 2 6 | 5:2 r 8 >7 5 6 3 | >5 2 3 0 1:3 r'],
  ['Lanterns','roll','Group the first six notes in threes across the beat.',
    '>3 5 8 >2 5 7 1 3 | >6 -1 1 5 >3 -2 1 2 | 3:2 2 0 >1:3 r'],
  ['Last ferry','lilt','Leave space after the pickup. Connect the two descending thirds.',
    'r 1 3 5 >8:3 7 | 6 4 5 3 >2:2 0 -2 | >1:3 r'],
  ['Switchback','run','Keep the sixteenth-note turns quiet and land the longer notes.',
    '>1:1.5 2:.5 3 5 3 2 1 -1 | -2 -4 -3 -1 >1 2 3 4 | >5:2 3 2 1:3 r'],
  ['Skipping stones','roll','Accent each new top note and leave the bass light.',
    '>5 1 3 >6 1 3 >8 3 | 5 9 5 6 >8 5 3 5 | 6 3 2 0 1:3 r'],
  ['One more mile','answer','Play a short question. Change direction on the second answer.',
    'r 2 >3 5 6:2 3 5 | >2:3 1 r 2 3 5 | >6:1.5 8:.5 7 6 5 3 2 0 | 1:3 r'],
  ['Yellow birch','run','Follow the descending sequence, then answer in the low register.',
    '>8 6 7 5 6 4 5 3 | >4:1.5 3:.5 2 1 -1 1 2 -2 | 3 2 1 0 >1:3 r'],
  ['Nightfall','lilt','Keep the opening still. Let the last low note ring.',
    '>3:3 5 6:2 5 3 | 1 2 3:2 r -1 1 -2 | >-4 -5 -4 -2 -6:3 r']
];
const modeBook={
 'Major':[0,2,4,5,7,9,11], 'Mixolydian':[0,2,4,5,7,9,10], 'Dorian':[0,2,3,5,7,9,10],
 'Natural minor':[0,2,3,5,7,8,10], 'Lydian':[0,2,4,6,7,9,11], 'Phrygian':[0,1,3,5,7,8,10],
 'Locrian':[0,1,3,5,6,8,10], 'Major pentatonic':[0,2,4,7,9], 'Minor pentatonic':[0,3,5,7,10],
 'Blues':[0,3,5,6,7,10], 'Harmonic minor':[0,2,3,5,7,8,11]
};
const keyNames='C C# Db D Eb E F F# Gb G Ab A Bb B'.split(' ');
function studyLabel(pitch,spec) {
  const step=(pitch-pitchClass(spec.key))%12;
  const index=modeBook[spec.mode].indexOf(step);
  const name=index<0?pitchNames[pitch%12]:scaleNames(spec)[index];
  return name.replaceAll('b','♭').replaceAll('#','♯');
}
const toneNames=['Round','Balanced','Crisp'];
const pitchNames='C C# D D# E F F# G G# A A# B'.split(' ');
const defaultBrief={key:'G',mode:'Major',bpm:106,feel:'All',tone:'Vary',swing:0,example:'',exact:'',lock:true,finish:'',bends:false};
function pitchClass(key) {
  return ('C D EF G A B'.indexOf(key[0].toUpperCase())+(key[1]==='b'?-1:key[1]==='#'?1:0)+12)%12;
}
function octaveName(pitch) { return pitchNames[pitch%12]+(Math.floor(pitch/12)-1); }
function scaleNames(config) {
  const scale=modeBook[config.mode], root=pitchClass(config.key);
  const letters='CDEFGAB';
  const degrees=scale.length===7?[0,1,2,3,4,5,6]:config.mode==='Major pentatonic'?[0,1,2,4,5]:
    config.mode==='Blues'?[0,2,3,4,4,6]:[0,2,3,4,6];
  return scale.map((step,i)=>{
    const letter=letters[(letters.indexOf(config.key[0])+degrees[i])%7];
    const diff=(root+step-pitchClass(letter)+18)%12-6;
    return letter+(diff<0?'b':'#').repeat(Math.abs(diff));
  });
}
function studyPitch(degree,cfg) {
  const root=pitchClass(cfg.key),scale=modeBook[cfg.mode];
  const d=degree-1;
  // Seven-degree shapes keep the same overall register in pentatonic modes.
  const idx=scale.length===7?d:Math.round(d*scale.length/7);
  const home=48+root+(root<4?12:0);
  let p=home+12*Math.floor(idx/scale.length)+scale[(idx%scale.length+scale.length)%scale.length];
  while(p<40)p+=12;
  return p;
}
function writtenEvents(source,cfg,typed=false) {
  let previous;
  const allowed=modeBook[cfg.mode], root=pitchClass(cfg.key);
  const tokens=source.replaceAll('♯','#').replaceAll('♭','b').split(/[\s,|]+/).filter(Boolean);
  if(tokens.length>80)throw Error('Use up to 80 notes or rests per loop.');
  return tokens.map(word=>{
    const match=/^(>?)(r|-?\d+|[A-Ga-g][b#]?[2-6]?)(?:~([12]))?(?:\+([A-G][b#]?[2-6]))?(?::(\d*\.?\d+))?$/i.exec(word);
    if(!match)throw Error('Check “'+word+'”. Try G3 B3 D4:2 or r for a rest.');
    const [,accent,note,bend,second,count]=match, units=Number(count||1);
    if(['Electric','Piano'].includes(cfg.tone)&&(units<.1||units>8))throw Error('Note lengths run from 0.1 to 8 eighth notes.');
    if(cfg.tone==='Piano'&&bend)throw Error('A piano cannot bend a string. Use separate notes or choose guitar.');
    if(!['Electric','Piano'].includes(cfg.tone)&&(units<.5||units>8))throw Error('Lengths run from 0.5 to 8 eighth notes.');
    if(second&&(!typed||!['Fiddle','Piano','Electric'].includes(cfg.tone)||note.toLowerCase()==='r'))throw Error('Choose Electric, Piano or Fiddle for paired notes.');
    if(note.toLowerCase()==='r') {
      if(bend)throw Error('Put the bend on a played note.');
      return {units};
    }
    let pitch;
    if(typed) {
      const parts=/^([a-gA-G])([b#]?)([2-6]?)$/.exec(note);
      if(!parts)throw Error('Use letter notes, for example G3 B3 D4.');
      const [,letter,acc,oct]=parts;
      const pc='C D EF G A B'.indexOf(letter.toUpperCase())+(acc==='#'?1:acc==='b'?-1:0);
      pitch=pc+12*(Number(oct||3)+1);
      if(!oct)pitch+=12*Math.round(((previous??studyPitch(1,cfg))-pitch)/12);
    }else pitch=studyPitch(+note,cfg);
    if(pitch===40&&bend)throw Error('A bend needs a fretted note above open E2.');
    if(pitch<40 || pitch+Number(bend||0)>86)throw Error('Choose pitches from E2 to D6.');
    if(cfg.lock)for(const n of [pitch,pitch+Number(bend||0)]) {
      if(!allowed.includes((n-root)%12))throw Error(octaveName(n)+' is outside '+cfg.key+' '+cfg.mode+'. Change the note or allow accidentals.');
    }
    previous=pitch;
    const event={pitch,bend:Number(bend||0),accent:!!accent,units};
    if(second)event.other=writtenEvents(second,cfg,true)[0].pitch;
    return event;
  });
}
function compileLine(template,cfg,index) {
  const [title,style,tip,pattern]=template;
  const eighth=30/cfg.bpm;
  let events=writtenEvents(pattern,cfg);

  let fixed=0;
  if(!cfg.exact&&cfg.example) {
    const example=writtenEvents(cfg.example,cfg,true);
    if(example.length>10)throw Error('Use up to 10 notes or rests for the opening. For a longer line, use Exact notes.');
    fixed=example.length;
    events.splice(0,fixed,...example);
  }
  if(!cfg.exact&&cfg.finish) {
    const last=events.findLast(n=>n.pitch);
    const final=writtenEvents(cfg.finish,cfg,true);
    if(!last||final.length!==1||!final[0].pitch)throw Error('End on a single pitch such as G3.');
    last.pitch=final[0].pitch;
    last.bend=0;
  }
  if(!cfg.exact&&cfg.bends) {
    const tail=events.findLastIndex(n=>n.pitch);
    const choices=events.slice(fixed,tail).filter(n=>n.pitch>47&&n.pitch<78);
    const fits=(n,b)=>modeBook[cfg.mode].includes((n.pitch+b-pitchClass(cfg.key))%12);
    const target=choices.find(n=>n.units>=1.5&&fits(n,2))||choices.find(n=>n.units>=1&&fits(n,2))||
      choices.find(n=>fits(n,1)||fits(n,2));
    if(target)target.bend=fits(target,2)?2:1;
  }
  if(cfg.exact)events=writtenEvents(cfg.exact,cfg,true);
  if(!events.some(n=>n.pitch))throw Error('Include at least one note.');
  if(cfg.tone==='Piano'&&events.some(e=>e.bend))throw Error('Turn off bends to play piano.');
  if(cfg.tone==='Fiddle') {
    if(!cfg.exact)throw Error('Choose the Fiddle example or enter exact notes for this instrument.');
    for(const e of events.filter(e=>e.pitch)) {
      if(e.pitch<55 || e.pitch+e.bend>81 || e.other && (e.other<55 || e.other>81))
        throw Error('Choose fiddle notes from G3 to A5.');
      if(e.other && Math.abs(e.other-e.pitch)<2)throw Error('Choose two distinct notes for a double stop.');
    }
  }
  const notes=[],velocity=[];
  let ticks=0;
  // The swing map is continuous, including sixteenths on either side of the offbeat.
  const stamp=t=>eighth*(t+cfg.swing*Math.min(t%2,2-t%2));
  const breath=t=>cfg.exact?0:eighth*.022*Math.sin(t*3.7)+eighth*.017*Math.sin(t*1.6);
  const at=t=>stamp(t)+breath(t);
  for(const event of events) {
    const {pitch,units,bend,accent}=event;
    const on=at(ticks),off=at(ticks+units);
    if(pitch) {
      const n=[on,off,pitch,bend||0];
      if(event.other)n.push(event.other);
      notes.push(n);
      const weight=accent?1.065:ticks%4===0?.975:ticks%2===0?.915:units<1?.744:.84;
      velocity.push(weight*(cfg.exact?1:1+.048*Math.sin(ticks*1.1)));
    }
    ticks+=units;
  }
  const bowStudy=cfg.tone==='Fiddle'&&cfg.exact===fiddleLine;
  if(bowStudy) {
    for(let i=0;i<notes.length;i++) {
      const n=notes[i];
      const slurred=i>0&&Math.abs(notes[i-1][1]-n[0])<.001;
      n[0]+=bowOffsets[i]/1000;
      if(slurred)notes[i-1][1]=n[0];
      velocity[i]=bowWeights[i];
    }
  }
  let duration=Math.max(at(ticks),stamp(ticks))+(events.at(-1).pitch ? .15 : 0);
  if(['Electric','Piano'].includes(cfg.tone))duration=+duration.toFixed(9);
  if(duration>28)throw Error('Please shorten this phrase to 28 seconds or less.');
  const tone=cfg.tone==='Vary'?['Round','Balanced','Round','Crisp'][index%4]:cfg.tone;
  const spec={notes,velocity,tone,duration,events,bpm:cfg.bpm,key:cfg.key,mode:cfg.mode,swing:cfg.swing,style};
  if(bowStudy)spec.bowStudy=true;
  // Pitch-only edits keep the performed rhythm and piano accompaniment.
  const sameTiming=line=>{
    if(cfg.swing||!cfg.exact||events.at(-1).pitch)return false;
    const rhythm=line.split(' ').map(t=>Number(t.split(':')[1]));
    return rhythm.length===events.length&&events.every((e,i)=>
      (e.pitch||i===rhythm.length-1)&&e.units===rhythm[i]);
  };
  if(tone==='Electric'&&sameTiming(returnLine)){
    spec.returning=true;
    for(let j=0;j<notes.length;j++){
      const row=returnRight[j];
      notes[j][0]=row[0]*60/cfg.bpm;
      notes[j][1]=(row[0]+row[3])*60/cfg.bpm;
      velocity[j]=row[2]/85;
    }
  }
  if(tone==='Piano'&&sameTiming(porchLine))spec.porch=true;
  if(spec.returning||spec.porch)spec.bassShift=sessionShift(cfg.key);
  if(['Fiddle','Piano','Electric'].includes(tone)&&positions(notes,0,tone!=='Electric').some(n=>n.string===null))
    throw Error('This double stop cannot be shown on two guitar strings. Try a different octave.');
  const serial=JSON.stringify(spec);
  let code=0;
  for(let i=0;i<serial.length;i++)code=(Math.imul(31,code)+serial.charCodeAt(i))|0;
  const id='line-'+(code>>>0).toString(36);
  const itemTitle=spec.returning?'On the way back':spec.porch?'Passing light':bowStudy?'Redbud':cfg.exact?'Your line':title;
  const instruction=(spec.returning||spec.porch)&&cfg.key!=='G'?'Listen for the chord change under the long note, then answer over the same changes.':spec.returning?'Keep the G still above the whole-step bend. Let the next phrase wait until the chord turns.':spec.porch?'Let the C♯ diminished chord pull into G over D. Answer the piano with the top notes first.':bowStudy?'Hold the A steady as F slides up to F♯. Answer the same move an octave higher over D.':cfg.exact?'Your notes, in the order you wrote them.':
    cfg.example?'Keep the opening steady. Listen for where this answer changes direction.':
    cfg.key==='G'&&cfg.mode==='Major'&&!cfg.finish?tip:
    {run:'Keep the short turns light and play through to the landing.',roll:'Let adjacent strings ring as you change the melody.',
     lilt:'Sing the long notes. Let the shorter ones lead into them.',answer:'Listen for the space between the call and its answer.'}[style];
  const cut={notes,start:0,end:duration,score:spec,key:cfg.key+(/minor|dorian/i.test(cfg.mode)?'m':''),
    sound:[{Round:-34,Balanced:-28,Crisp:-21,Electric:-33,Piano:-31,Fiddle:-27}[tone],{Round:1.5,Balanced:3,Crisp:5,Electric:2.1,Piano:2.8,Fiddle:2}[tone]],tip:instruction};
  return {id,cut,i:index,take:{title:itemTitle,id,duration,clips:[cut]}};
}
function createStudies(cfg) {
  const templates=linesForPicking.filter(t=>cfg.feel==='All'||t[1]===cfg.feel);
  if(cfg.exact) return [compileLine(templates[0],cfg,0)];
  return templates.map((t,i)=>compileLine(t,cfg,i));
}
function reloadStudies(cfg) {
  const studies=createStudies(cfg);
  takeQueue.splice(0,takeQueue.length,...studies,...recordedEntries);
  heardTakes.clear();
  for(const c of takeQueue)heardTakes.set(c.id,c);
  describeClips();
}

// Type 0 score, 480 ticks per beat. Use a separate channel for held harmony and
// explicitly set its pitch wheel range to two semitones (RPN 0).
function scoreMidi(score) {
  const tempo=Math.round(6e7/score.bpm);
  const isBow=score.tone==='Fiddle';
  const piano=score.tone==='Piano',electric=score.tone==='Electric';
  const track=[0,255,81,3,tempo>>16,(tempo>>8)&255,tempo&255,0,192,piano?0:electric?27:isBow?110:25];
  if(electric)track.push(0,193,27,0,194,0);
  if(piano)track.push(0,193,0,0,194,0);
  if(isBow)track.push(0,193,110);
  for(const [controller,value] of [[101,0],[100,0],[6,2],[38,0],[101,127],[100,127]]) {
    track.push(0,176,controller,value);
  }
  let previous=0;
  function add(seconds,...bytes) {
    const tick=Math.max(previous,Math.round(seconds*score.bpm*8));
    let delta=tick-previous;
    previous=tick;
    const vlq=[delta&127];
    while((delta>>=7)>0)vlq.unshift(128|(delta&127));
    track.push(...vlq,...bytes);
  }
  if(electric) {
    const events=keyStrokes(score).filter(n=>n.hand===2).flatMap(({start,hold,pitch,v,hand})=>
      [[start,144+hand,pitch,v],[start+hold,128+hand,pitch,0]]);
    for(const n of electricNotes(score)){
      const lane=n.handOffset?1:0;
      const t=Math.max(0,n.at+n.handOffset);
      events.push([t,144+lane,n.midi,Math.min(127,Math.round(n.handGain*86))]);
      if(n.bend||n.vibrato||n.slide) {
        for(let k=0;k<64;k++){
          const offset=n.length*k/64;
          const semitones=guitar.pitch(n,offset,1,'picked');
          const wheel=Math.max(0,Math.min(16383,8192+Math.round(4096*semitones)));
          events.push([t+offset,224+lane,wheel&127,wheel>>7]);
        }
        events.push([t+n.length,224+lane,0,64]);
      }
      events.push([t+n.length,128+lane,n.midi,0]);
    }
    for(const ev of events.sort((a,b)=>a[0]-b[0]))add(...ev);
  } else if(piano) {
    const events=keyStrokes(score).flatMap(({start,hold,pitch,v,hand})=>
      [[start,144+hand,pitch,v],[start+hold,128+hand,pitch,0]]);
    for(const ev of events.sort((a,b)=>a[0]-b[0]||a[1]-b[1]))add(...ev);
  } else score.notes.forEach(([start,end,pitch,bend,other],i)=>{
    add(start,144,pitch,Math.round(95*score.velocity[i]));
    if(other)add(start,145,other,Math.round(59*score.velocity[i]));
    if(bend)for(let j=1;j<=32;j++) {
      const x=j/32;
      const value=8192+Math.round(8191*bend/2*x*x*(3-2*x));
      add(start+(end-start)*(isBow ? .04+.28*x : .13+.53*x),224,value&127,value>>7);
    }
    add(end,128,pitch,0);
    if(other)add(end,129,other,0);
    if(bend)add(end,224,0,64);
  });
  add(score.duration,255,47,0);
  const n=track.length;
  return Uint8Array.from([77,84,104,100,0,0,0,6,0,0,0,1,1,224,77,84,114,107,
    n>>>24,n>>>16&255,n>>>8&255,n&255,...track]);
}
function downloadScore() {
  const song=I[0]?.sourceSong;
  if(!song?.notation)return;
  saveFile(song.title+'.mid',new Blob([scoreMidi(song.notation)],{type:'audio/midi'}));
}

// Salamander Grand Piano v3, Alexander Holm. Stereo close microphones.
// See piano/NOTICE.md for recording credits, source revision and changes.
const hammers=JSON.parse(new TextDecoder().decode(readAsset('piano')));
const keysCache=new Map();

// Original four-bar country piano line, with a one-beat pickup. Beat positions,
// touch, key release and the optional inside voice are independent of tempo.
// The two short chromatic figures have different destinations.
const porchRight=[
  [0,62,58,.22],[.245,64,65,.26],[.485,67,73,.28],[.758,69,64,.2],
  // C6/9. Lean into the third underneath the sustained high C.
  [.906,63,46,.112],[1.026,72,87,.91,64],[2.095,71,69,.21,62],[2.383,69,65,.15],
  [2.535,67,55,.255,60],[2.835,64,62,.18],
  // C# diminished. Step up through this chord instead of repeating the roll.
  [3.058,70,74,.49,64],[3.594,73,79,.32,67],[4.036,76,92,.56,70],
  [4.634,74,64,.16],[4.868,70,48,.13],
  // G/D. Let the third and fifth hang in the air.
  [5.017,74,84,1.34,71],[6.49,71,55,.185],[6.716,69,60,.18],[6.901,67,58,.115],
  // E7 flat nine. The G sharp pulls the response up to A.
  [7.037,68,81,.68,62],[7.814,71,61,.222],[8.054,74,74,.2],[8.283,77,85,.246],
  [8.558,76,72,.18],[8.794,74,55,.145],[8.93,71,50,.09],
  // Am9. The B over A resolves into the turn on the next beat.
  [9.064,72,80,.615,64],[9.784,71,71,.52,62],[10.468,69,68,.27,60],
  // D13. Pick up the descending run before the downbeat.
  [10.853,66,49,.154],[11.027,69,78,.42,60],[11.547,71,70,.224],
  [11.807,72,77,.182],[12.026,74,89,.189],[12.239,71,69,.15],
  [12.398,69,61,.174],[12.57,66,62,.19],[12.8,62,54,.16],
  // G6. Delay the major third, then leave the end of the fourth bar open.
  [13.037,67,85,.765,59],[13.917,58,45,.109],[14.053,59,64,.249],
  [14.375,62,67,.25],[14.661,64,72,.279],[15.014,67,78,.68,59]
];
const porchBass=[
  [.965,48,48,1.24],[1.477,55,41,.69],[1.51,62,39,.64],
  [2.994,49,50,1.53],[3.49,55,40,.86],[3.506,58,36,.93],
  [4.988,50,51,1.29],[5.53,55,44,.79],[5.563,62,40,.82],
  [6.98,40,52,1.58],[7.548,56,41,.94],[7.584,62,39,.89],
  [8.99,45,51,1.38],[9.49,55,40,.84],[9.534,60,34,.88],
  [10.976,50,49,1.31],[11.542,54,41,.745],[11.566,60,37,.68],
  [12.993,43,53,2.44],[13.56,50,41,1.91],[14.03,55,42,1.38],
  [15.032,52,36,.56],[15.067,62,38,.59]
];
const porchTempo=96;
const porchLine=porchRight.map(([beat,p,v,len,q],i)=>{
  const d=((porchRight[i+1]?.[0]??15.70)-beat)*2;
  return (v>78?'>':'')+octaveName(p)+(q?'+'+octaveName(q):'')+':'+Number(d.toFixed(3));
}).join(' ')+' r:.6';
function porchBrief() {
  return {...defaultBrief,tone:'Piano',key:'G',lock:false,exact:porchLine,bpm:porchTempo};
}
function playPorch() {
  sessionPair();qt=1;replyGap=false;
  return Un('mood',T('[data-id=takes]'));
}

function readHammer(pitch,velocity) {
  const layer=velocity>=81?12:velocity>=57?8:4;
  const cost=([m,v])=>Math.abs(m-pitch)*10+Math.abs(v-layer);
  const choice=hammers.reduce((a,b)=>cost(a)<cost(b)?a:b);
  if(!keysCache.has(choice)) {
    acousticDecoder??=new OfflineAudioContext(2,1,pickupRate);
    const path='piano/'+choice[0]+'-'+choice[1]+'.ogg';
    const pending=decodeSample(acousticDecoder,path);
    keysCache.set(choice,pending);
    pending.catch(()=>keysCache.delete(choice));
  }
  return {choice,samples:keysCache.get(choice)};
}

function keyStrokes(spec) {
  if(spec.strokes)return spec.strokes;
  const beat=60/spec.bpm,strokes=[];
  for(const [i,[start,end,pitch,,other]] of spec.notes.entries()){
    const played=spec.porch&&porchRight[i];
    const v=played?played[2]:Math.round(90*spec.velocity[i]);
    const hold=played?played[3]*beat:(end-start)*.91;
    strokes.push({start,hold,pitch,v,hand:0});
    if(other)strokes.push({start:Math.max(0,start-.012),hold:hold*.94,pitch:other,v:Math.round(v*.71),hand:1});
  }
  if(spec.porch||spec.returning)for(const [t,p,v,len] of porchBass)
    strokes.push({start:t*beat,hold:len*beat,pitch:p+(spec.bassShift||0),v,hand:2});
  return strokes.sort((a,b)=>a.start-b.start);
}

async function renderPiano(spec,speed,backing=false) {
  const rate=pickupRate;
  const frames=Math.round(spec.duration*rate/speed);
  const buffer=new AudioBuffer({numberOfChannels:2,length:frames,sampleRate:rate});
  const parts=keyStrokes(spec).filter(n=>!backing||n.hand===2);
  const sources=parts.map(n=>readHammer(n.pitch,n.v));
  const raw=await Promise.all(sources.map(s=>s.samples));
  const gain=spec.porch||spec.returning?1.06:.9;
  for(let i=0;i<parts.length;i++) {
    const {start,hold,pitch,v,hand}=parts[i];
    const {choice:[root,,level]}=sources[i];
    const ratio=2**((pitch-root)/12);
    const first=Math.round(start*rate/speed);
    // The key lifts before the damper fully stops the string. Keep quick
    // pickups articulate and let longer low notes resonate quietly.
    const release=first+Math.round(hold*rate/speed);
    const next=parts.slice(i+1).find(x=>x.pitch===pitch);
    const tail=hand===2?.42:hold<.11?.095:hold<.24?.17:.33;
    const stop=Math.min(frames,release+Math.round(rate*tail),
      next?Math.round((next.start/speed+.027)*rate):frames);
    const volume=gain*level*(v/80)**1.35*(hand===2?.89:1);
    for(let side=0;side<2;side++) {
      const data=raw[i].getChannelData(side),out=buffer.getChannelData(side);
      let cursor=0;
      for(let j=first;j<stop&&cursor<data.length-1;j++,cursor+=ratio) {
        const k=cursor|0;
        const env=j<release?1:Math.exp(-4.8*(j-release)/(tail*rate));
        const x=data[k]+(data[k+1]-data[k])*(cursor-k);
        out[j]+=volume*x*env*Math.min(1,(stop-j)/(rate*.022));
      }
    }
  }
  // The microphones are spaced widely. Narrow the image a little without
  // cross-channel delay so headphones and a mono speaker share the same notes.
  const left=buffer.getChannelData(0),right=buffer.getChannelData(1);
  let peak=0;
  for(let i=0;i<frames;i++){
    const mid=(left[i]+right[i])*.554,side=(left[i]-right[i])*.426;
    left[i]=mid+side;right[i]=mid-side;
    peak=Math.max(peak,Math.abs(left[i]),Math.abs(right[i]));
  }
  if(peak>.89)for(let c=0;c<2;c++){
    const channel=buffer.getChannelData(c);
    for(let i=0;i<channel.length;i++)channel[i]*=.89/peak;
  }
  return buffer;
}

// A separate guitar answer over the same changes. Entries carry beat, MIDI
// pitch, touch, sounding length, held voice, bend distance and articulation.
const returnRight=[
  [.032,55,57,.202],[.258,57,66,.273],[.545,60,74,.317],
  [1.01,62,79,1.21,67,2,'release'],[2.346,60,62,.193],[2.594,57,49,.228],
  [3.035,64,74,.61,61],[3.798,67,64,.385,64],[4.445,70,58,.165,null,0,'hammer'],
  [4.61,71,70,.374],[5.031,74,82,1.34,67,0,'vibrato'],
  [6.736,67,54,.242,null,0,'hammer'],[6.978,68,76,.703,62],
  [7.855,71,58,.18],[8.082,74,74,.281],[8.413,71,64,.156],
  [8.607,68,55,.23],[8.868,71,49,.18],
  [9.058,72,85,1.017,64,0,'vibrato'],[10.249,71,65,.28,62],
  [10.589,69,54,.272,60],[11.037,64,74,.701,null,2],[11.846,62,58,.302],
  [12.26,60,62,.154],[12.474,57,52,.213],[12.729,54,61,.229],
  [13.036,55,71,.971,59],[14.244,62,50,.243,null,0,'slide'],
  [14.487,64,62,.353],[15.022,67,75,.68,59,0,'vibrato']
];
const returnLine=returnRight.map(([beat,p,v,len,q,d],i)=>{
  const length=((returnRight[i+1]?.[0]??15.70)-beat)*2;
  return (v>78?'>':'')+octaveName(p)+(d?'~'+d:'')+(q?'+'+octaveName(q):'')+':'+Number(length.toFixed(3));
}).join(' ')+' r:.664';
function returnBrief() {
  return {...porchBrief(),tone:'Electric',exact:returnLine};
}

// Fretted electric parts use the real attack samples and releases selected by
// the guitar renderer. Only the string being pushed receives the pitch curve.
function electricNotes(spec){
  const shapes=positions(spec.notes,0,false);
  const parts=[],last=[];
  shapes.forEach((shape,i)=>{
    const performed=spec.returning&&returnRight[i], effect=performed?.[6];
    const duration=performed?performed[3]*60/spec.bpm:shape.end-shape.start;
    const velocity=performed?performed[2]:spec.velocity[i]*75;
    const next=shapes[i+1];
    for(const n of [shape,shape.pair].filter(Boolean)){
      const string=5-n.string, secondary=n!==shape;
      const item={at:shape.start,midi:n.pitch,string,length:duration,bend:n.bend||0,
        release:effect==='release'&&!secondary,vibrato:effect==='vibrato'&&!secondary,
        handGain:(velocity/75)**1.21*(secondary?.59:shape.pair?.9:1),
        handOffset:secondary?(n.pitch>shape.pitch?.012:-.008):0,
        bar:0,pos:i+1,upper:!!shape.pair&&n.pitch>Math.min(shape.pitch,shape.pair.pitch),
        lower:!!shape.pair&&n.pitch<Math.max(shape.pitch,shape.pair.pitch)};
      if(last[string])last[string].nextOnString=shape.start;
      if(!secondary&&next&&next.string===shape.string&&['hammer','slide'].includes(effect)) {
        item.target=next.pitch-shape.pitch;
        item[effect]=true;
      }
      if(last[string]?.target!==undefined)item.legato=last[string].slide?'slide':'hammer';
      last[string]=item;
      parts.push(item);
    }
  });
  return parts;
}
async function renderElectric(spec,speed) {
  const frames=Math.round(pickupRate*spec.duration/speed);
  const lead=await guitar.render(electricNotes(spec),frames,0,speed,'picked');
  const bed=spec.returning?await renderPiano(spec,speed,true):null;
  const out=new AudioBuffer({numberOfChannels:2,length:frames,sampleRate:pickupRate});
  let peak=0;
  for(let c=0;c<2;c++) {
    const under=bed?.getChannelData(c), channel=out.getChannelData(c);
    for(let i=0;i<frames;i++) {
      // No spill from the last guitar release into the pickup or the
      // player's answering bar. The bed is identical on both passes.
      const fade=Math.min(1,i/80,(frames-1-i)/(pickupRate*.052));
      channel[i]=.72*lead[c][i]*fade*fade*(3-2*fade)+(under?.[i]||0);
      peak=Math.max(peak,Math.abs(channel[i]));
    }
  }
  if(peak>.89)for(let c=0;c<2;c++) {
    const channel=out.getChannelData(c);
    for(let i=0;i<frames;i++)channel[i]*=.89/peak;
  }
  return out;
}

function sessionPair() {
  const entries=[createStudies(porchBrief())[0],createStudies(returnBrief())[0]];
  entries[1].i=1;
  takeQueue.splice(0,takeQueue.length,...entries);
  heardTakes.clear();
  for(const entry of entries)heardTakes.set(entry.id,entry);
  describeClips();mixReady=true;activeBrief=porchBrief();
  Dt[0].name='Piano & guitar';
}

// Move the authored right hand and left hand by the same signed interval.
// Other exact-note input stays literal, as in the original score editor.
function sessionShift(key) {
  return (pitchClass(key)-7+17)%12-5;
}
function shiftWrittenLine(cfg,to) {
  if(!cfg.exact||!['Piano','Electric'].includes(cfg.tone)||to===cfg.key)return cfg.exact;
  try {
    const score=createStudies(cfg)[0].cut.score;
    if(!score.porch&&!score.returning)return cfg.exact;
    const by=sessionShift(to)-sessionShift(cfg.key);
    const events=score.events.map(e=>!e.pitch?e:{...e,pitch:e.pitch+by,other:e.other?e.other+by:undefined});
    return spellEvents({events});
  } catch { return cfg.exact; }
}

// Isolated, unlooped acoustic strokes. No delay, amplifier, generated noise or room bus.
const stringsBank=JSON.parse(new TextDecoder().decode(readAsset('acoustic')));
const strokeCache=new Map(), phraseCache=new Map();
const pickupRate=44100;
let acousticDecoder;
function readStroke(row) {
  if(!strokeCache.has(row)) {
    acousticDecoder??=new OfflineAudioContext(1,1,pickupRate);
    const name='acoustic/'+row.slice(0,3).join('-')+'.ogg';
    const audio=decodeSample(acousticDecoder,name).then(b=>b.getChannelData(0));
    strokeCache.set(row,audio);
    audio.catch(()=>strokeCache.delete(row));
    if(strokeCache.size>65)strokeCache.delete(strokeCache.keys().next().value);
  }
  return strokeCache.get(row);
}
function strokeFor(n,strength,tone) {
  const layer=tone==='Round'?(strength>=.84?2:1):tone==='Crisp'?(strength>=.88?3:2):
    strength>1.07?3:strength<.8?1:2;
  const cost=([s,p,l])=>Math.abs(p-n.pitch)*3+Math.abs(l-layer)+(s===n.string?0:100);
  return stringsBank.reduce((a,b)=>cost(a)<=cost(b)?a:b);
}
async function renderAcoustic(spec,speed) {
  const rate=pickupRate;
  const buffer=new AudioBuffer({numberOfChannels:2,sampleRate:rate,length:Math.round(spec.duration*rate/speed)});
  const out=buffer.getChannelData(0);
  const notes=positions(spec.notes,0,true);
  const rows=notes.map((n,i)=>strokeFor(n,spec.velocity[i],spec.tone));
  const samples=await Promise.all(rows.map(readStroke));
  const cutoff={Round:4550,Balanced:6600,Crisp:8500}[spec.tone];
  const coeff=1-Math.exp(-2*Math.PI*cutoff/rate);
  for(let i=0;i<notes.length;i++) {
    const {pitch,string,start,end,bend}=notes[i];
    const [,root,,offset,cents,gain]=rows[i];
    const data=samples[i], v=spec.velocity[i];
    const begin=Math.round(start*rate/speed);
    const length=(end-start)*rate/speed;
    const next=notes.slice(i+1).find(n=>n.string===string);
    // A new stroke on the same string damps the preceding one. Across
    // strings let the notes overlap, especially during crosspicking.
    const open=notes[i].fret===0;
    const ring=spec.style==='roll' ? (open ? .49 : .26) : (open ? .21 : .125);
    const stop=Math.min(out.length, Math.round(begin+length+rate*ring),
      next?Math.round(next.start*rate/speed+.006*rate):out.length);
    const release=Math.min(Math.floor((stop-begin)*.45),Math.round(rate*(stop-begin>length+rate*.03?ring:.034)));
    // Lower the perceived level of the unwound strings and connect quick slurs.
    const prev=notes[i-1];
    const slur=prev && prev.string===string && (start-prev.start)/speed<=.2 && v<.94;
    const step=2**((pitch-root-cents/100)/12);
    const volume=gain*v*[.73,.80,.95,1.03,1.05,1.05][string];
    const attack=(slur ? .014 : spec.tone==='Round' ? .0045 : .0025)*rate;
    let pos=offset*rate, filtered=0;
    for(let k=begin;k<stop&&pos<data.length-1;k++) {
      const t=k-begin,j=Math.floor(pos),frac=pos-j;
      const input=data[j]+(data[j+1]-data[j])*frac;
      filtered+=coeff*(input-filtered);
      const u=Math.min(1,t/attack,(stop-k-1)/release);
      out[k]+=filtered*volume*u*u*(3-2*u);
      if(bend) {
        const x=Math.max(0,Math.min(1,(t/length-.13)/.53));
        pos+=step*2**(bend*x*x*(3-2*x)/12);
      } else pos+=step;
    }
  }
  let peak=.65;
  for(const x of out) peak=Math.max(peak,Math.abs(x));
  for(let k=0;k<out.length;k++)out[k]*=.78/peak;
  buffer.copyToChannel(out,1);
  return buffer;
}
async function acousticLoop(spec,speed=1,gap=false) {
  const key=JSON.stringify([spec,speed]);
  if(!phraseCache.has(key)) {
    const pending=spec.tone==='Electric'?renderElectric(spec,speed):spec.tone==='Piano'?renderPiano(spec,speed):spec.tone==='Fiddle'?renderFiddle(spec,speed):renderAcoustic(spec,speed);
    phraseCache.set(key,pending);
    pending.catch(()=>phraseCache.delete(key));
    if(phraseCache.size>12)phraseCache.delete(phraseCache.keys().next().value);
  }
  const buf=await phraseCache.get(key);
  if(!gap)return buf;
  const pair=new AudioBuffer({numberOfChannels:2,sampleRate:buf.sampleRate,length:buf.length*2});
  for(let k=0;k<2;k++)pair.copyToChannel(buf.getChannelData(k),k);
  if(spec.porch||spec.returning) {
    const bed=await renderPiano(spec,speed,true);
    for(let k=0;k<2;k++)pair.copyToChannel(bed.getChannelData(k),k,buf.length);
  }
  return pair;
}
async function warmAcoustic(card) {
  try {
    await acousticLoop(card.sourceSong.notation);
  } catch(error) {
    if(I[0]===card)G('The instrument samples could not be decoded. Try the latest Chrome.');
    console.error(error);
  }
}

function acousticPractice(score,speed,shift) {
  if(!shift)return acousticLoop(score,speed);
  return acousticLoop({...score,bassShift:(score.bassShift||0)+shift,notes:score.notes.map(([a,b,p,bend,other])=>other?[a,b,p+shift,bend,other+shift]:[a,b,p+shift,bend])},speed);
}

// One opt-in four-bar study with a one-beat pickup. Each + holds a second
// note under the moving one. Bends here are played as finger slides.
const fiddleLine=[
  'A3:.5 D4:.5 E4',
  '>F4~1+A4:2.5 A4:.5 B4:.5 C#5:.5 >D5:1.5 C#5:.5 B4:.5 A4:.5 G4',
  '>B4+G4:2 A4:.5 G4:.5 E4:.5 D4:.5 E4:1.5 r:.5 A4 B4:.5 D5:.5',
  '>F5~1+D5:2.5 E5:.5 D5 B4:.5 D5:.5 >C#5+E4:1.5 B4:.5 A4',
  'F#4:.5 E4:.5 D4 E4:.5 F#4:.5 A4 >D5+F#4:2.5 r:1.5'
].join(' | ');
const bowBank=JSON.parse(new TextDecoder().decode(readAsset('fiddle')));
const bows=new Map();
function fiddleBrief() {
  return {...defaultBrief,exact:fiddleLine,tone:'Fiddle',key:'D',lock:false,bpm:102};
}
// Stroke weight and millisecond lead/lag for the pickup and four measures.
const bowWeights=[
  .52,.69,.83, 1.06,.66,.75,.81,1.00,.74,.65,.72,.80,
  .97,.66,.72,.63,.64,.86, .76,.67,.81,
  .98,.67,.86,.72,.81,.89,.71,.78, .62,.68,.84,.66,.73,.79,.97
];
const bowOffsets=[
  0,8,13, 10,-7,5,0,-9,4,-5,0,-8, 8,17,7,8,-2,-9, 14,-2,5,
  2,14,10,6,-9,8,15,1, -7,6,-9,2,6,4,16
];
function tryFiddle() {
  // Previewing never overwrites the last applied settings or saves a vote.
  activateMix(fiddleBrief());
  qt=1;
  return Un('mood',T('[data-id=takes]'));
}
function readBow(row) {
  if(!bows.has(row)) {
    acousticDecoder??=new OfflineAudioContext(1,1,pickupRate);
    const key='fiddle/'+row[0]+row[1]+'.ogg';
    bows.set(row,decodeSample(acousticDecoder,key).then(b=>b.getChannelData(0)));
  }
  return bows.get(row);
}
function slideAt(fraction) {
  const t=Math.max(0,Math.min(1,(fraction-.04)/.28));
  return t*t*(3-2*t);
}
async function renderFiddle(spec,speed) {
  const rate=pickupRate;
  const buffer=new AudioBuffer({numberOfChannels:2,sampleRate:rate,length:Math.round(spec.duration*rate/speed)});
  const out=buffer.getChannelData(0);
  const plan=[];
  function note(i,pitch,bend,under) {
    const [start,end]=spec.notes[i], length=(end-start)/speed;
    const strength=spec.velocity[i], emphasis=strength>1.02;
    const connected=!under&&(spec.bowStudy
      ? [2,5,6,8,9,11,14,15,16,20,22,23,25,27,28,30,33].includes(i)
      : !emphasis&&i>0&&Math.abs(start-spec.notes[i-1][1])<.01&&strength<.93);
    const layer=under||(!emphasis&&pitch>=75)||strength<.72?'p':'f';
    const cost=row=>Math.abs(row[0]-(pitch+bend))+(row[1]===layer?0:100);
    const row=bowBank.reduce((x,y)=>cost(x)<=cost(y)?x:y);
    const sample=readBow(row);
    const offset=row[1]==='f'&&!connected&&strength>.89 ? .012 : .45+(i*71%137)*.012;
    const overlap=connected ? .014 : 0;
    const begin=Math.max(0,Math.round((start/speed+(under ? .016 : 0)-overlap)*rate));
    const last=i===spec.notes.length-1;
    const lift=last||spec.notes[i+1][0]>end+.02;
    const release=lift ? .144 : connected ? .036 : .052;
    const attack=under ? .061 : emphasis ? .035 : .025;
    const volume=strength*(under ? .62 : 1)*(pitch>=76 ? .85 : 1)*(spec.notes[i][4]&&!under ? .91 : 1);
    plan.push(async()=>{
      const source=await sample;
      const [,,tuning,levels]=row;
      const prev=spec.notes[i-1],next=spec.notes[i+1];
      const entry=connected&&prev?Math.min(3,Math.max(-3,prev[2]+prev[3]-pitch)):0;
      const exit=next&&!under&&!lift?Math.min(3,Math.max(-3,next[2]-pitch-bend)):0;
      const step=2**((pitch-row[0])/12);
      const stop=Math.min(out.length,Math.round((end/speed+(lift ? .056 : .014))*rate));
      const interp=(arr,k,u)=>arr[k]+(arr[k+1]-arr[k])*u;
      let pos=offset*rate;
      // Retain slight pitch motion on held notes, avoiding the large operatic
      // vibrato of a full orchestral sustain. Neighbouring notes share a bow.
      for(let k=begin;k<stop && pos<source.length-2;k++) {
        const t=(k-begin)/rate,x=t/length;
        const grid=Math.min(tuning.length-1,pos*50/rate), a=Math.min(tuning.length-2,Math.floor(grid)), b=grid-a;
        const correct=interp(tuning,a,b);
        const norm=interp(levels,a,b);
        const shiftIn=84*entry*Math.exp(-((t/.014)**2));
        const shiftOut=15*exit*Math.exp(-((((1-x)*length-.014)/.017)**2));
        const scoop=(bend?100*bend*slideAt(x):connected||under?0:-26*Math.exp(-t/.043))+shiftIn+shiftOut;
        const drift=length>.32&&t>.14 ? .53 : .08;
        const ratio=step*2**((scoop-(1-drift)*correct)/1200);
        const j=Math.floor(pos),raw=interp(source,j,pos-j);
        const edge=Math.min(1,t/attack,(stop-k-1)/(release*rate));
        const pressure=lift?1-.44*x:1-.17*x;
        const swell=length>.32?1+.115*Math.sin(2*Math.PI*x-.65):1;
        out[k]+=raw*volume*norm**.8*pressure*swell*Math.sin(edge*Math.PI/2);
        pos+=ratio;
      }
    });
  }
  spec.notes.forEach(([, ,pitch,bend,other],i)=>{
    note(i,pitch,bend,false);
    if(other)note(i,other,0,true);
  });
  await Promise.all(plan.map(play=>play()));
  let low=0,high=0,peak=.52;
  for(let k=0;k<out.length;k++){
    low+=.17*(out[k]-low);
    high+=.62*(out[k]-high);
    out[k]=(.55*low+.45*high)*Math.min(1,(out.length-k-1)/480);
    peak=Math.max(peak,Math.abs(out[k]));
  }
  for(let k=0;k<out.length;k++)out[k]*=.79/peak;
  // Short, low-level early reflections. No feedback path.
  const right=Float32Array.from(out);
  for(const [channel,taps] of [[out,[[.011,.062],[.017,-.046],[.023,.034],[.042,.019]]],
                              [right,[[.009,.055],[.015,-.049],[.026,.036],[.053,.017]]]]) {
    for(let i=channel.length-1;i>=0;i--) {
      for(const [time,gain] of taps) {
        const j=i-Math.round(time*rate);
        if(j>=0)channel[i]+=channel[j]*gain;
      }
      channel[i]*=Math.min(1,(out.length-i-1)/1000);
    }
  }
  buffer.copyToChannel(right,1);
  return buffer;
}

// Audio and annotations are packaged locally. Identifiers are stable across rebuilds.
const localTakes = JSON.parse(new TextDecoder().decode(readAsset('takes')));
const takeQueue = [];
for (let i=0; localTakes.some(t=>t.clips.length>i); i++) {
  for (const take of localTakes) {
    const cut=take.clips[i];
    if (cut) takeQueue.push({take,cut,id:'cut-'+take.id+'-'+Math.round(cut.start*100),i});
  }
}
const recordedEntries=takeQueue.slice();
takeQueue.unshift(...createStudies(defaultBrief));
let replyGap = false;
const decodedTakes = new Map();

function nextTake() {
  const busy = new Set(I.slice(0,1).map(c=>c.id));
  const kept = new Set(O.map(lick=>lick.id));
  const available = takeQueue.filter(c=>!busy.has(c.id));
  const fresh = available.filter(c=>studioRatings.state(c.id)==='clear'||!v.recordedVotes?.[c.id]&&!v.seen.includes(c.id)&&!kept.has('lick-'+c.id));
  const model=soundModel();
  const {item,why}=selectTake(available,fresh,model);
  const {take,cut,id,i}=item;
  const recording = 'takes/'+take.id, duration = cut.end-cut.start;
  const title = take.display || take.title;
  const sourceSong = take.localSong || {id:'song-'+take.id, title, ...(cut.score?{notation:cut.score}:{recording}), duration:take.duration};
  const lick = {id:'lick-'+id, songId:sourceSong.id, name:title+' · '+String(i+1).padStart(2,'0'),
    start:cut.start,end:cut.end,key:cut.key||'',chart:'',bars:fo(1),tags:[],
    lead:cut.notes, electric:cut.score?.tone==="Electric", local:!!take.localSong, edited:!!cut.edited, notation:!!cut.score,
    scale:cut.score?{key:cut.score.key,mode:cut.score.mode}:undefined, checked:!!cut.checked, progress:Sa(Pt(),La)};
  const fiddle=cut.score?.tone==='Fiddle';
  const hasBend = cut.notes.some(n=>n[3]);
  const features = [cut.score?.tone==='Electric'?'voice:electric':cut.score?.tone==='Piano'?'voice:piano':fiddle?'voice:violin':cut.score?'voice:acoustic':'voice:electric', 'skill:ear', 'take:'+take.id];
  if (hasBend) features.push('bends');
  return {kind:'lick', recorded:true, id, sourceSong, song:{...sourceSong,duration}, lick,
    pack:{name:cut.score?.tone==='Electric'?'Electric guitar':cut.score?.tone==='Piano'?'Grand piano':fiddle?'Solo fiddle':cut.score?'Acoustic guitar':'Electric guitar'}, peaks:cut.peaks||Array(142).fill(1), features, label:why, number:i+1,
    tip:cut.tip || (hasBend?'Match the bend by ear, then check where it lands.':'Sing the line, then play it back on steel.')};
}

const takeFiles = new Map();
async function saveTake(song) {
  await $t('audio',{id:song.id,file:takeFiles.get(song.id)||new Blob([readAsset(song.recording)],{type:'audio/mpeg'})});
}

function bufferTake(s) {
  if (!decodedTakes.has(s.id)) {
    if(!s.recording)return Ua('audio',s.id).then(row=>mn(row.file));
    const bytes=readAsset(s.recording);
    takeFiles.set(s.id,new Blob([bytes],{type:'audio/mpeg'}));
    const pending = Oe().decodeAudioData(bytes);
    decodedTakes.set(s.id,pending);
    pending.catch(()=>decodedTakes.delete(s.id));
    if (decodedTakes.size>2) {
      const old=decodedTakes.keys().next().value;
      decodedTakes.delete(old);
      takeFiles.delete(old);
    }
  }
  return decodedTakes.get(s.id);
}
async function playTake(card, speed) {
  const {sourceSong:s,lick} = card;
  const gap = replyGap;
  if(s.notation)return acousticLoop(s.notation,speed,gap);
  const source = await bufferTake(s);
  const rate = source.sampleRate;
  const first = Math.round(lick.start*rate), last = Math.min(Math.round(lick.end*rate),source.length);
  const slow = speed!==1 && await tn(source,s.id,lick.start,lick.end,speed,0,false);
  const length = slow ? slow.length : last-first;
  const loop = new AudioBuffer({numberOfChannels:source.numberOfChannels,
    length:length*(gap?2:1), sampleRate:rate});
  const attack = Math.round(rate*.006), release = Math.round(rate*.040);
  for (let ch=0;ch<loop.numberOfChannels;ch++) {
    const out = loop.getChannelData(ch);
    out.set(slow ? slow.getChannelData(ch) : source.getChannelData(ch).subarray(first,last));
    for (let k=0;k<attack;k++) out[k]*=k/attack;
    for (let k=0;k<release;k++) out[length-k-1]*=k/release;
  }
  return loop;
}

function toggleReply(button) {
  replyGap = !replyGap;
  button.setAttribute('aria-pressed',String(replyGap));
  zt=true;
  return Nn();
}
function takePosition(card) {
  if(!card.recorded)return studyPosition(card,Math.min(.999999,ne()));
  return Math.min(.999999,ne())*(card.recorded && replyGap?2:1);
}

class TabClock {
  head=null;
  paint(){
    const cue=document.getElementById('answer-cue');
    if(cue&&I[0]?.recorded)cue.hidden=this.head===null||this.head<I[0].song.duration;
  }
  destroy() {}
}

// Assign plausible positions across the phrase. Never claim the original strings are known.
function positions(notes,shift,open=false) {
  const strings=[64,59,55,50,45,40];
  let prev=[{cost:0}];
  for (const [start,end,midi,bend,other] of notes) {
    const row=[];
    const pitch=midi+shift;
    for (let string=0;string<6;string++) {
      const fret=pitch-strings[string];
      if (fret<0 || fret>22 || (bend && !fret)) continue;
      let best={cost:Infinity}, pair, pairCost=0;
      if(other) {
        // The second pitch needs a different string. Prefer adjacent strings
        // with frets in one hand position and clearance for the bend.
        for(let s=0;s<6;s++) {
          const f=other+shift-strings[s];
          if(s===string||f<0||f>22||Math.sign(s-string)!==Math.sign(midi-other))continue;
          const reach=f&&fret?Math.abs(f-fret):0;
          const price=.35*reach+3*Math.max(0,reach-4)+.6*(Math.abs(s-string)-1);
          if(!pair||price<pairCost) {
            pair={pitch:other+shift,string:s,fret:f};
            pairCost=price;
          }
        }
        if(!pair)continue;
      }
      const fixed=pairCost+(open ? .66*fret+Math.max(0,fret-4):.22*Math.abs(fret-7)+(bend&&string>2?3:0));
      for (const last of prev) {
        let cost=last.cost+fixed;
        if (last.string!==undefined) {
          const jump=last.fret && fret?Math.abs(fret-last.fret):0;
          cost+=.47*jump+1.4*Math.max(0,jump-4)+.87*Math.abs(last.string-string);
        }
        if (cost<best.cost) best={start,end,pitch,string,fret,bend,cost,last,pair};
      }
      row.push(best);
    }
    if (!row.length) row.push({start,end,pitch,string:null,bend,cost:prev[0].cost,last:prev[0]});
    prev=row;
  }
  const result=[];
  for(let last=prev.sort((a,b)=>a.cost-b.cost)[0];last?.last;last=last.last) result.unshift(last);
  return result;
}
function takeTab(lick,shift=0) {
  const names='C C♯ D D♯ E F F♯ G G♯ A A♯ B'.split(' ');
  const lead=lick.lead.filter(n=>n[0]<lick.end && n[1]>lick.start);
  const notes=positions(lead,shift,lick.notation&&!lick.electric);
  if (!notes.length) return lick.local?'<div class="leadtab"><p class="tab-caption">No clear melody detected. Use Fix tab to enter notes.</p></div>':'<p>This edit falls outside the transcribed phrase.</p>';
  const tuning=['e','B','G','D','A','E'];
  const cells=notes.map(({start,end,pitch,string,fret,bend,pair},i)=>{
    const name=p=>lick.scale&&!shift?studyLabel(p,lick.scale):names[p%12];
    const label=lick.spelling?.[i] || (!shift&&lead[i][5]?.slice(0,-1)||name(pitch))+(bend?'↗'+name(pitch+bend):'')+(pair?' + '+name(pair.pitch):'');
    const pos=string===null?'–':fret+(bend?'b'+(fret+bend):'');
    return '<div class="fret'+(bend?' bent':'')+(pair?' paired':'')+'" data-begin="'+start+'" data-until="'+end+'">'+
      '<b>'+label+'</b>'+tuning.map((_,s)=>'<i>'+(s===string?'<span>'+pos+'</span>':s===pair?.string?'<span>'+pair.fret+'</span>':'')+'</i>').join('')+'</div>';
  }).join('');
  return '<div class="leadtab"><div class="tab-caption"><strong>Guitar tab</strong><span class="tab-sep"> · </span>'+
    (lick.guide||lick.edited?'Your notes':lick.notation?'Written line':lick.checked?'Lead reviewed by ear':'Estimated lead')+' · E A D G B E'+
    (notes.some(n=>n.bend)?' · b = bend to':'')+'</div><div class="frets">'+
    '<div class="strings"><b></b>'+tuning.map(s=>'<i>'+s+'</i>').join('')+'</div>'+cells+'</div></div>';
}
function followTab(lick,fraction,playing) {
  const strip=document.querySelector('.frets');
  if (!strip) return;
  const time=lick.start+(lick.end-lick.start)*fraction;
  const old=strip.querySelector('.now');
  const next=playing?Array.from(strip.querySelectorAll('.fret')).find(el=>
    time>=+el.dataset.begin && time<+el.dataset.until):null;
  if (next===old) return;
  old?.classList.remove('now');
  if (!next) return;
  next.classList.add('now');
  const x=next.offsetLeft-strip.scrollLeft;
  if(x<25 || x+next.offsetWidth>strip.clientWidth-6)
    strip.scrollLeft=next.offsetLeft-strip.clientWidth*.32;
}

function saveFile(name,blob) {
  const link=document.createElement('a');
  link.href=URL.createObjectURL(blob);
  link.download=name;
  link.click();
  setTimeout(()=>URL.revokeObjectURL(link.href),3000);
}

function saveGuitarTabs() {
  const lines=['SOLO PRACTICE  /  GUITAR', '',
    'Standard tuning. High e on top. A b between two frets means bend to the second pitch.',
    'Spacing shows note order. Follow the player for timing.',
    'Stacked numbers sound together. Fiddle parts are arranged here for guitar.', ''];
  for(const {take,cut,i} of takeQueue) {
    const label=(take.display||take.title)+' / '+String(i+1).padStart(2,'0');
    lines.push(label+'    '+cut.start.toFixed(2)+'–'+cut.end.toFixed(2)+' s    '+
      (cut.score?('Written line · '+cut.score.key+' '+cut.score.mode+' · '+cut.score.bpm+' BPM'):cut.edited?'Your notes':cut.checked?'Lead reviewed by ear':'Estimated lead'));
    if(cut.score)lines.push(spellEvents(cut.score),'');
    const notes=positions(cut.notes,0,!!cut.score&&cut.score.tone!=='Electric');
    for(let k=0;k<notes.length;k+=14) {
      const staff=['e','B','G','D','A','E'].map(s=>s+' |');
      for (const {fret,string,bend,pair} of notes.slice(k,k+14)) {
        const code=''+fret+(bend?'b'+(fret+bend):'');
        const width=Math.max(4,code.length+2);
        for(let s=0;s<6;s++) staff[s]+=('-'+(s===string?code:s===pair?.string?pair.fret:'')).padEnd(width,'-');
      }
      lines.push(...staff.map(s=>s+'|'),'');
    }
  }
  saveFile('Solo practice - Guitar tabs.txt',new Blob([lines.join('\n')],{type:'text/plain;charset=utf-8'}));
}

// Input notes use scientific pitch notation. Without an octave, choose the
// nearest tone after the first note. The preview shows every resolved octave.
function readGuide(text) {
  let last;
  const spelling=[], resolved=[];
  const pitches=text.replaceAll('♯','#').replaceAll('♭','b').split(/[\s,]+/).filter(Boolean).map(token=>{
    const match=/^([A-Ga-g])([b#]?)([2-6]?)$/.exec(token);
    if (!match) throw Error('Use spaces between pitches, for example A3 C#4 E4 G4.');
    const [,letter,acc,octave]=match;
    const pc='C D EF G A B'.indexOf(letter.toUpperCase())+(acc==='#'?1:acc==='b'?-1:0);
    let pitch=pc+12*((+octave || 3)+1);
    if (!octave && last!==undefined) pitch+=12*Math.round((last-pitch)/12);
    if (pitch<40 || pitch>86) throw Error('Choose a pitch between E2 and D6 for standard guitar.');
    const name=letter.toUpperCase()+acc.replace('#','♯').replace('b','♭');
    spelling.push(name);
    resolved.push(name+((pitch-pc)/12-1));
    last=pitch;
    return pitch;
  });
  return {pitches,spelling,resolved};
}

function midiGuide(pitches,bpm,instrument) {
  // Type 0 MIDI, 96 ticks per quarter. All deltas fit a single seven-bit byte.
  const tempo=Math.round(60000000/bpm);
  const data=[0,255,81,3,tempo>>16,(tempo>>8)&255,tempo&255,
    0,192,{Guitar:27,Piano:0,Fiddle:110}[instrument]];
  pitches.forEach((pitch,i)=>data.push(i?4:0,144,pitch,90,92,128,pitch,0));
  data.push(4,255,47,0);
  return Uint8Array.from([77,84,104,100,0,0,0,6,0,0,0,1,0,96,
    77,84,114,107,0,0,data.length>>8,data.length&255,...data]);
}

// The prompt is editable and only copied on request. No account automation.
function promptEditor() {
  if (_()) { Lt++; ut(); Bn(); }
  const modes={
    Major:[0,2,4,5,7,9,11], Mixolydian:[0,2,4,5,7,9,10],
    Dorian:[0,2,3,5,7,9,10], 'Natural minor':[0,2,3,5,7,8,10],
    Lydian:[0,2,4,6,7,9,11], Phrygian:[0,1,3,5,7,8,10], Locrian:[0,1,3,5,6,8,10],
    'Harmonic minor':[0,2,3,5,7,8,11]
  };
  const instruments={
    Guitar:'Warm fingerpicked clean electric guitar, neck pickup. Round attacks, slow expressive bends and releases, singing sustain and delicate vibrato.',
    Piano:'Mellow acoustic piano. Clear right-hand country soul melody, grace notes, light pedal and space between phrases.',
    Fiddle:'Solo fiddle. Warm low strings, sweet sustained notes, gentle slides, measured bow strokes and subtle vibrato.'
  };
  const opts=items=>items.map(n=>'<option>'+n+'</option>').join('');
  X.innerHTML='<div class="stack prompt-maker"><h2>New Suno prompt</h2>'+
    (promptPreference('Guitar')?'<label class="use-sound"><input type="checkbox" id="use-sound" checked> Use my sound</label>':'')+
    '<div class="music-fields"><label>Instrument<select id="instrument">'+opts(Object.keys(instruments))+'</select></label>'+
    '<label>Key<select id="root-note">'+opts('A Bb B C C# Db D Eb E F F# Gb G Ab'.split(' '))+'</select></label>'+
    '<label>Scale<select id="scale">'+opts(Object.keys(modes))+'</select></label>'+
    '<label>BPM<input type="number" min="36" max="220" id="bpm" value="72"></label></div>'+
    '<p id="scale-tones"></p><label>Opening notes, in order<input id="sequence" maxlength="100" placeholder="A3 C#4 E4 G4 A4"></label>'+
    '<div id="guide" hidden><p id="guide-notes"></p><div id="guide-tab"></div></div>'+
    '<label>Accidentals or phrasing<input id="accidental" maxlength="180" placeholder="Bend C natural up to C sharp"></label>'+
    '<label>Styles<textarea rows="5" id="sunotext"></textarea></label>'+
    '<p>In Suno Advanced, paste into Styles, leave Lyrics empty and set Duration to 6:00. Pitches and length can vary. This tool spends no credits.</p>'+
    '<div class="tags"><button id="copy-style" class="main">Copy prompt</button>'+
    '<button id="export-guide" hidden>Save MIDI</button>'+
    '<a href="https://suno.com/create" target="_blank" rel="noopener noreferrer">Open Suno ↗</a>'+
    '<button data-act="close">Close</button></div></div>';
  const value=id=>T('#'+id).value.trim();
  const exportButton=T('#export-guide');
  function update() {
    const key=value('root-note'), mode=value('scale'), alphabet='CDEFGAB', natural=[0,2,4,5,7,9,11];
    const root=alphabet.indexOf(key[0]);
    const tonic=natural[root]+(key[1]==='#'?1:key[1]==='b'?-1:0);
    const scale=modes[mode].map((interval,j)=>{
      const i=(j+root)%7;
      const delta=(tonic+interval-natural[i]+18)%12-6;
      return alphabet[i]+(delta<0?'b':'#').repeat(Math.abs(delta));
    }).join(' ');
    const bpm=Math.min(220,Math.max(36,+value('bpm')||72));
    T('#scale-tones').textContent=scale;
    T('#guide').hidden=!value('sequence');
    exportButton.hidden=true;
    T('#guide-tab').replaceChildren();
    try {
      const {pitches,spelling,resolved}=readGuide(value('sequence'));
      if(pitches.length) {
        T('#guide-notes').textContent=resolved.join(' ')+' · One beat per note. Upload the MIDI in Suno Simple as a guide.';
        T('#guide-tab').innerHTML=takeTab({guide:true,spelling,start:0,end:pitches.length,
          lead:pitches.map((p,i)=>[i,i+1,p,0])});
        exportButton.hidden=false;
        exportButton.onclick=()=>{
          const bytes=midiGuide(pitches,bpm,value('instrument'));
          saveFile('Solo practice - '+key+' '+mode+'.mid',new Blob([bytes],{type:'audio/midi'}));
        };
      }
    } catch(error) { T('#guide-notes').textContent=error.message; }
    T('#sunotext').value=[
      'Extended six-minute instrumental in '+key+' '+mode+', '+bpm+' BPM in 4/4. Tonal center '+key+'. Scale tones '+scale+'.',
      instruments[value('instrument')],
      document.getElementById('use-sound')?.checked && promptPreference(value('instrument')),
      value('sequence') && 'Open with these notes in order: '+value('sequence')+'.',
      value('accidental'),
      'One solo player, close and dry. No voice, band, bass or drums. Play varied original two- and four-bar licks, with two beats of silence between ideas. Continue for '+Math.round(6*bpm/4)+' bars.'
    ].filter(Boolean).join(' ');
  }
  const copy=T('#copy-style');
  T('.prompt-maker').oninput=e=>{
    copy.textContent='Copy prompt';
    if(e.target.id!=='sunotext')update();
  };
  copy.onclick=async ()=>{
    try { await navigator.clipboard.writeText(value('sunotext')); copy.textContent='Copied'; }
    catch { T('#sunotext').select(); copy.textContent='Select and copy'; }
  };
  update();
  if(!X.open)X.showModal();
}

// Keep sound measurements relative to the available library.
const soundAxes = [
  ['Warm tone','Bright tone','rounded, warm high end','clear, bright overtones'],
  ['Soft attack','Crisp attack','gentle, soft attacks','crisp, distinct attacks'],
  ['Spacious','Quick runs','unhurried phrases with space between notes','nimble, flowing runs'],
  ['Low register','High register','melodies in the lower register','melodies high on the neck'],
  ['Short notes','Long sustain','short, neatly released notes','long, singing sustained notes'],
  ['Straight notes','Bends','cleanly articulated notes with little pitch inflection','expressive bends and slow releases']
];
const axisWeights = [1.25,1.1,1,.85,.85,1.1];
const heardTakes = new Map(takeQueue.map(c=>[c.id,c]));
const undoTakes = [];
function describeClips() {
  const raw=takeQueue.map(({cut})=>{
    const sec=cut.end-cut.start, n=cut.notes.length;
    let longest=0, pitches=0, bends=0;
    for(const [a,b,m,bend] of cut.notes) {
      longest=Math.max(longest,b-a);
      pitches+=m;
      if(bend) bends+=Math.min(1,.5+b-a);
    }
    return [...(cut.sound||[-30,2.5]),n/sec,pitches/Math.max(1,n),longest,Math.log1p(bends/sec*6)];
  });
  soundAxes.forEach((_,k)=>{
    const values=raw.map(row=>row[k]).sort((a,b)=>a-b);
    const quantile=p=>values[Math.floor(p*(values.length-1))];
    const lower=quantile(.1), upper=quantile(.9), mid=quantile(.5);
    takeQueue.forEach((c,i)=>{
      c.sound??=[];
      c.sound[k]=Math.min(1,Math.max(-1,(raw[i][k]-mid)*1.65/Math.max(upper-lower,.001)));
    });
  });
}
describeClips();

function styleVotes() {
  // Include keeps from before this feature existed.
  const votes = new Map();
  for(const l of O) {
    const id=l.id.slice(5);
    if(l.lead && heardTakes.has(id)&&studioRatings.state(id)!=='clear')votes.set(id,{vote:l.shelf||'like',time:l.updated||0});
  }
  for(const [id,r] of Object.entries(v.recordedVotes||{})) if(heardTakes.has(id)||(id.startsWith(takeQueue[0]?.take.localSong?'local-':'line-')&&r.sound))votes.set(id,r);
  return [...votes.entries()].map(([id,r])=>({...r,entry:heardTakes.get(id)||{id,sound:r.sound,take:{id},style:r.style}})).sort((a,b)=>b.time-a.time);
}
function soundModel() {
  const votes=styleVotes();
  const ratings=votes.filter(r=>r.vote!=='later').map(({entry,vote},i)=>({
    entry, vote, weight:({favourite:2.5,like:1,pass:-.76}[vote]||0)*Math.pow(.985,i)
  }));
  const total=ratings.reduce((t,r)=>t+Math.abs(r.weight),0);
  const axes=soundAxes.map(([lo,hi,soft,bright],i)=>{
    const value=ratings.reduce((sum,r)=>sum+r.entry.sound[i]*r.weight,0)/Math.max(1,total);
    return {lo,hi,value,index:i,label:value<0?lo:hi, words:value<0?soft:bright};
  });
  const top=axes.filter(a=>Math.abs(a.value)>.09).sort((a,b)=>Math.abs(b.value)-Math.abs(a.value));
  return {ratings,axes,top,total,votes,keeps:ratings.filter(r=>r.weight>0).length};
}
function toneMatch(a,b) {
  const cost=a.sound.reduce((sum,x,i)=>sum+axisWeights[i]*(x-b.sound[i])**2,0);
  const sameStyle=a.cut.score && a.cut.score.style===(b.cut?.score?.style||b.style);
  return Math.exp(-cost/3.2) + (sameStyle ? .18 : 0) + (a.take.id===b.take.id ? .105 : 0);
}
function selectTake(available,fresh,model) {
  if(!available.length) return {item:takeQueue[0],why:'Replay'};
  const history=v.seen.filter(id=>heardTakes.has(id)), recent=heardTakes.get(history.at(-1));
  const recentCount=Math.min(8,Math.max(0,available.length-1));
  const candidates=fresh.length?fresh:available.filter(c=>!recentCount||!history.slice(-recentCount).includes(c.id));
  const pool=candidates.length?candidates:available;
  if(!model.ratings.length&&!studioRatings.hasRatings()) return {item:pool[0],why:fresh.length?'First listen':'Replay'};
  const interval={close:8,balanced:4,wide:2}[v.variety]||4;
  const discover=((v.mixCount??history.length)+1)%interval===0;
  const rank=pool.map(c=>{
    let score=0;
    for(const r of model.ratings)score+=toneMatch(c,r.entry)*r.weight;
    score/=Math.max(model.total,.001);
    if(c.cut.score)score+=.24*studioRatings.preference(c.cut.score.style);
    const context=history.slice(-3).map(id=>toneMatch(c,heardTakes.get(id)));
    const novelty=1-Math.max(...context,0);
    // The default learns immediately, with one contrasting pick in every four.
    const adjacent=recent?.take.id===c.take.id && Math.abs(recent.i-c.i)<=1;
    const value=discover ? .32*score+.68*novelty : score+.05*novelty-(adjacent ? .09 : 0);
    const previous=v.recordedVotes?.[c.id]?.vote;
    const replay=fresh.length?0:(previous==='pass'?-.55:previous==='favourite'?.14:0);
    return {c,value:value+(c.cut.checked ? .045 : 0)+replay};
  }).sort((a,b)=>b.value-a.value);
  const item=rank[0].c;
  const reason=model.top.find(a=>a.value*item.sound[a.index]>.055);
  const why=discover?'A little different':reason?reason.label:
    model.keeps?'Based on your picks':'Exploring your taste';
  return {item,why:fresh.length?why:'Replay · '+why};
}
function rememberTone(id,vote) {
  v.recordedVotes??={};
  const current=heardTakes.get(id);
  v.recordedVotes[id]={...v.recordedVotes[id],vote,time:Date.now(),
    ...(current?.take.localSong?{sound:current.sound}:current?.cut.score?{sound:current.sound,style:current.cut.score.style}:{})};
  studioRatings.line(id,v.recordedVotes[id]);
}
function promptPreference(instrument) {
  const {top,ratings}=soundModel();
  if (!ratings.length) return '';
  const words=top.filter(a=>a.index!==5 || instrument==='Guitar')
    .map(a=>instrument!=='Guitar'?a.words.replace('high on the neck','in the upper register'):a.words).slice(0,3);
  return words.length?'Favor '+words.join(', ')+'.':'';
}
function storageFailure(error) {
  console.error(error);
  G('Could not save this choice. Check browser storage.');
}
function redrawTake(card) {
  I=[card];
  card.told={pick:'takes',dealt:'recording',full:0,slow:0};
  Ss();
  zt=true;
  Nn().catch(storageFailure);
}
function chooseTake(vote) {
  const card=I[0];
  if(!card?.recorded || H!=='discover' || X.open || Xe)return;
  Rn();
  const old=O.find(l=>l.id===card.lick.id);
  undoTakes.push({card,old,prior:v.recordedVotes?.[card.id],seen:v.seen,vote,count:v.mixCount});
  v.mixCount=(v.mixCount??v.seen.filter(id=>heardTakes.has(id)).length)+1;
  if(undoTakes.length>20)undoTakes.shift();
  v.seen=[...v.seen.filter(id=>id!==card.id),card.id].slice(-600);
  rememberTone(card.id,vote);
  // Update memory now. IndexedDB transactions run in creation order per store.
  // A new card and its audio need not wait for a full song write.
  if(vote!=='pass') {
    const song=card.sourceSong;
    if(!J.some(s=>s.id===song.id)) {
      J.push(song);
      if(!song.notation)saveTake(song).catch(storageFailure);
      $t('songs',song).catch(storageFailure);
    }
    const shelf=vote==='like'?undefined:vote;
    Yt({...old??card.lick,shelf}).catch(storageFailure);
  }
  ie().catch(storageFailure);
  if((vote==='like'||vote==='favourite')&&j?.step.kind==='discover'&&++j.kept>=j.step.keep)return On();
  if(vote==='pass'&&takeQueue.every(c=>v.recordedVotes[c.id]?.vote==='pass')) {
    // Stop when the whole set has been rejected.
    if(['#redbud','#piano'].includes(location.hash))location.hash='';
    at=Dt.find(d=>d.id==='you');
    zt=false;
    I=[];
    return ae();
  }
  const advance=nextTake();
  redrawTake(advance);
  showDecision(vote);
}
function undoTake() {
  if(H!=='discover'||!I[0]?.recorded||!undoTakes.length)return;
  const {card,old,prior,seen,vote,count}=undoTakes.pop();
  v.mixCount=count;
  v.seen=seen;
  if(prior)v.recordedVotes[card.id]=prior;
  else delete v.recordedVotes[card.id];
  studioRatings.line(card.id,prior);
  if(vote!=='pass') {
    if(old)Yt(old).catch(storageFailure);
    else {
      O=O.filter(l=>l.id!==card.lick.id);
      Tt('licks',card.lick.id).catch(storageFailure);
    }
  }
  ie().catch(storageFailure);
  redrawTake(card);
  showDecision('undo');
}
function showDecision(vote) {
  const text={pass:'Passed',like:'Kept',favourite:'Favorited',later:'Saved for later',undo:'Undone'}[vote];
  const el=document.querySelector('.decision');
  if(!el)return;
  el.textContent=text;
  el.dataset.vote=vote;
  el.classList.add('show');
  setTimeout(()=>el.classList.remove('show'),670);
}
function soundPanel() {
  const m=soundModel();
  X.innerHTML='<div class="stack taste-panel"><header><h2>My sound</h2><button data-act="close" aria-label="Close">×</button></header>'+
    '<p class="soft">'+(m.ratings.length?m.keeps+' kept · '+(m.ratings.length-m.keeps)+' passed':
    'Keep a few licks to teach the mix what you like.')+'</p>'+
    '<div class="axes">'+m.axes.map(a=>'<div><span>'+a.lo+'</span><i><b style="left:'+
       (50+Math.max(-48,Math.min(48,80*a.value)))+'%"></b></i><span>'+a.hi+'</span></div>').join('')+'</div>'+
    '<p>Keep brings similar clips forward. A favorite counts 2½ times as much. Pass steers away. Later stays neutral.</p>'+
    '<label>How often to try something different<select id="variety"><option value="close">Occasionally · 1 in 8</option>'+
    '<option value="balanced">Balanced · 1 in 4</option><option value="wide">Often · 1 in 2</option></select></label>'+
    '<div class="rating-meta"><span data-sync-count>'+studioRatings.counts()+'</span>'+studioRatings.button()+'</div>'+
    '<button class="main" data-act="compose">Shape a lick</button></div>';
  T('#variety').value=v.variety||'balanced';
  T('#variety').onchange=e=>{v.variety=e.target.value;ie().catch(storageFailure)};
  X.showModal();
}

const drawings={
  logo:'<path d="M2 15v2m5-7v12m5-18v24m5-20v16m5-12v8m5-15v22m5-17v12m5-8v4"/>',
  sun:'<circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M2 12h2m16 0h2M5 5l1.5 1.5m11 11L19 19M5 19l1.5-1.5m11-11L19 5"/>',
  moon:'<path d="M21 14A9 9 0 0 1 10 3a8.6 8.6 0 0 0 11 11Z"/>',
  mix:'<path d="M3 6h8m4 0h6M3 12h3m4 0h11M3 18h11m4 0h3"/><circle cx="13" cy="6" r="2"/><circle cx="8" cy="12" r="2"/><circle cx="16" cy="18" r="2"/>',
  spark:'<path d="M11 4q1 9 9 9-8 1-9 9-1-8-9-9 8 0 9-9ZM19 2v6m-3-3h6"/>',
  undo:'<path d="M8 5 3 10l5 5M3 10h11a5.5 5.5 0 0 1 0 11h-3"/>',
  down:'<path d="M12 3v12m-5-5 5 5 5-5M4 16v4h16v-4"/>',
  slow:'<path d="M3 16a9 9 0 1 1 18 0M12 14l-4-5"/><circle cx="12" cy="14" r="1.5"/>',
  reply:'<path d="m7 4-4 4 4 4M3 8h11a6 6 0 1 1 0 12h-4"/>',
  keys:'<rect x="2" y="5" width="20" height="14" rx="3"/><path d="M6 9h.1m4 0h.1m4 0h.1m4 0h.1M6 12h.1m4 0h.1m4 0h.1m4 0h.1M8 15h8"/>'
};
function inkIcon(name) {
  return '<svg aria-hidden="true" viewBox="'+(name==='logo'?'0 0 39 32':'0 0 24 24')+
    '" fill="none" stroke="currentColor" stroke-width="'+(name==='logo'?3:1.7)+
    '" stroke-linecap="round" stroke-linejoin="round">'+drawings[name]+'</svg>';
}
function studioMode() {
  const mode=document.documentElement.dataset.theme==='dark'?'light':'dark';
  return '<button class="tool" data-act="appearance" aria-label="Use '+mode+' mode" title="Use '+mode+' mode">'+inkIcon(mode==='light'?'sun':'moon')+'</button>';
}
function toggleStudio(button) {
  const root=document.documentElement;
  root.dataset.theme=root.dataset.theme==='dark'?'light':'dark';
  localStorage.setItem('practice-studio.solo.appearance',root.dataset.theme);
  button.outerHTML=studioMode();
  if(H==='discover'&&!I[0]?.recorded)Ss();
}
function studioNav() {
  return '<nav class="tabs studio-nav"><div class="signature">'+inkIcon('logo')+'<span>Solo <em>practice</em></span></div>'+
    '<div class="routes"><button data-act="home" '+(H==='home'?'aria-current="page"':'')+'>Home</button>'+Ja.map(([route,name],idx)=>'<button data-act="'+route+'" title="'+(idx+1)+'" '+
    (H===route?'aria-current="page"':'')+'>'+name+'</button>').join('')+'</div><div class="utilities">'+
    '<a class="other-studio" href="https://brenbrenbrenbren.github.io/stringwork/" target="_blank" rel="noopener noreferrer" aria-label="Open Stringwork in another tab"><span>Stringwork </span>↗</a>'+
    (takeQueue.length?'<button class="profile" data-act="profile" aria-label="My sound">'+inkIcon('mix')+'<span>My sound</span></button>':'')+
    '<button class="tool keyboard-tool" title="Keyboard shortcuts (?)" aria-label="All keys" data-act="shortcuts">'+
    inkIcon('keys')+'</button>'+studioMode()+'</div></nav>';
}
// Leave the current study in place when opening the other player.
document.addEventListener('click',e=>{
  if(!e.target.closest('.other-studio'))return;
  if(H==='home'&&T('#wood-play')?.getAttribute('aria-pressed')==='true')T('#wood-play').click();
  if(H==='discover'){Lt++;ut();Bn()}
});
function studioTools() {
  return '<div class="take-tools"><select aria-label="Browse exercises" class="browse">'+
    Dt.map(d=>'<option value="'+d.id+'" '+(d===at?'selected':'')+'>'+C(d.name==='My recording'?'Recording':d.name)+'</option>').join('')+
    (Dt[0].name==='Piano & guitar'?'':'<option value="piano">Piano &amp; guitar</option>')+'</select><button class="open-audio" data-act="importaudio" title="Find phrases and guitar tab in a local file">'+
    inkIcon('logo')+'<span>Open recording</span></button>'+
    '<button class="compose" data-act="compose">'+inkIcon('spark')+'Shape a lick</button></div>';
}
function wireTools() {
  T('[data-act=mood][data-id=takes]').hidden=!mixReady;
  T('[data-act=piano]').hidden=Dt[0].name==='Piano & guitar';
  T('.browse').onchange=e=>e.target.value==='piano'?playPorch():Un('mood',T('[data-act=mood][data-id="'+e.target.value+'"]'));
}
function voteButtons() {
  const action=(id,icon,title,key)=>'<button data-act="'+id+'" aria-label="'+title+'" class="choice">'+icon+'<span>'+title+'</span>'+rt(key)+'</button>';
  return '<div class="votes">'+action('later',ft.later,'Later','↑')+action('pass',ft.pass,'Pass','←')+
     action('like',ft.like,'Keep','→')+action('favourite',ft.star,'Favorite','F')+'</div>';
}
function dealRecording(card) {
  const {number,sourceSong,lick}=card, secs=Math.round(lick.end-lick.start);
  const heard=new Set([...v.seen,...styleVotes().map(r=>r.entry.id)]);
  const left=takeQueue.filter(entry=>!heard.has(entry.id)).length;
  const score=sourceSong.notation;
  const order=String(number).padStart(2,'0');
  const time=s=>Math.floor(s/60)+':'+String(Math.floor(s)%60).padStart(2,'0');
  T('#tone-slot').innerHTML=studioTools();
  wireTools();
  const table=T('.table');
  table.innerHTML='<article class="card studio-card recording" id="card" data-id="'+card.id+'">'+
    '<div class="listening"><div class="about"><div class="eyebrow"><i></i> '+(lick.local?'Recording':score?.tone==='Electric'?'Electric guitar':score?.tone==='Piano'?'Grand piano':score?.tone==='Fiddle'?'Solo fiddle':score?'Acoustic<em> guitar</em>':'Electric guitar')+' <span>/</span> '+order+'</div>'+
    '<h1'+(lick.local?' class="local-name"':'')+'>'+C(sourceSong.title)+'</h1><div class="origin">'+(lick.local?time(lick.start)+' – '+time(lick.end)+' <i></i> '+C(card.label):score?C(score.key+' '+score.mode)+' <i></i> '+score.bpm+' BPM'+(['Fiddle','Piano','Electric'].includes(score.tone)?'':' <i></i> '+score.tone):secs+' sec <i></i> '+C(card.label))+'</div>'+
    '<p class="tip">'+C(card.tip)+'</p></div>'+
    '<div class="player"><strong id="answer-cue" hidden>Your turn</strong>'+
    '<div class="transport"><button class="listen" data-act="replay" id="card-play" aria-label="Play"></button>'+
    '<button class="rate" data-act="slow" aria-pressed="'+(qt<1)+'">'+inkIcon('slow')+'Slow</button>'+
    '<button data-act="reply" aria-pressed="'+replyGap+'" title="Leave room to answer on steel">'+inkIcon('reply')+'Your turn</button></div></div></div>'+
    '<div class="notes">'+takeTab(lick)+'<div class="downloads">'+
    (lick.local?'<button data-act="trim">Trim</button><button data-act="fixtab">Fix tab</button>':'')+
    (score?'<button data-act="midisave"  aria-label="Save MIDI" title="Save current line as MIDI">'+inkIcon('down')+'MIDI</button>':'')+
    '<button class="save-tab"  data-act="tabsave" aria-label="Save tabs" title="Save all guitar tabs">'+
    inkIcon('down')+'<span>Save tabs</span></button></div></div><strong class="choice-tag" hidden></strong></article>';
  const row=T('.choose');
  row.classList.add('swipes');
  row.innerHTML='<div class="feedback"><button data-act="undo" aria-label="Undo last swipe" title="Undo (Z)" '+
    (undoTakes.length?'':'disabled')+'>'+inkIcon('undo')+'Undo</button><span class="decision" role="status"></span></div>'+
    voteButtons()+
    '<div class="remaining">'+(left?left+' unheard':'Revisiting picks')+'<div><b style="width:'+100*(1-left/takeQueue.length)+'%"></b></div></div>';
  Y.forEach(w=>w.destroy()); Y=[];
  wt?.destroy(); wt=null;
  Zt?.destroy(); Zt=new TabClock();
  un=ka();
  installGestures(T('#card'));
  Bn();
  if(score) {
    warmAcoustic(card);
    return;
  }
  bufferTake(sourceSong).catch(()=>{});
  if(!lick.local&&localTakes.length===2) {
    const other=localTakes.find(t=>'song-'+t.id!==sourceSong.id);
    if(other)bufferTake({id:'song-'+other.id,recording:'takes/'+other.id}).catch(()=>{});
  }
}

function installGestures(card) {
  let start;
  const tag=card.querySelector('.choice-tag');
  const direction=(x,y)=>Math.abs(x)>=Math.abs(y)?(x<0?'pass':'like'):(y<0?'later':'favourite');
  function reset() {
    start=null;card.style.transform='';tag.hidden=true;card.classList.remove('dragging');
  }
  card.onpointerdown=e=>{
    if(!e.isPrimary || e.button!==0 || e.target.closest('button,a,select,.notes,.bar-tools'))return;
    start={x:e.clientX,y:e.clientY,at:e.timeStamp,id:e.pointerId};
    card.setPointerCapture(e.pointerId);
  };
  card.onpointermove=e=>{
    if(!start||e.pointerId!==start.id)return;
    const x=e.clientX-start.x, y=e.clientY-start.y, d=Math.max(Math.abs(x),Math.abs(y));
    const vote=direction(x,y);
    card.classList.add('dragging');
    card.style.transform='translate('+(x*.24)+'px,'+(y*.14)+'px) rotate('+(x*.013)+'deg)';
    tag.hidden=d<16;
    tag.dataset.vote=vote;
    tag.textContent={like:'Keep',pass:'Pass',later:'Later',favourite:'Favorite'}[vote];
  };
  card.onpointercancel=card.onlostpointercapture=reset;
  card.onpointerup=e=>{
    if(!start||e.pointerId!==start.id)return;
    const x=e.clientX-start.x, y=e.clientY-start.y, d=Math.max(Math.abs(x),Math.abs(y));
    const fast=d/Math.max(1,e.timeStamp-start.at)>.38;
    reset();
    if(d>=(fast?25:48))pe(direction(x,y));
    else if(d<8)Un('replay',card);
  };
}
let wheelTime=0, wheelAmount=0, wheelVoted=false;
document.addEventListener('wheel',e=>{
  if(H!=='discover'||I[0]?.kind!=='lick'||X.open||e.ctrlKey||!e.target.closest('.listening'))return;
  if(Math.abs(e.deltaX)<=Math.abs(e.deltaY)*1.3)return;
  e.preventDefault();
  if(e.timeStamp-wheelTime>170) {wheelAmount=0;wheelVoted=false;}
  wheelTime=e.timeStamp;
  if(wheelVoted)return;
  wheelAmount+=e.deltaX*(e.deltaMode===1?18:1);
  if(Math.abs(wheelAmount)>58) {
    wheelVoted=true;
    pe(wheelAmount>0?'pass':'like');
  }
},{passive:false});

// Drill the supplied accompaniment and lead against the same measure boundaries.
// Card state is transient. Practice keeps the complete song and its original tab.
let trading=false;
function barWindow(card) {
  const index=card.measure;
  if(index==null)return [0,1];
  return [card.lick.bars[index],card.lick.bars[index+1]??1];
}

async function studyLoop(card,speed) {
  const [a,b]=barWindow(card);
  const trade=trading, solo=leadOnly;
  const stem=mix=>Se(card.recipe,card.pack,mix,{speed});
  const [line,backing]=await Promise.all([stem(solo?'lead':'both'),trade&&!solo?stem('band'):null]);
  if(!trade&&a===0&&b===1)return line;
  const first=Math.round(a*line.length), count=Math.round(b*line.length)-first;
  const loop=new AudioBuffer({length:count*(trade?2:1),numberOfChannels:2,sampleRate:line.sampleRate});
  const edge=Math.min(Math.round(.006*line.sampleRate),count>>1);
  for(let ch=0;ch<2;ch++){
    const y=loop.getChannelData(ch);
    for(const [i,source] of [line,backing].entries()){
      if(!source)continue;
      const offset=i*count;
      y.set(source.getChannelData(ch).subarray(first,first+count),offset);
      for(let j=0;j<edge;j++){
        const gain=.5-.5*Math.cos(Math.PI*j/edge);
        y[offset+j]*=gain;
        y[offset+count-1-j]*=gain;
      }
    }
  }
  return loop;
}

function studyPosition(card,phase) {
  const [a,b]=barWindow(card);
  const echo=trading&&phase>=.5;
  const cue=document.getElementById('answer-cue');
  if(cue&&cue.hidden===echo)cue.hidden=!echo;
  return a+(b-a)*(trading?phase*2%1:phase);
}
function chooseMeasure(button) {
  const card=I[0];
  card.measure=button.dataset.bar==='all'?null:+button.dataset.bar;
  for(const el of document.querySelectorAll('[data-bar]'))el.setAttribute('aria-pressed',el===button);
  zt=true;
  return Nn();
}
function tradeMeasure(button) {
  trading=!trading;
  button.setAttribute('aria-pressed',trading);
  zt=true;
  return Nn();
}
function studyCard(card) {
  const {lick,pack}=card;
  const count=lick.bars.length;
  const bend=guitar.score(Ie(card.recipe,pack),pack.lines).find(n=>n.bend);
  const bars=['all',...lick.bars.keys()].map(i=>'<button data-act="measure" data-bar="'+i+
    '" aria-label="'+(i==='all'?'All bars':'Loop bar '+(i+1))+'" aria-pressed="'+(i==='all'?card.measure==null:card.measure===i)+'">'+
    (i==='all'?'All':i+1)+'</button>').join('');
  const tip=card.tip.split('. ')[0].replace(/\.$/,'')+'.';
  T('#tone-slot').innerHTML=studioTools();
  wireTools();
  T('.table').innerHTML='<article class="card studio-card study" id="card" data-id="'+C(card.id)+'">'+
    '<div class="listening"><div class="about"><div class="eyebrow"><i></i> Guitar <span>/</span> '+count+' bars</div>'+
    '<h1>'+C(lick.name)+'</h1><div class="origin">'+C(lick.key)+' <i></i> '+pack.tempo+' BPM <i></i> '+Math.round(card.song.duration)+' sec</div>'+
    '<p class="tip">'+C(tip)+'</p></div>'+
    '<div class="player"><strong id="answer-cue" hidden>Your turn</strong>'+
    '<div class="transport"><button class="listen" data-act="replay" id="card-play" aria-label="Play"></button>'+
    '<button class="rate" data-act="slow" aria-pressed="'+(qt<1)+'">'+inkIcon('slow')+'Slow</button>'+
    '<button data-act="trade" aria-pressed="'+trading+'" title="Hear the line, then play over the backing. Solo leaves silence.">'+inkIcon('reply')+'Your turn</button>'+
    '<button data-act="isolate" aria-pressed="'+leadOnly+'" title="Isolate the guitar">Solo</button></div></div></div>'+
    '<div class="bar-tools"><div class="bar-pick" role="group" aria-label="Loop a bar"><span>Loop</span>'+bars+'</div>'+
    (bend?'<button data-act="bend" data-time="'+Math.max(0,bend.at-.24)+'">Hear bend</button>':'')+
    '<select id="voice" aria-label="Guitar tone">'+Object.entries(tones).map(([id,p])=>'<option value="'+id+'" '+(tone===id?'selected':'')+'>'+p.name+'</option>').join('')+'</select></div>'+
    '<div class="notes"><div id="tab"></div><div id="head"></div></div><strong class="choice-tag" hidden></strong></article>';
  T('#voice').onchange=e=>changeSound({dataset:{tone:e.target.value}});
  const row=T('.choose');
  row.classList.add('swipes');
  row.innerHTML='<span class="study-hint">Swipe to choose</span>'+voteButtons()+'<span class="study-hint">Space to play</span>';
  Y.forEach(w=>w.destroy());Y=[];
  wt?.destroy();wt=null;
  Zt?.destroy();Zt=new TabClock();
  un=ka();
  if(lick.tab)As(card);
  installGestures(T('#card'));
  Bn();
}

// Let a narrow display scroll through a single readable staff. AlphaTab otherwise
// compresses the whole system on a resize, but keeps the old cursor coordinates.
function followStaff(host,spot) {
  if(!host.closest('.study')||host.scrollWidth<=host.clientWidth+2)return;
  const x=spot.x-host.scrollLeft;
  if(x<15||x>host.clientWidth-45)host.scrollLeft=Math.max(0,spot.x-host.clientWidth*.28);
}

// The analysis runs in a worker. Playback always uses the imported recording.
// Pitch is a monophonic estimate in the range of a standard 22-fret guitar.
function traceLead({samples:x,rate,offset,seconds,single}) {
  const hop=Math.round(rate*.012), size=Math.round(rate*.024);
  const longest=Math.ceil(rate/79), shortest=Math.floor(rate/1220);
  const rms=[], slope=[], pitches=[], curve=new Float32Array(longest+2);
  let highest=0;
  for(let i=0;i<x.length;i+=hop) {
    let energy=0,diff=0;
    for(let j=i;j<Math.min(i+hop,x.length);j++) {
      energy+=x[j]*x[j];
      if(j)diff+=(x[j]-x[j-1])**2;
    }
    const level=Math.sqrt(energy/hop);
    highest=Math.max(highest,level);
    rms.push(level);slope.push(diff);
  }
  if(highest<1e-5)return [];
  const tick=hop/rate;
  function pitch(i) {
    // Cumulative mean normalized difference, with parabolic lag refinement.
    let sum=0,best=0;
    for(let lag=1;lag<curve.length;lag++) {
      let d=0;
      for(let j=i;j<i+size;j++)d+=(x[j]-x[j+lag])**2;
      sum+=d;
      curve[lag]=sum?d*lag/sum:1;
      const mid=lag-1;
      if(mid<shortest||curve[mid]>curve[lag]||curve[mid]>=curve[mid-1])continue;
      if(!best||curve[mid]<curve[best]-.065)best=mid;
      if(curve[mid]<.125)break;
    }
    if(!best||curve[best]>.25)return 0;
    const a=curve[best-1],b=curve[best],c=curve[best+1];
    const period=best+.5*(a-c)/(a+c-2*b||1);
    const value=69+12*Math.log2(rate/period/440);
    return value>=39.5&&value<86.5?value:0;
  }
  const edge=Math.floor((size+longest+1)/2);
  for(let k=0;k<rms.length;k++) {
    const i=k*hop-edge;
    pitches.push(i>=0&&i+size+longest+1<x.length&&rms[k]>highest*.024?pitch(i):0);
  }
  // Debounce vibrato, allow brief dropouts, keep rearticulated notes separate.
  const smooth=pitches.map((p,i)=>{
    const a=pitches[i-1]||0,c=pitches[i+1]||0;
    return a+p+c-Math.max(a,p,c)-Math.min(a,p,c);
  });
  const notes=[];
  let note=0,start=0;
  for(let k=0;k<=smooth.length;k++) {
    const p=smooth[k]||0;
    const m=note&&Math.abs(p-note)<.65?note:Math.round(p);
    const strike=k-start>7&&rms[k-1]<rms[k]*.42&&rms[k]>highest*.1;
    if(m===note&&!strike)continue;
    if(note&&k-start>=4) {
      const last=notes.at(-1);
      if(last&&last[2]===note&&start-last[1]<=3&&!strike)last[1]=k;
      else notes.push([start,k,note,0]);
    }
    note=m; start=k;
  }
  // During overlapping note attacks the detector can briefly lock onto a
  // subharmonic more than an octave below both neighbors.
  for(let k=notes.length-2;k>0;k--) {
    const [a,b,p]=notes[k];
    if(b-a<8&&p+12<Math.min(notes[k-1][2],notes[k+1][2]))notes.splice(k,1);
  }
  // Recognize a continuous rising contour between two stable pitches. Don't
  // infer a bend from a fretted step when there's no intervening pitch.
  for(let k=0;k<notes.length-1;k++) {
    const a=notes[k], b=notes[k+1], c=notes[k+2];
    const target=c&&b[1]-b[0]<33&&b[2]===a[2]+1&&c[2]===a[2]+2?c:b;
    const delta=target[2]-a[2];
    if(delta<1||delta>2||target[0]-a[1]>34||target[1]-a[0]<22)continue;
    const change=smooth.slice(a[1]-3,target[0]+4);
    if(change.every((p,i)=>!i||p>=change[i-1]-.28&&p<change[i-1]+.52)
        &&change.filter(p=>p>a[2]+.25&&p<target[2]-.25).length>=2) {
      a[1]=target[1];a[3]=delta;notes.splice(k+1,target===c?2:1);
    }
  }
  const cuts=[];
  const span=rms.length;
  let lo=0,hi=span;
  const frames=s=>Math.round(s/tick);
  if(!single) {
    while(lo<hi&&rms[lo]<highest*.028)lo++;
    while(hi>lo&&rms[hi-1]<highest*.028)hi--;
    lo=Math.max(0,lo-frames(.1));hi=Math.min(span,hi+frames(.18));
  }
  while(lo<hi) {
    let end=hi;
    if(!single&&hi-lo>frames(7.2)) {
      let best=hi-lo>frames(10)?Infinity:.07;
      for(let k=lo+frames(3.4);k<=Math.min(lo+frames(9),hi-frames(2.5));k++) {
        let local=0;
        for(let t=-5;t<5;t++)local+=rms[k+t];
        const score=local/(10*highest)+.013*Math.abs((k-lo)*tick-6.5);
        if(score<best){best=score;end=k;}
      }
    }
    let begin=lo;
    lo=end;
    if(!single) {
      while(begin<end&&rms[begin]<highest*.018)begin++;
      if(begin===end)continue;
      while(end>begin&&rms[end-1]<highest*.018)end--;
      begin=Math.max(0,begin-frames(.075));
      end=Math.min(lo,end+frames(.14));
      if(end-begin<frames(.25))continue;
    }
    let loud=0,energy=0,edges=0,attack=0;
    for(let i=begin;i<end;i++) {
      loud=Math.max(loud,rms[i]);energy+=hop*rms[i]**2;edges+=slope[i];
      attack+=Math.max(0,rms[i]-(rms[i-1]||0))**2;
    }
    if(loud<highest*.025)continue;
    const stamp=i=>offset+Math.min(seconds,i*tick);
    const lead=notes.filter(([a,b])=>Math.min(b,end)-Math.max(a,begin)>=3).map(([a,b,p,d])=>
      [stamp(Math.max(a,begin)),stamp(Math.min(b,end)),p,d]);
    const peaks=Array.from({length:142},(_,i)=>{
      const l=begin+Math.floor((end-begin)*i/142), u=begin+Math.ceil((end-begin)*(i+1)/142);
      let v=0;
      for(let j=l;j<u;j++)v=Math.max(v,rms[j]);
      return Math.max(1,Math.round(94*Math.pow(v/loud,.7)));
    });
    cuts.push({start:stamp(begin),end:stamp(end),notes:lead,peaks,
      sound:[10*Math.log10(1e-9+edges/energy),Math.sqrt(attack*hop/energy)]});
  }
  return cuts;
}

async function analyzeAudio(buffer,first,last,single) {
  const stride=Math.max(1,Math.round(buffer.sampleRate/11025));
  const rate=buffer.sampleRate/stride;
  const from=Math.round(first*buffer.sampleRate);
  const length=Math.min(buffer.length,Math.round(last*buffer.sampleRate))-from;
  const samples=new Float32Array(Math.floor(length/stride));
  for(let c=0;c<Math.min(2,buffer.numberOfChannels);c++) {
    const channel=buffer.getChannelData(c);
    for(let i=0,j=from;i<samples.length;i++) {
      let x=0;
      for(let k=0;k<stride;k++)x+=channel[j++];
      samples[i]+=x/stride;
    }
  }
  const url=URL.createObjectURL(new Blob(['onmessage=e=>postMessage((',traceLead.toString(),')(e.data))'],{type:'text/javascript'}));
  let worker;
  try {
    worker=new Worker(url);
    return await new Promise((resolve,reject)=>{
      worker.onmessage=e=>resolve(e.data);
      worker.onerror=reject;
      worker.postMessage({samples,rate,offset:first,seconds:last-first,single},[samples.buffer]);
    });
  } finally {worker?.terminate();URL.revokeObjectURL(url);}
}

function openMusic() {
  Ln('audio/*,.m4a,.mp3,.wav,.flac,.aif,.aiff',file=>ps(file,true));
}

async function findMusic(single=false,fromStart=false) {
  if(H!=='edit'||!U||U.song.recipe||U.song.notation||U.song.recording)return;
  const {song,buffer}=U, page=A;
  const first=fromStart?0:g.start, last=single?g.end:Math.min(song.duration,first+300);
  if(last-first<.2||single&&last-first>60)return G('Select between 0.2 and 60 seconds.');
  const buttons=Array.from(document.querySelectorAll('.find-music button'));
  if(buttons.some(b=>b.disabled))return;
  buttons.forEach(b=>b.disabled=true);
  Lt++;ut();
  const label=T('.find-music small');
  label.textContent='Finding pauses and estimating notes on this device…';
  try {
    const cuts=await analyzeAudio(buffer,first,last,single);
    if(A!==page)return;
    if(!cuts.length){label.textContent='No clear audio here. Try another section.';return;}
    const take={id:song.id,title:song.title,duration:song.duration,localSong:song};
    const entries=cuts.map((cut,i)=>{
      const id='local-'+song.id+'-'+Math.round(cut.start*100)+'-'+Math.round(cut.end*100);
      const prior=song.tabEdits?.[id];
      if(prior){cut.notes=prior;cut.edited=true;}
      return {id,take,cut,i};
    });
    T('#toast').classList.remove('on');
    decodedTakes.clear();takeFiles.clear();
    decodedTakes.set(song.id,Promise.resolve(buffer));
    takeQueue.splice(0,takeQueue.length,...entries);
    heardTakes.clear();
    for(const entry of entries)heardTakes.set(entry.id,entry);
    describeClips();
    mixReady=true;activeBrief=undefined;Dt[0].name='My recording';
    at=Dt[0];I=[];qt=1;zt=true;
    if(['#redbud','#piano'].includes(location.hash))location.hash='';
    await vt();
    if(A===page)await ae();
    if(last<song.duration&&!single)G('First five minutes ready. Use Trim to choose a later start.');
  } catch(error) {
    console.error(error);
    label.textContent='Could not estimate the notes. You can still loop the audio.';
  } finally {buttons.forEach(b=>b.disabled=false);}
}

async function trimRecording() {
  const card=I[0];
  await fn(card.sourceSong.id);
  if(H==='edit'&&g?.songId===card.sourceSong.id)hn([card.lick.start,card.lick.end],true);
}

function fixTab() {
  const card=I[0], entry=heardTakes.get(card.id);
  if(!entry?.take.localSong)return;
  const {cut,take}=entry;
  const tokens=cut.notes.map(([a,b,m,d,_,name])=>(name||octaveName(m))+(d?'~'+d:''));
  X.innerHTML='<div class="stack prompt-maker fix-tab"><h2>Correct the guitar tab</h2>'+
    '<p>Change a pitch in its time slot. Use ~1 or ~2 for a bend, or a dash for silence. Adding or removing slots spaces the notes evenly.</p>'+
    '<textarea id="correction" rows="4" aria-label="Correct pitches" placeholder="B3 D4~2 E4"></textarea>'+
    '<div id="new-tab"></div><p class="soft" id="fix-error"></p><div class="tools"><button class="main" id="apply-notes">Save tab</button>'+
    '<button data-act="close">Cancel</button></div></div>';
  const input=T('#correction'),save=T('#apply-notes');
  input.value=tokens.join(' ');
  let lead;
  input.oninput=()=>{
    try {
      const parts=input.value.trim().split(/[\s,]+/).filter(Boolean);
      if(!parts.length||parts.length>200)throw Error('Enter 1–200 slots.');
      const width=(cut.end-cut.start)/parts.length;
      lead=parts.flatMap((token,i)=>{
        if(token==='-')return [];
        const m=token.match(/^([A-G][♭♯b#]?[2-6])(?:~([12]))?$/i);
        if(!m)throw Error('Use a pitch with its octave, such as C#4, or a dash.');
        const midi=readGuide(m[1]).pitches[0],bend=+m[2]||0;
        if(bend&&(midi===40||midi+bend>86))throw Error('That bend is outside the fretboard.');
        const [a,b]=parts.length===tokens.length?cut.notes[i]:[cut.start+i*width,cut.start+(i+1)*width];
        const name=m[1][0].toUpperCase()+m[1].slice(1).replace('b','♭').replace('#','♯');
        return [[a,b,midi,bend,null,name]];
      });
      if(!lead.length)throw Error('Include at least one pitch.');
      T('#new-tab').innerHTML=takeTab({...card.lick,lead,edited:true});
      T('#fix-error').textContent='The recording stays unchanged.';
      save.disabled=false;
    }catch(e){T('#fix-error').textContent=e.message;save.disabled=true;T('#new-tab').replaceChildren();}
  };
  input.oninput();
  save.onclick=async()=>{
    save.disabled=true;
    try {
      const song=take.localSong;
      const updated={...song,tabEdits:{...song.tabEdits,[entry.id]:lead}};
      await $t('songs',updated);
      Object.assign(song,updated);
      card.lick.lead=cut.notes=lead;card.lick.edited=cut.edited=true;
      const saved=O.find(l=>l.id===card.lick.id);
      if(saved)await Yt({...saved,lead,edited:true});
      describeClips();
      X.close();X.replaceChildren();if(I[0]===card&&H==='discover')Ss();
    } catch(e){save.disabled=false;storageFailure(e);}
  };
  X.showModal();
}

function forgetSource(id) {
  decodedTakes.delete(id);
  for(const key in v.recordedVotes||{})if(key.startsWith('local-'+id+'-'))delete v.recordedVotes[key];
  if(takeQueue[0]?.take.localSong?.id===id) {
    I=[];takeQueue.length=0;heardTakes.clear();
    at=Dt.find(m=>m.id==='you');Dt[0].name='Shape a lick';mixReady=false;
  }
  ie().catch(storageFailure);
}

// A small, inspectable grammar. Show the actual settings before playing anything.
const briefExamples=[
  ['Flatpick','Warm bluegrass run in G major at 106 bpm. Start with D3 E3 G3 A3, finish on G2.'],
  ['Crosspick','Clear crosspicking in D Mixolydian at 118 bpm. Start with D3 A3 D4. End on D3.'],
  ['Space','A gentle, spacious answer in A Dorian at 82 bpm, light swing, no bends.'],
  ['Bend','Warm G major at 88 bpm. Play exactly G3 B3 D4~2:3 B3 A3 G3:3 r:2']
];
const feelNames={All:'All phrases',run:'Bluegrass run',roll:'Crosspicking',answer:'Call and answer',lilt:'Lyrical'};
function readBrief(sentence,base) {
  const input=sentence.replaceAll('♭','b').replaceAll('♯','#').replace(/\b([A-G])[- ](flat|sharp)\b/gi,
    (_,n,a)=>n+(a.toLowerCase()==='flat'?'b':'#'));
  const parsed={};
  const modes=Object.keys(modeBook).sort((a,b)=>b.length-a.length).concat(['minor','Ionian','Aeolian','pentatonic']);
  const mode=input.match(new RegExp('\\b('+modes.join('|')+')\\b','i'))?.[0];
  if(mode)parsed.mode=({minor:'Natural minor',aeolian:'Natural minor',ionian:'Major',pentatonic:'Major pentatonic'})[mode.toLowerCase()]
    ||modes.find(m=>m.toLowerCase()===mode.toLowerCase());
  const note='([A-G][b#]?)(?![a-z0-9#])';
  const tonic=(input.match(new RegExp('\\b(?:in(?: the key of)?|key(?: of)?)\\s+'+note,'i'))||
    input.match(new RegExp('\\b'+note+'\\s+(?:'+modes.join('|')+')\\b','i')))?.[1];
  if(tonic) {
    parsed.key=tonic[0].toUpperCase()+tonic.slice(1).toLowerCase();
    if(!keyNames.includes(parsed.key))parsed.key=keyNames.find(k=>pitchClass(k)===pitchClass(parsed.key));
  }
  const bpm=input.match(/\b(\d{2,3})\s*bpm\b/i)||input.match(/\b(?:at|tempo)\s+(\d{2,3})\b/i);
  if(bpm)parsed.bpm=+bpm[1];
  else if(/\b(slower|slower pace)\b/i.test(input))parsed.bpm=base.bpm-12;
  else if(/\bfaster\b/i.test(input))parsed.bpm=base.bpm+12;
  else if(/\b(slow|unhurried)\b/i.test(input))parsed.bpm=76;
  else if(/\b(fast|quick|brisk)\b/i.test(input))parsed.bpm=128;
  if(/cross[- ]?pick|rolling|arpeggio|open strings/i.test(input))parsed.feel='roll';
  else if(/answer|spac(e|ious)|question|call and response/i.test(input))parsed.feel='answer';
  else if(/lyrical|singing|sustain|lilt|ballad|melodic/i.test(input))parsed.feel='lilt';
  else if(/bluegrass|flat[- ]?pick|\bruns?\b|breakdown/i.test(input))parsed.feel='run';
  if(/warm|gentle|soft|round|mellow|less bri(ght|ttle)/i.test(input))parsed.tone='Round';
  else if(/bright|crisp|sharp attack|hard pick/i.test(input))parsed.tone='Crisp';
  else if(/clear|balanced|clean/i.test(input))parsed.tone='Balanced';
  if(/no swing|straight|even eighth/i.test(input))parsed.swing=0;
  else if(/swing|shuffle|swung/i.test(input))parsed.swing=/light|slight|little|subtle/i.test(input)?.12:.26;
  if(/\b(fiddle|violin)\b/i.test(input))parsed.tone='Fiddle';
  if(/electric|fingerpick/i.test(input))parsed.tone='Electric';
  if(/piano|grand keys/i.test(input)){parsed.tone='Piano';parsed.bends=false;}
  if(/bend/i.test(input))parsed.bends=!/(?:no|without|avoid)(?: any)? (?:string )?bends?/i.test(input);
  if(/allow accidentals|allow chromatic/i.test(input))parsed.lock=false;
  if(/strict|in scale only|no accidentals|stay in (?:the )?(?:key|scale)/i.test(input))parsed.lock=true;
  const sequence=input.match(/\b(start(?:ing)?(?: with| on)|open(?:ing)?(?: with| on)|example|play exactly|exact notes|notes)[: ]+(.+?)(?=\.(?!\d)|\s*(?:,|and)?\s*(?:finish|end|land|resolve|at \d)\b|$)/i);
  if(sequence) {
    const exact=/exact|^notes/i.test(sequence[1]);
    parsed.example=exact?'':sequence[2].trim();
    parsed.exact=exact?sequence[2].trim():'';
  }
  const end=input.match(/\b(?:end|finish|land|resolve)(?:ing)? (?:on|with|to) ([A-G][b#]?[2-6]?)(?![a-z0-9#])/i);
  if(end)parsed.finish=end[1];
  return parsed;
}
function spellEvents(score) {
  return score.events.map(e=>(e.pitch?(e.accent?'>':'')+octaveName(e.pitch)+(e.bend?'~'+e.bend:'')+(e.other?'+'+octaveName(e.other):''):'r')+
    (e.units===1?'':':'+e.units)).join(' ');
}
let mixReady=false,activeBrief;
function activateMix(cfg) {
  reloadStudies(cfg);
  activeBrief=cfg;
  mixReady=true;
  Dt[0].name='My mix';
}
function shapeLine() {
  if(_()){Lt++;ut();Bn();}
  const current=I[0]?.sourceSong?.notation;
  const ids=['key','mode','bpm','feel','tone','swing','example','finish','exact','lock','bends'];
  const el=id=>T('#line-'+id);
  const select=(id,name,items)=>'<label>'+name+'<select id="line-'+id+'">'+
    Object.entries(items).map(([key,value])=>'<option value="'+key+'">'+value+'</option>').join('')+'</select></label>';
  const options=arr=>Object.fromEntries(arr.map(v=>[v,v]));
  X.innerHTML='<div class="prompt-maker line-editor"><header><h2>Shape a lick</h2>'+
    '<button id="line-source" title="Loop part of a recording on this device">Open recording</button><button data-act="close" aria-label="Close">×</button></header>'+
    '<label>Describe the playing<textarea rows="2" id="line-words" maxlength="460" placeholder="Warm bluegrass run in G major at 106 bpm. End on G2."></textarea></label>'+
    '<div class="line-examples"><button id="line-electric">Electric</button><button id="line-piano">Piano</button><button id="line-fiddle">Fiddle</button>'+briefExamples.map(([name],i)=>'<button data-say="'+i+'">'+name+'</button>').join('')+'</div>'+
    '<p id="line-readout" class="soft"></p>'+
    '<div class="music-fields">'+select('key','Key',options(keyNames))+select('mode','Scale',options(Object.keys(modeBook)))+
      '<label>Tempo<input type="number" id="line-bpm" min="48" max="196" step="1"></label>'+
      select('feel','Phrasing',feelNames)+select('tone','Tone',options(['Vary',...toneNames,'Electric','Piano','Fiddle']))+
      select('swing','Timing',{0:'Straight',.12:'Light swing',.26:'Swing'})+'</div>'+
    '<p class="scale-card" id="line-scale"></p>'+
    '<div class="line-options"><label><input type="checkbox" id="line-lock">Stay in scale</label>'+
    '<label><input type="checkbox" id="line-bends">Add bends</label></div>'+
    '<div class="seed"><label>Start with<input id="line-example" placeholder="G3 B3 D4" maxlength="150"></label>'+
      '<label>End on<input id="line-finish" placeholder="G3" maxlength="5"></label></div>'+
    (current&&!['Fiddle','Piano','Electric'].includes(current.tone)?'<button class="opening" id="line-seed">Use this lick’s opening</button>':'')+
    '<div class="exact-row"><label for="line-exact">Exact notes</label>'+
      (current?'<button id="line-edit">Edit current notes</button>':'')+
      '<button id="line-clear">Clear notes</button></div>'+
    '<textarea rows="2" id="line-exact" maxlength="1250" spellcheck="false" placeholder="Optional · G3 B3 D4~2:3 B3 A3 G3:2 r"></textarea>'+
    '<p class="soft">One eighth per note. G3:2 lasts a quarter. Use r for a rest, &gt; for an accent and D4~2 for a whole-step bend. Exact notes replace the phrase.</p>'+
    '<p id="line-bowing" hidden>Use + for a double stop. In F4~1+A4, F slides up to F♯ while A holds. The study allows F natural as a passing tone.</p>'+
    '<div class="editor-footer"><p id="line-result" role="status"></p><div><button id="line-reset">Reset</button>'+
      '<button id="line-play" class="main">Apply &amp; play</button></div></div>'+
    '<button class="suno-guide" data-act="sunoguide">Suno prompt &amp; MIDI guide ↗</button></div>';
  const read=()=>Object.fromEntries(ids.map(id=>{
    const field=el(id);
    return [id,field.type==='checkbox'?field.checked:['bpm','swing'].includes(id)?+field.value:field.value.trim()];
  }));
  function set(values) {
    for(const [id,value] of Object.entries(values)) {
      if(!ids.includes(id))continue;
      if(el(id).type==='checkbox')el(id).checked=value;
      else el(id).value=value;
    }
  }
  function showError(e) {
    el('result').textContent=e.message;
    el('result').className='invalid';
    el('play').disabled=true;
  }
  function validate() {
    const cfg=read();
    el('key').dataset.before=cfg.key;
    el('scale').textContent=scaleNames(cfg).join('   ');
    el('clear').hidden=!cfg.exact;
    el('bowing').hidden=cfg.tone!=='Fiddle';
    for(const id of ['example','finish','feel','bends'])el(id).disabled=!!cfg.exact;
    try {
      if(!Number.isInteger(cfg.bpm)||cfg.bpm<48||cfg.bpm>196)throw Error('Choose 48–196 BPM.');
      const lines=createStudies(cfg);
      el('play').textContent=cfg.exact?'Play my notes':'Try templates';
      el('result').textContent=cfg.exact?lines[0].cut.notes.length+' notes · '+lines[0].cut.end.toFixed(1)+' sec':lines.length+' templates · '+cfg.key+' '+cfg.mode;
      if(lines[0].cut.score.porch||lines[0].cut.score.returning)el('result').textContent+=' · Piano backing';
      el('result').className='';
      el('play').disabled=false;
      return cfg;
    }catch(error){showError(error);}
  }
  function translate() {
    try {
      const text=el('words').value;
      const parsed=readBrief(text,base);
      if(!parsed.exact&&(parsed.feel||parsed.finish||parsed.bends)&&base.tone!=='Fiddle')parsed.exact='';
      if(parsed.key&&parsed.exact===undefined)parsed.exact=shiftWrittenLine(base,parsed.key);
      set({...base,...parsed});
      const fields=Object.keys(parsed).filter(k=>parsed[k]!=='').map(k=>({mode:'scale',feel:'phrasing',bpm:'tempo',example:'opening',exact:'notes',lock:'scale lock'})[k]||k);
      el('readout').textContent=!text?'Try a phrase above or adjust the controls below.':fields.length?
        'Recognized '+fields.join(', ')+'. Only the settings shown will play.':'I didn’t recognize a setting. Try a key, a scale, a tempo or an example above.';
      validate();
    }catch(error){showError(error);}
  }
  let base={...defaultBrief,...(activeBrief||v.brief)};
  if(current?.porch||current?.returning)base={...base,tone:current.tone,bpm:current.bpm,key:current.key,mode:current.mode,exact:spellEvents(current),lock:false};
  set(base);
  el('readout').textContent='Try a phrase above or adjust the controls below.';
  for(const id of ids)el(id).oninput=()=>{
    if(id==='key'){
      const prev=el('key').dataset.before;
      if(prev)el('exact').value=shiftWrittenLine({...read(),key:prev},el('key').value);
    }
    base=read();validate();
  };
  el('electric').onclick=()=>{base=returnBrief();el('words').value='';set(base);validate();};
  el('piano').onclick=()=>{
    base=porchBrief();el('words').value='';set(base);validate();
  };
  el('fiddle').onclick=()=>{
    base=fiddleBrief();
    el('words').value='';
    set(base);
    validate();
  };
  el('words').oninput=translate;
  el('source').onclick=()=>{
    X.close();
    Un('add-song',el('source'));
  };
  X.querySelectorAll('[data-say]').forEach(button=>button.onclick=()=>{
    base={...defaultBrief};
    el('words').value=briefExamples[button.dataset.say][1];translate();
  });
  if(el('seed'))el('seed').onclick=()=>{
    let end=0,count=0;
    while(end<current.events.length&&count<4)if(current.events[end++].pitch)count++;
    base={...defaultBrief,...v.brief,exact:'',example:spellEvents({events:current.events.slice(0,end)}),
      tone:current.tone,feel:current.style,finish:'',bends:false};
    set(base);el('words').value='';el('readout').textContent='The opening stays fixed as you swipe through different endings.';
    validate();
  };
  if(current)el('edit').onclick=()=>{
    el('words').value='';
    el('readout').textContent='Editing this line. Clear notes to browse phrases again.';
    base={...defaultBrief,...(activeBrief||v.brief),key:current.key,mode:current.mode,bpm:current.bpm,swing:current.swing,tone:current.tone,
      exact:current.bowStudy?fiddleLine:spellEvents(current),example:'',finish:'',bends:false};
    set(base);validate();el('exact').focus();
  };
  el('clear').onclick=()=>{el('exact').value='';base=read();validate()};
  el('reset').onclick=()=>{base={...defaultBrief};el('words').value='';translate()};
  el('play').onclick=()=>{
    const cfg=validate();
    if(!cfg)return;
    activateMix(cfg);
    if(['#redbud','#piano'].includes(location.hash))location.hash='';
    v.brief=cfg;
    ie().catch(storageFailure);
    X.close();qt=1;
    Un('mood',T('[data-id=takes]')||{dataset:{id:'takes'}});
  };
  validate();
  if(!X.open)X.showModal();
  X.scrollTop=0;
}

// Home lessons share a beat clock and an explicit right-hand part. Pitch offsets
// are semitones from G3. Leave space for the player's response in each bar.
const homeKeys=['C','Db','D','Eb','E','F','F#','G','Ab','A','Bb','B'];
const homeDegrees=[0,2,4,5,7,9,11];
const homeStrings=[64,59,55,50,45,40];
const homePack=JSON.parse(new TextDecoder().decode(readAsset('packs/packs.json')))
  .find(p=>p.id==='sliding-home').phrases[0].cells;
function homeNote(key,degree,alter=0) {
  const name=homeKeys[key], letters='CDEFGAB', i=(letters.indexOf(name[0])+degree-1)%7;
  const a=(key+homeDegrees[degree-1]+alter-[0,2,4,5,7,9,11][i]+18)%12-6;
  return letters[i]+(a<0?'♭'.repeat(-a):'♯'.repeat(a));
}
const homeLessons=[
  {id:'sixths',label:'Sixths',title:'Sliding home in sixths',bpm:72,tag:'Hammer-on',
    changes:[[0,1],[4,6,'m'],[8,4],[12,5],[14,1]],
    cue:key=>{
      const across=key>=3&&key<=6;
      return 'Bar 3 · Hold the high '+homeNote(key,1)+' with your '+(across?'pinky':'ring finger')+'. Hammer '+homeNote(key,4)+' to '+homeNote(key,5)+' underneath with your '+(across?'ring finger':'pinky')+'.';
    },
    turn:'Leave out the first hammer. Bring it back quietly under the held note in bar 3.'},
  {id:'passing',label:'Passing light',title:'Passing light',bpm:96,tag:'Voice leading',
    changes:[[1,4,'6/9'],[3,4,'°7',1],[5,1,'/5'],[7,6,'7♭9'],[9,2,'m9'],[11,5,'13'],[13,1,'6']],
    cue:key=>'Start with the pickup. Let the top note of each pair sing through the change to '+homeNote(key,4,1)+'°7.',
    turn:'Keep only the high notes of the pairs, then improvise a quieter way between them.'},
  {id:'arc',label:'Arpeggios',title:'Two octaves',bpm:72,tag:'Major triad',
    changes:[[0,1],[4,1]],
    cue:key=>'Rise through '+[1,3,5].map(d=>homeNote(key,d)).join(' · ')+'. Release each string as the next speaks. Descend more softly.',
    turn:'Keep the high point in time. Skip the first fifth on the way up, then fill the gap with a rest.'},
  {id:'rise',label:'Open lines',title:'Over the ridge',bpm:84,tag:'Leaps & steps',
    changes:[[0,1],[4,4,'maj7'],[8,2,'m7'],[10,5,'7'],[12,1,'6']],
    cue:key=>'Let the third lead you up. Land lightly on '+homeNote(key,6)+' in bar 2 and give the high '+homeNote(key,1)+' its full length.',
    turn:'Keep the first three notes. Start half a beat later and still reach the same high point.',
    // Beat, interval, velocity, gate in beats, optional lower voice.
    line:[[.51,-5,53,.34],[1,0,69,.44],[1.53,4,64,.39],[2,9,79,.82],[3.06,7,64,.31],[3.53,4,54,.32],
      [4,9,70,.38],[4.51,11,63,.29],[4.77,9,52,.21],[5.02,7,61,.34],[5.54,12,84,1.55,4],[7.47,9,57,.42],
      [8,5,72,.76],[9.01,0,49,.39],[9.52,4,64,.36],[10,11,80,.67],[10.77,9,59,.22],[11.04,5,62,.47],[11.57,7,57,.29],
      [12.04,4,73,1.35,-5],[13.52,2,58,.4],[14.04,-3,50,.38],[14.54,0,66,.96]]},
  {id:'lift',label:'Fiddle line',title:'Up through the pines',bpm:92,tag:'Uneven accents',
    changes:[[0,1],[4,6,'m7'],[6,4,'6'],[8,1,'/3'],[10,5,'7'],[12,1,'6']],
    cue:key=>'Group the first eight notes in threes, then twos. Ease back on the climb and land on '+homeNote(key,3)+' exactly with the bass in bar 3.',
    turn:'Sing the high answer just once. Leave its first two notes out when you play it back.',
    line:[[0,-5,72,.22],[.256,-3,53,.22],[.518,0,57,.21],[.768,4,75,.23],[1.024,2,55,.21],[1.276,-5,52,.23],
      [1.52,0,76,.22],[1.76,4,59,.22],[2.032,7,85,.8],[3.025,4,59,.23],[3.3,2,54,.21],[3.532,0,48,.39],
      [4.022,-3,71,.4],[4.55,4,62,.23],[4.82,7,70,.21],[5.076,11,82,.52],[5.815,9,58,.18],
      [6.036,12,86,.72,4],[6.821,9,52,.18],[7.04,7,71,.21],[7.29,5,53,.22],[7.52,9,62,.22],[7.766,7,49,.18],
      [8,4,79,.81],[9.05,-5,50,.2],[9.28,0,57,.21],[9.54,4,66,.23],[9.8,7,69,.17],[10.03,11,82,.47],
      [10.58,9,71,.2],[10.84,5,51,.16],[11.02,2,66,.36],[11.52,-1,57,.44],
      [12.03,0,70,.81,-8],[13.266,2,51,.22],[13.513,4,60,.2],[13.74,9,77,.48],[14.284,7,62,.2],[14.53,4,69,1.06,0]]},
  {id:'roll',label:'Crosspicking',title:'Between the beats',bpm:80,tag:'String crossings',
    changes:[[0,1],[4,6,'m7'],[8,4,'add9'],[10,5,'7'],[12,1]],
    cue:()=> 'Play just the accented tune first. Keep it at the same volume as you add the quiet notes between strings.',
    turn:'Move the accent from the top string to the bass for a pass. Let the tune stay audible.',
    line:[[0,7,81,.41],[.51,-5,45,.35],[1,0,54,.34],[1.53,4,72,.61],[2.51,-5,47,.32],[3,0,54,.32],[3.52,2,66,.36],
      [4,4,79,.78],[5,-8,44,.33],[5.5,-1,51,.37],[6,7,77,.42],[6.53,0,47,.3],[7,4,57,.34],[7.5,9,80,.44],
      [8,12,82,.9],[9,-7,43,.37],[9.5,5,59,.34],[10,11,76,.83],[11,2,48,.36],[11.54,5,55,.34],
      [12,4,75,.7],[13,-5,42,.37],[13.52,0,53,.38],[14,7,72,1.26,4]]},
  {id:'space',label:'Singer’s fills',title:'After the last word',bpm:76,tag:'Time & space',
    changes:[[0,4,'6'],[4,1,'/3'],[8,5,'7'],[12,1,'add9']],
    cue:key=>'Rest for two beats. Let the pickup sit a hair late, then arrive squarely on '+homeNote(key,3)+' as the bass changes.',
    turn:'Imagine the singer came back a beat early. Cut each fill short and still land on the third.',
    line:[[2.08,0,54,.33],[2.58,5,62,.38],[3.07,9,78,.64],[3.78,7,51,.2],
      [4,4,73,1.28,-5],[6.55,2,56,.37],[7.07,7,75,.65],[7.8,9,52,.19],
      [8,5,72,1.22,-1],[10.56,11,57,.4],[11.06,9,65,.39],[11.54,5,54,.34],
      [12.02,4,76,.84,0],[13.55,2,54,.38],[14.02,-5,47,.36],[14.54,0,63,.97]]},
  {id:'thirds',label:'Double stops',title:'Turning together',bpm:74,tag:'Thirds & sixths',
    changes:[[0,1],[4,4],[8,6,'m7'],[10,5,'7'],[12,1,'6']],
    cue:()=> 'Play each pair as one attack. Lighten both fingertips before shifting, then land together without squeezing.',
    turn:'Play the lower line alone. When the top comes back, keep that lower line just as connected.',
    line:[[.5,4,61,.38,0],[1.02,7,76,.87,4],[2.51,9,66,.37,5],[3.03,11,73,.78,7],
      [4.02,12,83,1.17,9],[5.54,7,57,.35],[6.03,5,66,.78,-3],[7.51,4,53,.4],
      [8.02,7,75,.88,-1],[9.05,4,62,.39],[9.55,0,54,.36],[10,5,71,.85,-3],[11.05,2,62,.42],[11.53,-1,48,.34],
      [12.02,0,71,1.32,-8],[13.53,2,54,.34],[14,4,67,1.41,-5]]}
];

// Frets and durations come from the supplied A study. For E♭–F♯ move
// the whole figure across one string so it stays clear of the body joint.
function homeSixths(key) {
  const shift=(key-9+18)%12-6, across=shift < -2 ? 1 : 0;
  const notes=[];
  homePack.forEach((cells,bar)=>{
    const adapted=bar===2?[[0,4,3,2],[2,4,5,4],...cells.slice(1)]:cells;
    for(const [pos,s,f,len] of adapted) {
      const start=4*bar+pos/4, string=5-s+across;
      const pitch=homeStrings[5-s]+f+shift;
      const inner=adapted.some(([t,u])=>t===pos&&u>s);
      const hammer=bar===0&&pos===7||bar===2&&pos===2;
      const slide=bar===3&&pos===8;
      const finger=bar===2&&pos<=2?(s===5?3+across:pos===2?4-across:1):null;
      const v=inner?52:hammer?61:slide?75:pos===0?79:len>3?74:pos===14?55:63;
      notes.push({start,pitch,string,fret:pitch-homeStrings[string],hold:len/4*(len<3?.91:.96),
        v,hand:inner||bar===2&&pos===2?1:0,mark:hammer?'h':slide?'/':'',finger});
    }
  });
  return notes.sort((a,b)=>a.start-b.start||b.pitch-a.pitch);
}
function homeArpeggio(key) {
  const root=(key+8)%12; // low E through E♭
  const shape=[[5,root],[4,root-1],[4,root+2],[3,root+2],[2,root+1],[1,root],[0,root]];
  if(!root)shape[1]=[5,4];
  return [...shape,...shape.slice().reverse()].map(([string,fret],i)=>{
    const start=(i>=7?4:0)+(i%7)*.5;
    return {start,string,fret,pitch:homeStrings[string]+fret,hold:i%7===6?.87:.43,
      v:[61,54,58,68,64,69,81,75,62,59,64,53,49,58][i],hand:0};
  });
}
function passingShift(key){
  // The peak is F5 in G. Move the arrangement down in higher keys to keep
  // the top of the phrase within an acoustic guitar's practical range.
  return (key-7+21)%12-9;
}
function homeLine(lesson,key) {
  if(lesson.id==='sixths')return homeSixths(key);
  if(lesson.id==='arc')return homeArpeggio(key);
  const shift=lesson.line?55+(key-7+17)%12-5:passingShift(key);
  const line=lesson.line||porchRight;
  const shapes=positions(line.map(([t,p,v,h,q])=>[t,t+h,p+shift,0,q==null?null:q+shift]),0,!!lesson.line);
  return shapes.flatMap(({pitch,string,fret,pair},i)=>{
    const [start,,v,hold]=line[i];
    const out=[{pitch,string,fret,start,v,hold,hand:0}];
    if(pair)out.push({...pair,start,v:Math.round(v*.71),hold:hold*.94,hand:1});
    return out;
  });
}

// Separate piano parts in G. Each answers a different rhythm. Keep the bass
// still under quick crossings, and let it walk during the singer's rests.
const homeLeft={
  sixths:[[0,43,49,1.78],[.57,50,36,.78],[.604,59,39,.77],[2.51,47,41,1.22],[3.04,55,33,.67],
    [4.009,40,50,1.68],[4.56,47,39,1.21],[5.02,55,34,.76],[6.03,43,42,1.27],[7.49,47,34,.36],
    [8,48,51,2.04],[8.56,55,38,1.17],[9.015,52,34,.73],[10.03,43,41,1.37],[11.04,52,33,.66],
    [12.015,38,49,1.72],[12.53,54,39,1.06],[12.56,60,33,1.12],[14,43,53,1.76],[14.57,50,38,1.02],[15.04,59,34,.61]],
  rise:[[.02,43,51,1.76],[1.54,50,37,1.1],[2.03,59,34,.62],[3.5,47,38,.41],
    [4.014,48,48,2.08],[5.01,55,39,1.55],[5.057,59,34,1.47],[7.018,52,40,.82],
    [8,45,50,1.62],[8.51,52,39,1.04],[8.55,60,34,.98],[10,38,50,1.74],[10.508,54,38,1.05],[10.54,60,32,1.01],
    [12,43,51,2.3],[12.523,47,36,1.33],[13,52,34,.73],[14.55,47,36,1.01]],
  lift:[[0,43,50,1.52],[1.04,50,37,.68],[2.03,47,44,1.37],[3.03,55,32,.56],
    [4.01,40,51,1.55],[4.575,55,37,.96],[6,48,48,1.57],[6.51,57,36,.75],
    [8,47,49,1.61],[8.528,50,39,1.01],[8.557,55,35,.88],[10.01,38,53,1.55],[11.02,60,37,.69],
    [12.014,43,49,1.81],[12.56,50,41,1.23],[13.032,52,33,.58],[14.51,43,43,1.15]],
  roll:[[0,43,46,2.4],[1.04,47,34,1.35],[3.035,50,33,.7],[4,40,48,2.26],[6.05,47,36,1.4],
    [8.02,48,46,1.68],[8.58,52,32,1.16],[10,38,47,1.75],[10.54,54,37,1.1],
    [12,43,49,2.26],[13.558,47,32,.81],[14.028,50,37,1.59]],
  space:[[0,48,48,1.7],[.51,55,43,1.26],[.547,64,37,1.18],[1.49,57,41,.38],[2,43,42,1.26],
    [4,47,48,1.92],[4.55,55,38,1.19],[5.543,50,42,.38],[6.04,43,45,1.52],
    [8,38,50,1.9],[8.57,50,37,1.27],[9.556,57,42,.38],[10.02,48,46,1.53],
    [12,43,49,2.07],[12.53,50,36,1.03],[13.531,47,37,.39],[14.54,43,41,1.06]],
  thirds:[[.006,43,47,1.77],[1.55,50,39,.81],[2.03,47,35,1.37],[3.54,50,33,.38],
    [4,48,47,1.97],[4.53,55,37,1.27],[5.02,59,34,.83],[6.535,43,36,.92],
    [8.01,40,48,1.68],[8.553,55,36,.91],[10.012,38,47,1.58],[10.554,54,33,.95],
    [12,43,47,2.64],[12.518,50,38,1.1],[13.53,52,37,.71],[14.52,43,42,1.16]]
};
function homeBed(lesson,key) {
  if(lesson.id==='arc'){
    const low=28+(key+8)%12;
    return [0,2,4,6].map(start=>({start,pitch:low+(start%4?7:0),v:start%4?33:42,hold:1.53,hand:2}));
  }
  const passing=lesson.id==='passing';
  const shift=passing?passingShift(key):(key-7+17)%12-5;
  return (passing?porchBass:homeLeft[lesson.id]).map(([start,p,v,hold])=>({
    start,pitch:p+shift,v,hold,hand:2
  }));
}

// A second reference voice for hearing the legato on the fretted string.
// The chord bed stays on the same piano in both Listen and Trade.
async function renderHome(spec,voice){
  if(voice==='piano'||spec.strokes.every(n=>n.hand===2))return renderPiano(spec,1);
  const bed=await renderPiano(spec,1,true);
  const last=[];
  const notes=spec.strokes.filter(n=>n.hand!==2).map((n,i)=>{
    const string=5-n.string;
    const part={at:n.start,string,midi:n.pitch,length:n.hold,bar:0,pos:i,handGain:(n.v/80)**1.2,
      handOffset:n.hand?0:.005,bend:0};
    const prev=last[string];
    if(prev){
      prev.nextOnString=part.at;
      if(n.mark){
        part.legato=n.mark==='h'?'hammer':'slide';
        prev[part.legato]=true;
        prev.length=part.at-prev.at;
        prev.target=part.midi-prev.midi;
      }
    }
    last[string]=part;
    return part;
  });
  const lead=await guitar.render(notes,bed.length,0,1,voice);
  const end=Math.min(bed.length,Math.round(Math.max(...notes.map(n=>n.at+n.length))*bed.sampleRate));
  let peak=0;
  for(let side=0;side<2;side++){
    const y=bed.getChannelData(side);
    for(let i=0;i<end;i++){
      y[i]+=.78*lead[side][i]*Math.min(1,i/100,(end-1-i)/1300);
      peak=Math.max(peak,Math.abs(y[i]));
    }
  }
  if(peak>.89)for(let side=0;side<2;side++){
    const y=bed.getChannelData(side);
    for(let i=0;i<end;i++)y[i]*=.89/peak;
  }
  return bed;
}

// One local practice state. A clean report belongs to a study, key and
// bar. A successful fragment never advances the tempo of the whole line.
const woodRoom=(()=>{
  let saved={};
  try{saved=JSON.parse(localStorage.getItem('practice-studio.solo.room.v1'))||{}}catch{}
  let lesson=homeLessons.find(l=>l.id===saved.id)||homeLessons[0];
  let key=homeKeys[saved.key]?saved.key:9;
  let bar=null, mode='listen', hide=false, playing=false, run=0, frame, lessonNotes, bpm;
  let voice=saved.voice==='picked'?'picked':'piano';
  const log=saved.log||{};
  const slot=()=>[lesson.id,key,bar??'all'].join('.');
  const readTempo=()=>log[slot()]?.bpm||log[[lesson.id,key,'all'].join('.')]?.bpm||lesson.bpm;
  const count=()=>lesson.id==='arc'?2:4;
  const pickup=()=>lesson.id==='passing'?1:0;
  const startOf=i=>i*4+pickup();
  const beats=()=>4*count();
  const persist=()=>{try{localStorage.setItem('practice-studio.solo.room.v1',JSON.stringify({log,id:lesson.id,key,voice}))}catch{}};
  const note=(d,a=0)=>homeNote(key,d,a);
  function updateTempo(n) {
    bpm=Math.max(36,Math.min(140,n));
    log[slot()]={...log[slot()],bpm};
    persist();
    T('#wood-tempo').value=bpm;
    T('#wood-bpm').textContent=bpm;
  }
  function spell([,d,s='',a=0]){
    return note(d,a)+(s.startsWith('/')?'/'+note(+s[1]):s);
  }
  function nashville([,d,s='',a=0]){
    const label=s.startsWith('m')&&!s.startsWith('maj')?'−'+s.slice(1):s;
    return (a?'♯':'')+d+(label.startsWith('/')?label:label.replace(/[0-9]/g,v=>'⁰¹²³⁴⁵⁶⁷⁸⁹'[+v]));
  }
  function localBeat(t) {
    if(bar===null)return t;
    // The one-beat pickup belongs at the end of the isolated fourth bar.
    // The small margin admits piano bass anticipations just before a beat.
    const dt=t-startOf(bar);
    return dt<-.04?dt+beats():Math.max(0,dt);
  }
  function phrase() {
    const len=bar===null?beats():4, sec=60/bpm;
    const strokes=[];
    const push=(n,offset)=>{
      const t=localBeat(n.start);
      if(t>=len||(bar!==null&&n.hand===2&&t>=len-.04))return;
      const roll=n.hand===1&&lesson.id==='passing'?.012:0;
      strokes.push({...n,start:Math.max(0,t*sec-roll)+offset*sec,hold:n.hold*sec});
    };
    if(mode!=='backing')for(const n of lessonNotes)push(n,0);
    for(const n of homeBed(lesson,key)){
      push(n,0);
      if(mode==='trade')push(n,len);
    }
    strokes.sort((a,b)=>a.start-b.start);
    // Preserve the exact sub-frame arithmetic of the original performance.
    if(lesson.id==='passing'&&bar===null&&voice==='piano'){
      const master=keyStrokes(createStudies({...porchBrief(),bpm})[0].cut.score);
      const part=master.filter(n=>mode!=='backing'||n.hand===2);
      if(mode==='trade')for(const n of master)if(n.hand===2)part.push({...n,start:n.start+len*sec});
      for(const n of part)n.pitch+=passingShift(key);
      return {strokes:part,duration:len*sec*(mode==='trade'?2:1),porch:true};
    }
    return {strokes,duration:len*sec*(mode==='trade'?2:1),porch:true};
  }
  function tabNodes() {
    const marks=[...document.querySelectorAll('.wood-hit')];
    return {marks,host:T('.wood-paper'),bars:[...document.querySelectorAll('.wood-bar')],current:-1,answer:false};
  }
  function revealBar(i) {
    const node=frame?.bars[i];
    if(!node)return;
    const host=frame.host, margin=host.firstElementChild.offsetWidth;
    const pos=node.offsetLeft-host.scrollLeft;
    if(pos<margin-2||pos+node.offsetWidth>host.clientWidth+2)host.scrollLeft=node.offsetLeft-margin;
  }
  function clock(t=-1) {
    if(!frame)return;
    const {marks,host,bars}=frame;
    const answer=t>=1||mode==='backing'&&t>=0;
    const beat=t<0?-1:((t%1)*(bar===null?beats():4)+(bar===null?0:startOf(bar)))%beats();
    const i=t<0?-1:Math.floor((beat-pickup())/4);
    const masked=hide||answer&&mode==='trade';
    host.classList.toggle('wood-covered',masked);
    if(frame.answer!==answer){
      frame.answer=answer;
      T('#wood-status').textContent=answer?'Your turn':playing&&mode==='trade'?'Listen':'';
    }
    if(i!==frame.current){
      frame.current=i;
      bars.forEach((el,j)=>el.classList.toggle('in-time',i===j));
      if(i>=0)revealBar(i);else if(t>=0)host.scrollLeft=0;
    }
    for(const el of marks) {
      const active=!answer&&beat>=+el.dataset.t&&beat<+el.dataset.end;
      if(active!==el.classList.contains('live')){
        el.classList.toggle('live',active);
        if(active&&host.scrollWidth>host.clientWidth){
          const hit=el.getBoundingClientRect(),area=host.getBoundingClientRect();
          if(hit.right>area.right-6||hit.left<area.left+host.firstElementChild.offsetWidth)
            host.scrollLeft+=hit.left-area.left-host.clientWidth*.32;
        }
      }
    }
  }
  function tick(){
    if(playing&&_())clock(Math.min(.999999,ne())*(mode==='trade'?2:1));
  }
  function playState(value){
    playing=value;
    const b=T('#wood-play');
    b.innerHTML=(value?ft.stop:ft.play)+(value?'Stop':'Play');
    b.setAttribute('aria-pressed',value);
    T('#wood-status').textContent=value&&mode==='trade'?'Listen':'';
  }
  async function play(){
    const ticket=++run;
    playState(true);
    try{
      await vt();
      if(ticket!==run||H!=='home')return;
      const audio=await renderHome(phrase(),voice);
      if(ticket!==run||H!=='home')return;
      Et(audio,{loop:true});
      frame.answer=false;
      clock(0);
    }catch(err){
      if(ticket!==run||H!=='home')return;
      stop();
      console.error(err);
      G('Playback failed. Check that this browser supports the embedded samples.');
    }
  }
  function stop(){
    run++;ut();playState(false);clock();
  }
  function jump(i) {
    bar=i===bar?null:i;
    for(const b of document.querySelectorAll('[data-i].wood-bar,[data-i].wood-quick'))b.setAttribute('aria-pressed',+b.dataset.i===bar);
    T('#wood-all').setAttribute('aria-pressed',bar===null);
    updateTempo(readTempo());
    guidance();
    if(bar!==null)revealBar(bar);else frame.host.scrollLeft=0;
    if(playing)play();
  }
  function cue(){
    if(lesson.id==='arc'&&bar!==null)return bar?'Start high. Follow each string down with a relaxed picking hand.':'Release the first note as the next one sounds. Keep the high root warm.';
    if(lesson.id==='sixths'){
      const other=['Keep your hand still for the first hammer. Use the fingertip so the next high note speaks.',
        'Pinch the outer strings together. Keep the middle string quiet as the shapes move down.',null,
        'Slide both notes together into the tonic. Release the pressure before the last pair.'];
      if(other[bar])return other[bar];
    }
    return lesson.cue(key);
  }
  function guidance(){
    T('#wood-tip').textContent=cue();
    const record=log[slot()]||{};
    const next=T('#wood-task'),detail=T('#wood-detail');
    const clean=record.clean;
    if(clean&&Date.now()>=clean+86400000){
      next.textContent='From memory';detail.textContent='Try the changes alone. Can you still hear your first note before you play?';
    }else if(clean){
      next.textContent='Make it yours';detail.textContent=lesson.turn;
    }else if(record.again){
      next.textContent='Slow pass';detail.textContent='Play the awkward change twice with a loose hand, then bring back the whole phrase.';
    }else{
      next.textContent='Try it';detail.textContent=lesson.id==='sixths'&&bar===null?'Tap bar 3 to loop the hammer. Trade a pass with the piano, then put it back in context.':lesson.turn;
    }
    const status=Object.entries(log).filter(([id,r])=>r.clean&&id.endsWith('.all')&&Date.now()>=r.clean+86400000)
      .sort((a,b)=>a[1].clean-b[1].clean).find(([id])=>id!==slot());
    const recall=T('#wood-recall');
    recall.hidden=!status;
    if(status){
      const [id,k]=status[0].split('.');
      const pick=homeLessons.find(l=>l.id===id);
      recall.textContent='Revisit '+pick.label+' in '+homeNote(+k,1)+' →';
      recall.onclick=()=>{key=+k;select(pick)};
    }
  }
  function report(clean){
    const now=Date.now();
    log[slot()]={...log[slot()],clean:clean?now:0,again:clean?0:now};
    updateTempo(bpm+(clean?3:-6));
    guidance();
    if(playing)play();
  }
  function drawTab(){
    const labels=['e','B','G','D','A','E'].map((l,i)=>'<b style="--s:'+i+'">'+l+'</b>').join('');
    // Time is proportional across beats. The dense pickup and the sixteenth
    // turns get extra room within the bar for two-digit frets.
    const segment=(i,from,until)=>{
      const notes=lessonNotes.filter(n=>n.start>=from&&n.start<until);
      const grid=[...new Set([from,...notes.map(n=>n.start),until])];
      const widths=grid.slice(1).map((p,j)=>{
        if(p===until)return 22;
        if(notes.some(n=>n.start===p&&n.mark))return 44;
        return notes.some(n=>(n.start===p||n.start===grid[j])&&n.fret>=10)?34:24;
      });
      const min=20+widths.reduce((a,b)=>a+b,0);
      const position=t=>{
        const offset=20+widths.slice(0,grid.indexOf(t)).reduce((a,b)=>a+b,0);
        return 'calc('+offset+'px + (100% - '+min+'px) * '+(t-from)/(until-from)+')';
      };
      const hits=notes.map(n=>{
        const press=n.finger?' title="Fretting finger '+n.finger+'"':'';
        const detail=n.mark?'<small>'+n.mark+'</small>':'';
        const accent=lesson.id==='roll'&&n.v>=66?'<i>›</i>':'';
        return `<b class="wood-hit" data-t="${n.start}" data-end="${n.start+n.hold}" style="--s:${n.string};left:${position(n.start)}"${press}>${accent}${detail}${n.fret}</b>`;
      }).join('');
      const chords=lesson.changes.filter(c=>c[0]>=from&&c[0]<until).map(c=>{
        const near=grid.find(x=>Math.abs(x-c[0])<.1);
        const left=near==null?(c[0]-from)/(until-from)*100+'%':'calc('+position(near)+' - 18px)';
        return `<span class="wood-chord" style="left:${left}">${spell(c)}<small>${nashville(c)}</small></span>`;
      }).join('');
      const width=Math.max(i<0?146:215,min);
      const inside=`<span class="wood-head">${chords}${i<0?'':`<small class="bar-no">${i+1}</small>`}</span><span class="wood-staff">${hits}</span>`;
      if(i<0)return `<div class="wood-pickup" style="min-width:${width}px">${inside}</div>`;
      return `<button class="wood-bar" aria-label="Loop bar ${i+1}" data-i="${i}" aria-pressed="${bar===i}" style="min-width:${width}px">${inside}</button>`;
    };
    const initial=pickup()?segment(-1,0,1):'';
    const bars=Array.from({length:count()},(_,i)=>segment(i,startOf(i),Math.min(startOf(i+1),beats()))).join('');
    return `<div class="wood-paper" aria-label="Guitar tab"><div class="wood-labels"><span class="wood-head"></span><span class="wood-staff">${labels}</span></div>${initial}${bars}</div>`;
  }
  function tune(){
    const ruler=T('#wood-roller'),track=ruler.firstElementChild;
    let x,dx=0,target;
    const width=()=>track.children[6].getBoundingClientRect().width;
    function shift(n){
      if(!n)return;
      key=(key+n+120)%12;
      redraw();
    }
    ruler.onpointerdown=e=>{
      if(!e.isPrimary||e.button!==0)return;
      x=e.clientX;dx=0;target=e.target.closest('[data-step]');
      ruler.setPointerCapture(e.pointerId);
    };
    ruler.onpointermove=e=>{
      if(x==null||!ruler.hasPointerCapture(e.pointerId))return;
      dx=Math.max(-5*width(),Math.min(5*width(),e.clientX-x));
      track.style.translate=dx+'px 0';
      const step=-Math.round(dx/width());
      for(const b of track.children)b.classList.toggle('nearest',+b.dataset.step===step);
    };
    ruler.onpointerup=e=>{
      if(x==null)return;
      const step=Math.abs(dx)<6&&target?+target.dataset.step:-Math.round(dx/width());
      x=null;track.style.translate='';
      shift(step);
    };
    ruler.onpointercancel=()=>{x=null;track.style.translate='';
      for(const b of track.children)b.classList.toggle('nearest',+b.dataset.step===0)};
    ruler.onkeydown=e=>{
      if(!['ArrowLeft','ArrowRight','ArrowUp','ArrowDown'].includes(e.key))return;
      e.preventDefault();e.stopPropagation();shift(['ArrowUp','ArrowRight'].includes(e.key)?1:-1);
      T('#wood-roller').focus({preventScroll:true});
    };
  }
  function select(next){
    lesson=next;bar=null;redraw();
    const active=T('[data-study][aria-pressed=true]');
    const strip=active.parentElement;
    if(active.offsetLeft+active.offsetWidth>strip.clientWidth+strip.scrollLeft||active.offsetLeft<strip.scrollLeft)
      strip.scrollLeft=active.offsetLeft-20;
  }
  function move(step){
    select(homeLessons[(homeLessons.indexOf(lesson)+step+homeLessons.length)%homeLessons.length]);
  }
  function refreshPicks(){
    if(!T('#wood-suggest'))return;
    const id='home:'+lesson.id;
    for(const b of document.querySelectorAll('[data-wood-vote]')){
      b.setAttribute('aria-pressed',studioRatings.state(id)===b.dataset.woodVote);
      b.onclick=()=>studioRatings.vote(id,studioRatings.state(id)===b.dataset.woodVote?'clear':b.dataset.woodVote,{voice});
    }
    const suggestion=studioRatings.next(lesson),button=T('#wood-suggest');
    button.hidden=!suggestion||!studioRatings.hasRatings();
    if(suggestion){
      button.textContent='Try next · '+suggestion.label+' →';
      button.onclick=()=>select(suggestion);
    }
  }
  function redraw(){
    lessonNotes=homeLine(lesson,key);
    bpm=readTempo();persist();
    const rail=Array.from({length:13},(_,i)=>`<span data-step="${i-6}" class="${i===6?'nearest':''}">${homeNote((key+i+6)%12,1)}</span>`).join('');
    const tabs=homeLessons.map(l=>`<button data-study="${l.id}" aria-pressed="${lesson===l}">${l.label}</button>`).join('');
    const modes=[['listen','Listen'],['trade','Trade'],['backing','Backing']].map(([m,l])=>
      `<button data-playmode="${m}" aria-pressed="${mode===m}">${l}</button>`).join('');
    const prev=T('.wood-studies')?.scrollLeft||0;
    const icon=`<svg aria-hidden="true" viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`;
    T('.woodshed').innerHTML=`
      <div class="wood-shelf"><div class="wood-studies" role="group" aria-label="Choose a study">${tabs}</div>
      <button id="wood-prev" aria-label="Previous study">${icon}</button><button id="wood-next" aria-label="Next study">${icon}</button></div>
      <div class="wood-intro"><div><div class="eyebrow"><i></i> ${lesson.tag} <span>/</span> ${count()} bars
      <select aria-label="Lead instrument" id="wood-voice"><option value="piano">Piano</option><option value="picked">Guitar</option></select></div>
      <h1>${lesson.title}</h1><p id="wood-tip"></p></div>
      <div class="wood-key"><label id="wood-label">Home key <b>${note(1)} major</b></label>
      <div id="wood-roller" role="slider" tabindex="0" aria-labelledby="wood-label" aria-valuemin="0" aria-valuemax="11" aria-valuenow="${key}" aria-valuetext="${note(1)} major"><div aria-hidden="true">${rail}</div></div></div></div>
      <div class="wood-score">
      <div class="wood-top"><strong>Guitar tab</strong><span>${lesson.id==='sixths'?'h &nbsp; Hammer-on &nbsp; / &nbsp; Slide':lesson.id==='roll'?'› &nbsp; Accent':'Standard tuning'}</span>
      <button id="wood-all" aria-pressed="${bar===null}">All<span> bars</span></button>
      ${Array.from({length:count()},(_,i)=>`<button class="wood-quick" data-i="${i}" aria-label="Isolate bar ${i+1}" aria-pressed="${bar===i}">${i+1}</button>`).join('')}
      <button id="wood-hide" aria-pressed="${hide}">${hide?'Show':'Hide'} tab</button></div>
      ${drawTab()}
      <div class="wood-transport"><button id="wood-play"></button>
      <div class="wood-modes" role="group" aria-label="Play with the piano">${modes}</div>
      <span id="wood-status" role="status"></span>
      <div class="wood-speed"><button aria-label="Slower" id="wood-less">−</button>
      <input id="wood-tempo" type="range" aria-label="Tempo" min="36" max="140" value="${bpm}">
      <button aria-label="Faster" id="wood-more">+</button><label for="wood-tempo"><b id="wood-bpm">${bpm}</b> BPM</label></div></div></div>
      <div class="wood-work"><div><b id="wood-task"></b><p id="wood-detail"></p></div>
      <div class="wood-judge"><button id="wood-again">Again <span>−6</span></button><button id="wood-clean">Clean <span>+3</span></button></div></div>
      <div class="wood-picks"><div role="group" aria-label="Rate this study">
        <button data-wood-vote="pass">Pass</button><button data-wood-vote="like">Keep</button>
        <button data-wood-vote="favourite" aria-label="Favorite this study">★</button></div>
        <button id="wood-suggest" hidden></button>${studioRatings.button()}</div>
      <button id="wood-recall" hidden></button>`;
    refreshPicks();
    T('.wood-studies').scrollLeft=prev;
    frame=tabNodes();
    for(const el of document.querySelectorAll('[data-study]'))el.onclick=()=>select(homeLessons.find(l=>l.id===el.dataset.study));
    for(const el of document.querySelectorAll('.wood-bar,.wood-quick'))el.onclick=()=>jump(+el.dataset.i);
    for(const el of document.querySelectorAll('[data-playmode]'))el.onclick=()=>{
      mode=el.dataset.playmode;
      for(const b of el.parentElement.children)b.setAttribute('aria-pressed',b===el);
      if(playing)play();
    };
    T('#wood-prev').onclick=()=>move(-1);T('#wood-next').onclick=()=>move(1);
    T('#wood-all').onclick=()=>jump(null);
    T('#wood-play').onclick=()=>playing?stop():play();
    T('#wood-voice').value=voice;
    T('#wood-voice').onchange=e=>{voice=e.target.value;persist();if(playing)play()};
    T('#wood-tempo').oninput=e=>updateTempo(+e.target.value);
    T('#wood-tempo').onchange=()=>{if(playing)play()};
    T('#wood-less').onclick=()=>{updateTempo(bpm-1);if(playing)play()};
    T('#wood-more').onclick=()=>{updateTempo(bpm+1);if(playing)play()};
    T('#wood-hide').onclick=e=>{
      hide=!hide;
      e.target.setAttribute('aria-pressed',hide);
      e.target.textContent=hide?'Show tab':'Hide tab';
      if(playing)tick();else clock();
    };
    T('#wood-again').onclick=()=>report(false);
    T('#wood-clean').onclick=()=>report(true);
    guidance();tune();playState(playing);clock();
    if(bar!==null)revealBar(bar);
    if(playing)play();
  }
  function enter(){
    Ot();le();H='home';playing=false;run++;
    mt.innerHTML='<div class="page wood-page">'+studioNav()+'<main class="woodshed"></main></div>';
    select(lesson);
  }
  function keypress(e){
    return {' ':()=>T('#wood-play').click(),ArrowLeft:()=>move(-1),ArrowRight:()=>move(1),
      ArrowDown:()=>T('#wood-less').click(),ArrowUp:()=>T('#wood-more').click(),t:()=>T('#wood-hide').click()}[e];
  }
  return {enter,tick,keypress,phrase,refreshPicks};
})();

// Shared by the browser, file importer and Worker. Only musical descriptors
// from built-in studies are portable. Never serialize arbitrary app state.
function studioVoteOK(r, now=Date.now()){
  if(!r || typeof r!=='object'||Array.isArray(r)||
    Object.keys(r).some(k=>!['id','time','vote','traits','sound','style','voice'].includes(k)))return false;
  if(typeof r.id!=='string'||r.id.length>220||!['pass','like','favourite','later','clear'].includes(r.vote)
    ||!Number.isSafeInteger(r.time)||r.time<1||r.time>now+300000)return false;
  if(r.voice!==undefined&&!['piano','picked','Round','Balanced','Crisp','Electric','Piano','Fiddle'].includes(r.voice))return false;
  if(/^home:(sixths|passing|arc|rise|lift|roll|space|thirds)$/.test(r.id))
    return !('traits' in r||'sound' in r||'style' in r);
  if(/^line-[a-z0-9]{1,8}$/.test(r.id)){
    return !('traits' in r) && (r.style===undefined||['run','roll','lilt','answer','porch','returning','bowStudy','custom'].includes(r.style))
      && (r.sound===undefined||Array.isArray(r.sound)&&r.sound.length===6&&r.sound.every(x=>Number.isFinite(x)&&Math.abs(x)<=1));
  }
  return /^ex:[a-zA-Z0-9._-]+$/.test(r.id)&&!('sound' in r||'style' in r||'voice' in r)&&
    Array.isArray(r.traits)&&r.traits.length<=24&&r.traits.every(x=>typeof x==='string'&&
    /^(any|video|major|minor|spacious|busy|bends|double-stops|high|low|classic|slow|steady|(style|length|voice|skill):[a-zA-Z0-9_-]{1,48})$/.test(x));
}

// Same UI on three builds. Only the signed-in Site has a server, and it
// accepts small, explicit rating records on its own origin.
const studioRatings=(()=>{
  const hosted=document.documentElement.hasAttribute('data-sync');
  const prefix='practice-studio.solo.ratings.v1.';
  const rows=new Map(), pending=new Set();
  const homeTags={
    sixths:['double-stops','skill:sixths','skill:slides','skill:hammer-ons'],
    passing:['skill:melody','spacious','skill:chord-tones'],
    arc:['skill:arpeggios','steady','skill:chord-tones'],
    rise:['skill:arpeggios','skill:melody','skill:leaps'],
    lift:['skill:leaps','busy','skill:rhythm'],
    roll:['skill:arpeggios','skill:rhythm','busy'],
    space:['spacious','skill:melody','skill:space'],
    thirds:['double-stops','skill:thirds','skill:sixths','skill:chord-tones']
  };
  const styles={run:['busy','skill:leaps'],roll:['skill:arpeggios','skill:rhythm'],lilt:['skill:melody','spacious'],answer:['skill:space','spacious']};
  const tags=r=>r.traits||homeTags[r.id.slice(5)]||styles[r.style]||
    ({porch:homeTags.passing,bowStudy:homeTags.lift,returning:['bends','skill:melody']}[r.style])||[];
  const weight=r=>({like:1,pass:-.9,favourite:2.5}[r.vote]||0);
  const active=()=>[...rows.values()].filter(r=>weight(r)).sort((a,b)=>a.time-b.time||a.id.localeCompare(b.id));
  function taste(){
    let model={...v.taste};
    for(const r of active()){
      const keys=tags(r);
      for(let i=0;i<(r.vote==='favourite'?2:1);i++)model=Oo(model,keys,r.vote!=='pass');
    }
    return model;
  }
  function similarity(left,right){
    return left.filter(x=>right.includes(x)).length/Math.sqrt(left.length*right.length||1);
  }
  function affinity(keys){
    let score=0,total=0;
    for(const r of active()){
      score+=similarity(keys,tags(r))*weight(r);
      total+=Math.abs(weight(r));
    }
    return score/Math.max(1,total);
  }
  function next(lesson){
    const options=homeLessons.filter(l=>l!==lesson&&rows.get('home:'+l.id)?.vote!=='pass');
    const fresh=options.filter(l=>!['like','favourite'].includes(rows.get('home:'+l.id)?.vote));
    const ranked=(fresh.length?fresh:options).map(l=>({l,score:affinity(homeTags[l.id])+
      (rows.get('home:'+l.id)?.vote==='favourite'?.3:0)}));
    return ranked.sort((a,b)=>b.score-a.score)[0]?.l;
  }
  function counts(){
    const list=active(),kept=list.filter(r=>weight(r)>0).length;
    return kept+' kept · '+(list.length-kept)+' passed';
  }
  function summary(){
    const positive=active().filter(r=>weight(r)>0);
    const names={'skill:arpeggios':'arpeggios','skill:rhythm':'rhythmic turns','skill:leaps':'open leaps',
      'skill:sixths':'sixths','skill:thirds':'thirds','skill:space':'space between phrases','skill:melody':'melodic lines',
      'skill:slides':'slides','skill:chord-tones':'chord tones',spacious:'spacious phrases',busy:'quick runs',
      'double-stops':'double stops','skill:hammer-ons':'hammer-ons'};
    const picks=Object.keys(names).map(k=>[k,affinity([k])]).filter(([k,x])=>x>0&&positive.some(r=>tags(r).includes(k)))
      .sort((a,b)=>b[1]-a[1]).slice(0,3).map(([k])=>names[k]);
    return picks.length?'More '+picks.join(' · '):'Keep a line to bring similar phrases forward.';
  }
  let running=false, again=false, error='', storageOK=true, ready=false;
  const status=()=>!hosted?'On this device':error||(!storageOK?'Check storage':running?'Syncing…':pending.size?'Saved here':ready?'Synced':'Connecting…');
  function render(){
    if(H==='home')woodRoom.refreshPicks();
    for(const el of document.querySelectorAll('[data-sync-state]'))el.textContent=status();
    for(const el of document.querySelectorAll('[data-sync-count]'))el.textContent=counts();
    for(const el of document.querySelectorAll('[data-sync-lean]'))el.textContent=summary();
    const list=T('#rating-list');
    if(list){
      list.replaceChildren();
      for(const r of active().reverse().slice(0,50)){
        const item=document.createElement('div'), name=document.createElement('span');
        const l=homeLessons.find(x=>r.id==='home:'+x.id);
        const phrase=heardTakes.get(r.id)?.take.title;
        const label=l?.title||phrase||r.traits?.find(t=>t.startsWith('style:'))?.slice(6).replaceAll('-',' ')||
          (r.traits?'Exercise':({answer:'Call and response',roll:'Crosspicking',lilt:'Lyrical line',run:'Run',
            porch:'Passing light',returning:'On the way back',bowStudy:'Redbud'}[r.style]||'Custom line'));
        name.textContent=label+(r.voice?' · '+({picked:'Guitar',piano:'Piano'}[r.voice]||r.voice):'');
        const verdict=document.createElement('b');
        verdict.textContent={like:'Kept',pass:'Passed',favourite:'★ Favorite'}[r.vote];
        item.append(name,verdict);list.append(item);
      }
    }
  }
  function storeRow(r,dirty){
    rows.set(r.id,r);
    if(dirty)pending.add(r.id);else pending.delete(r.id);
    try{localStorage.setItem(prefix+r.id,JSON.stringify({r,dirty}))}catch{storageOK=false}
    if(r.id.startsWith('line-')){
      v.recordedVotes??={};
      if(r.vote==='clear')delete v.recordedVotes[r.id];
      else {
        const {id,...rest}=r;
        v.recordedVotes[id]=rest;
      }
    }
  }
  function newer(r,old){
    return !old||r.time>old.time||(r.time===old.time&&r.vote>old.vote);
  }
  function add(r){
    if(!studioVoteOK(r)||!newer(r,rows.get(r.id)))return false;
    storeRow(r,hosted);
    return true;
  }
  function vote(id,verdict,detail={}){
    const time=Math.max(Date.now(),(rows.get(id)?.time||0)+1);
    if(!add({id,vote:verdict,time,...detail}))return;
    render();
    if(hosted)refresh();
  }
  function lineProps(r){
    const props={};
    if(r?.sound)props.sound=r.sound;
    if(r?.style)props.style=r.style;
    if(r?.voice)props.voice=r.voice;
    return props;
  }
  function line(id,r){
    if(!id.startsWith('line-'))return;
    const props=lineProps(r);
    const entry=heardTakes.get(id),score=entry?.cut.score;
    if(score&&r){
      props.voice=score.tone;
      if(score.porch)props.style='porch';
      else if(score.returning)props.style='returning';
      else if(score.bowStudy)props.style='bowStudy';
      else if(entry.take.title==='Your line')props.style='custom';
    }
    vote(id,r?.vote||'clear',props);
  }
  function exercise(e,verdict){
    vote('ex:'+e.id,verdict,{traits:e.features});
  }
  async function refresh(){
    if(!hosted)return;
    if(running){again=true;return}
    running=true;error='';render();
    try{
      do{
        again=false;
        const batch=[...pending].slice(0,40).map(id=>rows.get(id));
        const options=batch.length?{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(batch)}:{};
        const res=await fetch('/api/votes',{...options,cache:'no-store',credentials:'same-origin',redirect:'error',
          signal:AbortSignal.timeout(15000)});
        if(res.status===401||res.status===403)error='Sign in again';
        if(!res.ok)throw Error();
        const data=await res.json();
        if(!Array.isArray(data.votes)||!data.votes.every(r=>studioVoteOK(r,Number.MAX_SAFE_INTEGER)))throw Error();
        let changed=false;
        for(const r of data.votes){
          const old=rows.get(r.id);
          if(newer(r,old)||pending.has(r.id)&&!newer(old,r)){
            storeRow(r,false);changed=true;
          }
        }
        if(batch.some(r=>rows.get(r.id)===r&&pending.has(r.id)))throw Error();
        if(changed){
          // Do not replace the playing card or interrupt a loop.
          I=I.slice(0,1);
          ie().catch(storageFailure);
        }
        ready=true;
      }while(again||pending.size);
    }catch{
      error||=pending.size?'Waiting to sync':'Retry sync';
    }finally{
      running=false;
      render();
    }
  }
  async function start(){
    // Each item has its own local write-ahead record so two tabs don't
    // overwrite one another's offline edits with stale full snapshots.
    try{
      for(const k of Object.keys(localStorage).filter(k=>k.startsWith(prefix))){
        const {r,dirty}=JSON.parse(localStorage.getItem(k));
        if(studioVoteOK(r,Number.MAX_SAFE_INTEGER))storeRow(r,dirty&&hosted);
      }
    }catch{storageOK=false}
    // Recover the latest known verdicts from the previous browser build.
    // The old exercise deck stored keeps and aggregate taste, not its passes.
    for(const [id,r] of Object.entries(v.recordedVotes||{})){
      if(id.startsWith('line-')&&!rows.has(id))add({id,vote:r.vote,time:r.time,...lineProps(r)});
    }
    const packs=await xe().catch(()=>[]);
    for(const l of O){
      const recipe=J.find(s=>s.id===l.songId)?.recipe;
      const pack=recipe&&packs.find(p=>p.id===recipe.pack);
      const id=pack?'ex:'+se(recipe):l.id.slice(5);
      if((!pack&&!id.startsWith('line-'))||rows.has(id))continue;
      add({id,vote:l.shelf||'like',time:l.updated||1,...(pack?{traits:Fa(recipe,pack)}:{})});
    }
    for(const video of Ht){
      const verdict=v.videos[video.id];
      if(verdict)add({id:'ex:'+video.id,vote:verdict==='kept'?'like':verdict,time:1,traits:cn(video)});
    }
    if(hosted){
      window.addEventListener('online',refresh);
      window.addEventListener('focus',refresh);
      window.addEventListener('pageshow',e=>{if(e.persisted)refresh()});
      document.addEventListener('visibilitychange',()=>{if(!document.hidden)refresh()});
      window.addEventListener('storage',e=>{
        if(!e.key?.startsWith(prefix)||!e.newValue)return;
        const {r,dirty}=JSON.parse(e.newValue);
        if(!studioVoteOK(r)||!newer(r,rows.get(r.id)))return;
        storeRow(r,dirty);render();
        if(dirty)refresh();
      });
      refresh();
    }else if(location.hash==='#transfer-choices')receiveRequest();
  }
  function bundle(){return {format:'studio-choices-1',votes:[...rows.values()]}}
  function download(){
    const url=URL.createObjectURL(new Blob([JSON.stringify(bundle())],{type:'application/json'}));
    const a=document.createElement('a');
    a.href=url;a.download='Studio choices.json';a.click();
    setTimeout(()=>URL.revokeObjectURL(url),30000);
  }
  function notice(text){
    const el=T('#sync-notice');
    if(el)el.textContent=text;else G(text);
  }
  function merge(data){
    if(data?.format!=='studio-choices-1'||!Array.isArray(data.votes)||data.votes.length>10000||
      !data.votes.every(r=>studioVoteOK(r)))return notice('Choose a Studio choices file from the old player.');
    const count=data.votes.filter(add).length;
    if(count){
      ie().catch(storageFailure);refresh();render();
      notice(count+' earlier '+(count===1?'choice added.':'choices added.'));
    }else notice(data.votes.length?'Those choices are already here.':'No earlier choices found in this browser.');
  }
  const publicPlayer='https://brenbrenbrenbren.github.io/solo-practice-studio/';
  // A user gesture in the signed-in player opens the old player as a first
  // party (Safari partitions embedded storage). Only the exact parent and
  // child may exchange votes. No choices, tokens or identity in a URL.
  let sourceWindow;
  function bringAcross(){
    sourceWindow=window.open(publicPlayer+'#transfer-choices','_blank');
    notice('If the old player stays open, save its choices and import the file here.');
  }
  if(hosted)window.addEventListener('message',e=>{
    if(!sourceWindow||e.source!==sourceWindow||e.origin!==new URL(publicPlayer).origin)return;
    if(e.data==='studio-ready')sourceWindow.postMessage('studio-request',e.origin);
    else if(e.data?.format==='studio-choices-1'){
      sourceWindow=null;merge(e.data);
    }
  });
  function receiveRequest(){
    if(location.href!==publicPlayer+'#transfer-choices')return;
    window.addEventListener('message',async e=>{
      if(!opener||e.source!==opener||e.data!=='studio-request')return;
      // Pin the private origin without advertising the owner's account
      // address in the public bundle. This is not an access credential.
      const hash=await crypto.subtle.digest('SHA-256',new TextEncoder().encode(e.origin));
      const pin=Array.from(new Uint8Array(hash),n=>n.toString(16).padStart(2,'0')).join('');
      if(pin!=='66c9aab01036366b85ca10f1e71e17476798581a078866940a277fc700f86936')return;
      e.source.postMessage(bundle(),e.origin);
      window.close();
    });
    // The readiness ping is a constant and carries no user data.
    if(opener)opener.postMessage('studio-ready','*');
    setTimeout(()=>{if(!X.open)panel()},900);
  }
  function panel(){
    X.innerHTML=`<div class="stack taste-panel rating-panel">
      <header><h2>My choices</h2><button data-act="close" aria-label="Close">×</button></header>
      <div class="rating-meta"><strong data-sync-count></strong><span data-sync-state></span></div>
      <p data-sync-lean></p>
      ${hosted?`<p class="soft">Use this private Studio with the same ChatGPT account on both devices. Votes update when you choose a line or return to the tab. Recordings, practice history and written notes stay here.</p>
      <div class="rating-actions"><button id="sync-now">Sync now</button><button id="bring-votes">Bring over old choices</button></div>
      <details><summary>Import from a file</summary><p>In the old Studio, choose On this device → Save choices. Open that file here. Newer choices win.</p>
        <input id="import-votes" type="file" accept=".json,application/json" aria-label="Import choices"></details>`:
      `<p class="soft">Choices in this player stay in this browser. To transfer them, open your private Studio and choose Bring over old choices. You can also save a file and import it there.</p>`}
      <p id="sync-notice" role="status"></p>
      <div id="rating-list"></div><button id="save-votes">Save choices</button>
      </div>`;
    T('#save-votes').onclick=download;
    if(hosted){
      T('#sync-now').onclick=refresh;
      T('#bring-votes').onclick=bringAcross;
      T('#import-votes').onchange=async e=>{
        const f=e.target.files[0];if(!f)return;
        try{if(f.size>4000000)throw Error();merge(JSON.parse(await f.text()))}
        catch{notice('Could not read this file. Choose Studio choices.json.')}
        e.target.value='';
      };
    }
    render();
    if(!X.open)X.showModal();
  }
  const button=()=>`<button class="ratings-open" data-act="choices"><span data-sync-state>${status()}</span><span aria-hidden="true"> ›</span></button>`;
  return {start,button,panel,line,exercise,vote,taste,next,counts,
    hasRatings:()=>active().length>0,
    state:id=>rows.get(id)?.vote,
    seen:id=>rows.has('ex:'+id)||v.seen.includes(id),
    exercises:()=>[...rows.keys()].filter(id=>id.startsWith('ex:')).map(id=>id.slice(3)),
    preference:style=>affinity(styles[style]||[])};
})();

(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const o of document.querySelectorAll('link[rel="modulepreload"]'))n(o);new MutationObserver(o=>{for(const r of o)if(r.type==="childList")for(const s of r.addedNodes)s.tagName==="LINK"&&s.rel==="modulepreload"&&n(s)}).observe(document,{childList:!0,subtree:!0});function a(o){const r={};return o.integrity&&(r.integrity=o.integrity),o.referrerPolicy&&(r.referrerPolicy=o.referrerPolicy),o.crossOrigin==="use-credentials"?r.credentials="include":o.crossOrigin==="anonymous"?r.credentials="omit":r.credentials="same-origin",r}function n(o){if(o.ep)return;o.ep=!0;const r=a(o);fetch(o.href,r)}})();const go=[{pack:"sliding-home",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:4}]},{pack:"guide-tones",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:4}]},{pack:"su-yaltadan",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:4}]},{pack:"aloha",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:8}]},{pack:"lindenbaum",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:3}]},{pack:"passion",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:4}]},{pack:"longa",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:4}]},{pack:"shule-aroon",voice:"electric",backing:0,from:0,parts:[{player:0,bar:0,bars:8}]}],B=4096,_e=B/4,Qe=new Float64Array(B/2),Ze=new Float64Array(B/2);for(let t=0;t<B/2;t++)Qe[t]=Math.cos(2*Math.PI*t/B),Ze[t]=Math.sin(2*Math.PI*t/B);const ga=new Uint32Array(B);for(let t=0,e=Math.log2(B);t<B;t++){let a=0;for(let n=0;n<e;n++)t&1<<n&&(a|=1<<e-1-n);ga[t]=a}const Ve=Float64Array.from({length:B},(t,e)=>.5-.5*Math.cos(2*Math.PI*e/B));function Kn(t,e){for(let a=0;a<B;a++){const n=ga[a];if(n>a){const o=t[a];t[a]=t[n],t[n]=o;const r=e[a];e[a]=e[n],e[n]=r}}for(let a=2;a<=B;a*=2){const n=a/2,o=B/a;for(let r=0;r<B;r+=a)for(let s=0,i=0;s<n;s++,i+=o){const l=r+s,c=l+n,u=t[c]*Qe[i]+e[c]*Ze[i],d=e[c]*Qe[i]-t[c]*Ze[i];t[c]=t[l]-u,e[c]=e[l]-d,t[l]+=u,e[l]+=d}}}function yo(t,e,a,n,o){const s=Math.floor((n-a)/128),i=new Float32Array(s);for(let f=0;f<s;f++){let h=0;for(let p=a+f*128+1,m=p+128;p<m&&p<t.length;p++){const y=t[p]+e[p]-t[p-1]-e[p-1];h+=y*y}i[f]=Math.sqrt(h/128)}const l=Float32Array.from(i).sort()[Math.floor(s*.98)]||0,c=o*.09/128,u=[];let d=-c;for(let f=14;f<s-4;f++){let h=0;for(let p=4;p<=14;p++)h+=i[f-p];if(h/=11,i[f]>h*1.9&&i[f]>l*.12&&i[f]>=i[f-1]&&f-d>c){let p=f;for(;p>f-8&&i[p-1]<i[p];)p--;u.push(a+p*128),d=f}}return u}function wo(t,e,a,n,o,r,s,i,l){const c=new Float64Array(B),u=new Float64Array(B),d=new Float64Array(B),f=new Float64Array(B),h=B/2+1,p=new Float64Array(h),m=new Float64Array(h),y=new Float64Array(h),S=new Float64Array(h),L=new Float64Array(h),z=new Float64Array(h),R=new Float64Array(h),P=[],E=(n-a-l)/Math.max(1,i-l),N=(D,V,bt)=>{for(let Q=0;Q<B;Q++){let k=bt+Q;k>=n&&(k=Math.max(a-B,2*n-1-k));const F=k>=0&&k<t.length;D[Q]=F?t[k]*Ve[Q]:0,V[Q]=F?e[k]*Ve[Q]:0}Kn(D,V)},b=(D,V,bt,Q)=>(D[bt]+D[Q]+V[bt]+V[Q])/2,w=(D,V,bt,Q)=>(V[bt]-V[Q]-D[bt]+D[Q])/2,$=s===0?0:160;for(let D=-2;D*_e<i+B/2;D++){const V=D*_e,bt=V<=l?V:l+(V-l)*E,Q=Math.round(a+bt)-B/2;N(c,u,Q);for(let k=0;k<h;k++){const F=(B-k)%B;p[k]=b(c,u,k,F),m[k]=w(c,u,k,F),y[k]=p[k]*p[k]+m[k]*m[k]}if(V<=l)z.fill(1),R.fill(0);else{N(d,f,Q-_e),P.length=0;for(let F=2;F<h-2;F++){const q=y[F];q>1e-12&&q>y[F-1]&&q>=y[F+1]&&q>y[F-2]&&q>=y[F+2]&&P.push(F)}P.length||P.push(1);let k=0;for(let F=0;F<P.length;F++){const q=P[F],Ft=B-q,Mt=b(d,f,q,Ft),jt=w(d,f,q,Ft);let Bt=S[q]*Mt+L[q]*jt,Rt=L[q]*Mt-S[q]*jt;const Ke=Math.hypot(Bt,Rt);Ke>1e-15?(Bt/=Ke,Rt/=Ke):(Bt=1,Rt=0);const Wn=F+1<P.length?q+P[F+1]>>1:h-1;for(let Te=k;Te<=Wn;Te++)z[Te]=Bt,R[Te]=Rt;k=Wn+1}}for(let k=0;k<h;k++){const F=z[k],q=k===0||k===B/2?0:R[k];S[k]=p[k]*F-m[k]*q,L[k]=p[k]*q+m[k]*F;const Ft=c[k],Mt=u[k];if(c[k]=Ft*F-Mt*q,u[k]=Ft*q+Mt*F,k>0&&k<B/2){const jt=B-k,Bt=c[jt],Rt=u[jt];c[jt]=Bt*F+Rt*q,u[jt]=Rt*F-Bt*q}}Kn(u,c);for(let k=0;k<B;k++){const F=V-B/2+k;if(F<-$||F>=i)continue;const q=s+F;if(q<0||q>=o.length)continue;const Ft=F<0?(F+$)/$:F>=i-160&&s+i<o.length?(i-F)/160:1,Mt=Ve[k]*Ft/(B*1.5);o[q]+=c[k]*Mt,r[q]+=u[k]*Mt}}}function vo(t,e,a,n,o,r){const s=new Float32Array(o),i=new Float32Array(o),l=(n-a)/o,c=[a,...yo(t,e,a,n,r).filter(u=>u>a+2e3&&u<n-2e3),n];for(let u=0;u+1<c.length;u++){const d=c[u],f=c[u+1],h=Math.round((d-a)/l),p=Math.round((f-a)/l)-h,m=u===0?0:Math.min(Math.round(r*.05),Math.floor(Math.min(p,f-d)/3));wo(t,e,d,f,s,i,h,p,m)}return[s,i]}function _n(t){const{channels:e,start:a,end:n,speed:o,semitones:r,sampleRate:s}=t,i=2**(r/12),l=Math.max(1,Math.round((n-a)/o));let c;if(Math.abs(o-1)<1e-6&&r===0)c=e.map(d=>d.slice(a,a+l));else{const d=Math.ceil(l*i)+4;c=vo(e[0],e[1]??e[0],a,n,d,s).slice(0,e.length).map(h=>{if(r===0)return h.slice(0,l);const p=new Float32Array(l);for(let m=0;m<l;m++){const y=m*i,S=Math.floor(y),L=y-S,z=h[S-1]??0,R=h[S]??0,P=h[S+1]??0,x=h[S+2]??0;p[m]=R+.5*L*(P-z+L*(2*z-5*R+4*P-x+L*(3*(R-P)+x-z)))}return p})}const u=Math.min(Math.round(s*.0025),l>>2);for(const d of c)for(let f=0;f<u;f++)d[f]*=f/u,d[l-1-f]*=f/u;return c}const ya=`(function(){"use strict";const T=new Float64Array(2048),U=new Float64Array(4096/2);for(let n=0;n<4096/2;n++)T[n]=Math.cos(2*Math.PI*n/4096),U[n]=Math.sin(2*Math.PI*n/4096);const E=new Uint32Array(4096);for(let n=0,c=Math.log2(4096);n<4096;n++){let o=0;for(let f=0;f<c;f++)n&1<<f&&(o|=1<<c-1-f);E[n]=o}const _=Float64Array.from({length:4096},(n,c)=>.5-.5*Math.cos(2*Math.PI*c/4096));function G(n,c){for(let o=0;o<4096;o++){const f=E[o];if(f>o){const y=n[o];n[o]=n[f],n[f]=y;const d=c[o];c[o]=c[f],c[f]=d}}for(let o=2;o<=4096;o*=2){const f=o/2,y=4096/o;for(let d=0;d<4096;d+=o)for(let w=0,a=0;w<f;w++,a+=y){const M=d+w,l=M+f,i=n[l]*T[a]+c[l]*U[a],u=c[l]*T[a]-n[l]*U[a];n[l]=n[M]-i,c[l]=c[M]-u,n[M]+=i,c[M]+=u}}}function V(n,c,o,f,y){const w=Math.floor((f-o)/128),a=new Float32Array(w);for(let e=0;e<w;e++){let h=0;for(let r=o+e*128+1,F=r+128;r<F&&r<n.length;r++){const g=n[r]+c[r]-n[r-1]-c[r-1];h+=g*g}a[e]=Math.sqrt(h/128)}const M=Float32Array.from(a).sort()[Math.floor(w*.98)]||0,l=y*.09/128,i=[];let u=-l;for(let e=14;e<w-4;e++){let h=0;for(let r=4;r<=14;r++)h+=a[e-r];if(h/=11,a[e]>h*1.9&&a[e]>M*.12&&a[e]>=a[e-1]&&e-u>l){let r=e;for(;r>e-8&&a[r-1]<a[r];)r--;i.push(o+r*128),u=e}}return i}function W(n,c,o,f,y,d,w,a,M){const l=new Float64Array(4096),i=new Float64Array(4096),u=new Float64Array(4096),e=new Float64Array(4096),h=4096/2+1,r=new Float64Array(h),F=new Float64Array(h),g=new Float64Array(h),m=new Float64Array(h),k=new Float64Array(h),I=new Float64Array(h),j=new Float64Array(h),b=[],Z=(f-o-M)/Math.max(1,a-M),J=(z,p,x)=>{for(let A=0;A<4096;A++){let t=x+A;t>=f&&(t=Math.max(o-4096,2*f-1-t));const s=t>=0&&t<n.length;z[A]=s?n[t]*_[A]:0,p[A]=s?c[t]*_[A]:0}G(z,p)},K=(z,p,x,A)=>(z[x]+z[A]+p[x]+p[A])/2,Q=(z,p,x,A)=>(p[x]-p[A]-z[x]+z[A])/2,C=w===0?0:160;for(let z=-2;z*1024<a+4096/2;z++){const p=z*1024,x=p<=M?p:M+(p-M)*Z,A=Math.round(o+x)-4096/2;J(l,i,A);for(let t=0;t<h;t++){const s=(4096-t)%4096;r[t]=K(l,i,t,s),F[t]=Q(l,i,t,s),g[t]=r[t]*r[t]+F[t]*F[t]}if(p<=M)I.fill(1),j.fill(0);else{J(u,e,A-1024),b.length=0;for(let s=2;s<h-2;s++){const N=g[s];N>1e-12&&N>g[s-1]&&N>=g[s+1]&&N>g[s-2]&&N>=g[s+2]&&b.push(s)}b.length||b.push(1);let t=0;for(let s=0;s<b.length;s++){const N=b[s],q=4096-N,P=K(u,e,N,q),H=Q(u,e,N,q);let O=m[N]*P+k[N]*H,v=k[N]*P-m[N]*H;const D=Math.hypot(O,v);D>1e-15?(O/=D,v/=D):(O=1,v=0);const S=s+1<b.length?N+b[s+1]>>1:h-1;for(let R=t;R<=S;R++)I[R]=O,j[R]=v;t=S+1}}for(let t=0;t<h;t++){const s=I[t],N=t===0||t===4096/2?0:j[t];m[t]=r[t]*s-F[t]*N,k[t]=r[t]*N+F[t]*s;const q=l[t],P=i[t];if(l[t]=q*s-P*N,i[t]=q*N+P*s,t>0&&t<4096/2){const H=4096-t,O=l[H],v=i[H];l[H]=O*s+v*N,i[H]=v*s-O*N}}G(i,l);for(let t=0;t<4096;t++){const s=p-2048+t;if(s<-C||s>=a)continue;const N=w+s;if(N<0||N>=y.length)continue;const q=s<0?(s+C)/C:s>=a-160&&w+a<y.length?(a-s)/160:1,P=_[t]*q/(4096*1.5);y[N]+=l[t]*P,d[N]+=i[t]*P}}}function X(n,c,o,f,y,d){const w=new Float32Array(y),a=new Float32Array(y),M=(f-o)/y,l=[o,...V(n,c,o,f,d).filter(i=>i>o+2e3&&i<f-2e3),f];for(let i=0;i+1<l.length;i++){const u=l[i],e=l[i+1],h=Math.round((u-o)/M),r=Math.round((e-o)/M)-h,F=i===0?0:Math.min(Math.round(d*.05),Math.floor(Math.min(r,e-u)/3));W(n,c,u,e,w,a,h,r,F)}return[w,a]}function Y(n){const{channels:c,start:o,end:f,speed:y,semitones:d,sampleRate:w}=n,a=2**(d/12),M=Math.max(1,Math.round((f-o)/y));let l;if(Math.abs(y-1)<1e-6&&d===0)l=c.map(u=>u.slice(o,o+M));else{const u=Math.ceil(M*a)+4;l=X(c[0],c[1]??c[0],o,f,u,w).slice(0,c.length).map(h=>{if(d===0)return h.slice(0,M);const r=new Float32Array(M);for(let F=0;F<M;F++){const g=F*a,m=Math.floor(g),k=g-m,I=h[m-1]??0,j=h[m]??0,b=h[m+1]??0,B=h[m+2]??0;r[F]=j+.5*k*(b-I+k*(2*I-5*j+4*b-B+k*(3*(j-b)+B-I)))}return r})}const i=Math.min(Math.round(w*.0025),M>>2);for(const u of l)for(let e=0;e<i;e++)u[e]*=e/i,u[M-1-e]*=e/i;return l}onmessage=n=>{const c=Y(n.data.job);postMessage({id:n.data.id,out:c},{transfer:c.map(o=>o.buffer)})}})();
`,Vn=typeof self<"u"&&self.Blob&&new Blob([ya],{type:"text/javascript;charset=utf-8"});function ko(t){let e;try{if(e=Vn&&(self.URL||self.webkitURL).createObjectURL(Vn),!e)throw"";const a=new Worker(e,{name:t?.name});return a.addEventListener("error",()=>{(self.URL||self.webkitURL).revokeObjectURL(e)}),a}catch{return new Worker("data:text/javascript;charset=utf-8,"+encodeURIComponent(ya),{name:t?.name})}finally{e&&(self.URL||self.webkitURL).revokeObjectURL(e)}}let te=null;const Oe=()=>te??=new AudioContext({latencyHint:"interactive"});function Ee(t){const e=navigator.audioSession;if(e)try{e.type=t}catch{}}async function vt(){const t=Oe();Ee("playback"),t.state!=="running"&&await t.resume()}let xt,$o=0;const ce=new Map;function Mo(t){if(xt===void 0)try{xt=new ko,xt.onmessage=e=>{ce.get(e.data.id)?.ok(e.data.out),ce.delete(e.data.id)},xt.onerror=()=>{xt=null;for(const e of ce.values())e.ok(_n(e.job));ce.clear()}}catch{xt=null}return xt?new Promise(e=>{const a=++$o;ce.set(a,{ok:e,job:t}),xt.postMessage({id:a,job:t})}):Promise.resolve(_n(t))}function wa(t,e){const a=new AudioBuffer({length:Math.max(1,t[0].length),numberOfChannels:t.length,sampleRate:e});return t.forEach((n,o)=>a.copyToChannel(n,o)),a}const mn=async t=>Oe().decodeAudioData(await t.arrayBuffer()),de=new Map;function tn(t,e,a,n,o,r,s=!1){const i=[e,a.toFixed(4),n.toFixed(4),o,r].join("|");let l=de.get(i);if(!l){const c=t.sampleRate,u=Math.round(c*.25),d=Math.round(a*c),f=Math.round(n*c),h=s?d-u:Math.max(0,d-u),p=s?f+u:Math.min(t.length,f+u),m=Array.from({length:Math.min(2,t.numberOfChannels)},(y,S)=>{const L=t.getChannelData(S);return s?Float32Array.from({length:p-h},(z,R)=>L[(h+R+L.length*2)%L.length]):L.slice(h,p)});l=Mo({channels:m,start:d-h,end:f-h,speed:o,semitones:r,sampleRate:c}).then(y=>wa(y,c)),de.set(i,l),de.size>6&&de.delete(de.keys().next().value)}return l}let et=null,me=0,en=0,va=!1;const _=()=>et!==null;let bn=0;const gn=()=>et&&te?Math.max(0,te.currentTime-me):0,ka=()=>bn+gn();function Ut(){if(!et?.buffer||!te)return 0;const t=te.currentTime-(te.outputLatency||0)-me,e=Math.max(0,t)+en;return va?e%et.buffer.duration:Math.min(e,et.buffer.duration)}const ne=()=>et?.buffer?Ut()/et.buffer.duration:0;async function xo(){if(!navigator.mediaDevices?.getUserMedia)throw new DOMException("No microphone here","NotAllowedError");Ee("play-and-record");try{return await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:!1,noiseSuppression:!1,autoGainControl:!1}})}catch(t){throw Ee("playback"),t}}async function So(t,e,a,n){const o=Oe(),r=[],s=new MediaRecorder(t);s.ondataavailable=i=>i.data.size&&r.push(i.data);try{await new Promise((h,p)=>{s.onstart=()=>h(),s.onerror=()=>p(new Error("The recorder stopped")),s.start()});const i=o.currentTime,l=Et(e,{gain:a?1:0,delay:.15}),c=l+e.duration+(o.outputLatency||0)+.15;for(;o.currentTime<c&&!n();)await new Promise(h=>setTimeout(h,40));ut();const u=l-i+(o.outputLatency||0);if(await new Promise(h=>{s.onstop=()=>h(),s.stop()}),n())return null;const d=await mn(new Blob(r,{type:s.mimeType})),f=Math.round(Math.max(0,u)*d.sampleRate);return{rate:d.sampleRate,samples:d.getChannelData(0).slice(f,f+Math.round(e.duration*d.sampleRate))}}finally{s.state!=="inactive"&&s.stop(),t.getTracks().forEach(i=>i.stop()),Ee("playback")}}function Yn(t){const e=t.getChannelData(0);let a=0;for(let n=0;n<e.length;n+=4)a+=e[n]*e[n];return Math.sqrt(a/(e.length/4))}function $a(t,e=200){const a=t.sampleRate/e,n=t.getChannelData(0),o=new Float32Array(Math.ceil(t.length/a));let r=0;for(let s=0;s<o.length;s++){let i=0;for(let l=Math.floor(s*a),c=Math.min(n.length,(s+1)*a);l<c;l+=3)i=Math.max(i,Math.abs(n[l]));o[s]=i,i>r&&(r=i)}if(r)for(let s=0;s<o.length;s++)o[s]/=r;return o}const tt={start:70,cleanReps:3,up:3,down:5,floor:40,target:100,otherKeyStart:80,otherKeysNeeded:2,intervals:[1,2,4,7,14,30]},Ma=(t=new Date)=>`${t.getFullYear()}-${String(t.getMonth()+1).padStart(2,"0")}-${String(t.getDate()).padStart(2,"0")}`;function Jn(t,e){const[a,n,o]=t.split("-").map(Number);return Ma(new Date(a,n-1,o+e))}const xa=t=>({shift:t,tempo:t===0?tt.start:tt.otherKeyStart,streak:0,done:!1}),Sa=(t,e)=>({keys:[0,...e].map(xa),step:0,due:t,last:null,today:{clean:0,miss:0}}),nn=t=>t.keys[0].done&&t.keys.filter(e=>e.shift!==0&&e.done).length>=tt.otherKeysNeeded;function Ao(t,e,a){return t.keys.some(n=>n.shift===a)?t:{...t,keys:t.keys.map((n,o)=>o===e&&o>0?xa(a):n)}}function To(t,e,a,n){const o=nn(t),r=t.last!==n,s=r?{clean:0,miss:0}:{...t.today};a?s.clean++:s.miss++;const i={...t.keys[e]};let l="rep";a?(i.streak++,i.streak>=tt.cleanReps&&(i.streak=0,i.tempo>=tt.target?(i.done||(l="keyDone"),i.done=!0):(i.tempo=Math.min(tt.target,i.tempo+tt.up),l="faster"))):(i.streak=0,i.tempo=Math.max(tt.floor,i.tempo-tt.down),l="slower");const c=t.keys.map((p,m)=>m===e?i:p),u=r?t.step:t.today.clean>=tt.cleanReps&&t.today.clean>t.today.miss?t.step-1:t.step,d=s.clean>=tt.cleanReps&&s.clean>s.miss,f=d?Math.min(u+1,tt.intervals.length):s.miss>s.clean+2?0:u,h={keys:c,step:f,due:d?Jn(n,tt.intervals[f-1]):Jn(n,1),last:n,today:s};return!o&&nn(h)&&(l="mastered"),{progress:h,event:l}}const Aa=(t,e)=>t.due<=e,Co={C:0,D:2,E:4,F:5,G:7,A:9,B:11},Eo=["C","C#","D","D#","E","F","F#","G","G#","A","A#","B"],Lo=["C","Db","D","Eb","E","F","Gb","G","Ab","A","Bb","B"],Po=new Set([1,3,5,8,10]),Fo=["1","b2","2","b3","3","4","b5","5","b6","6","b7","7"],Gt=t=>(t%12+12)%12;function an(t){const e=/^([A-Ga-g])([#b♯♭]?)$/.exec(t.trim());if(!e)return null;const a=e[2]==="#"||e[2]==="♯"?1:e[2]?-1:0;return Gt(Co[e[1].toUpperCase()]+a)}function oe(t){const e=/^([A-G][#b]?)\s*(m|min|minor)?$/.exec(t.trim());return e?{tonic:an(e[1]),minor:!!e[2]}:null}const jo=t=>t.minor&&t.tonic===3||Po.has(Gt(t.minor?t.tonic+3:t.tonic)),on=(t,e)=>(jo(e)?Lo:Eo)[Gt(t)],Ta=t=>on(t.tonic,t)+(t.minor?"m":""),yn=(t,e)=>({...t,tonic:Gt(t.tonic+e)});function wn(t){const e=/^([A-G][#b♯♭]?)([^/\s]*)(?:\/([A-G][#b♯♭]?))?$/.exec(t.trim());return!e||!/^(m|min|maj|M|dim|aug|sus|add|no|[-+°ø#b()\d])*$/.test(e[2])?null:{root:an(e[1]),quality:e[2].replace(/^(min|-)/,"m"),bass:e[3]?an(e[3]):null}}const Ca=(t,e)=>({...t,root:Gt(t.root+e),bass:t.bass===null?null:Gt(t.bass+e)}),vn=(t,e)=>on(t.root,e)+t.quality+(t.bass===null?"":"/"+on(t.bass,e));function Ea(t,e,a="sixth"){const n=e.minor&&a==="sixth"?e.tonic+3:e.tonic,o=r=>Fo[Gt(r-n)];return o(t.root)+t.quality+(t.bass===null?"":"/"+o(t.bass))}function Me(t){const e=[],a=t.trim().replace(/^\||\|$/g,"").split(/[|\n]/);return{bars:t.trim()?a.map(o=>o.trim().split(/\s+/).filter(Boolean).flatMap(r=>{const[,s,i]=/^(.*?)(?::(\d+(?:\.\d+)?))?$/.exec(r),l=wn(s);return l&&i&&(l.long=+i),l||e.push(r),l?[l]:[]})):[],bad:e}}function Bo(t){const e=t.reduce((n,o)=>n+(o.long||1),0);let a=0;return t.map(n=>{const o=a/e;return a+=n.long||1,o})}const La=[5,-2],Le=[40,45,50,55,59,64],se=t=>[t.pack,t.voice[0],t.backing,t.from,...t.parts.map(e=>`${e.player}.${e.bar}.${e.bars}`)].join("-"),kt=t=>t.parts.reduce((e,a)=>e+a.bars,0),Ie=(t,e)=>e.phrases?.find(a=>a.from===t.from&&a.bars===kt(t));function re(t,e){return e.kind?Ie(t,e)?.cells??[]:t.parts.flatMap(a=>e.players[a.player].cells.slice(a.bar,a.bar+a.bars))}const It=(t,e)=>e.lines?e.lines[t.from+kt(t)]-e.lines[t.from]:kt(t)*240/e.tempo;function Ro(t,e){const a=kt(t),n=It(t,e);return Array.from({length:a},(o,r)=>e.lines?(e.lines[t.from+r]-e.lines[t.from])/n:r/a)}const Xn=t=>{const e=wn(t.split(" ")[0]);if(!e)return new Set;const n=[0,/^m(?!aj)/.test(e.quality)?3:4,e.quality.includes("b5")?6:7];return e.quality.includes("7")&&n.push(e.quality.includes("maj")?11:10),new Set(n.map(o=>(e.root+o)%12))},At=t=>Le[t[1]]+t[2]+t[4];function kn(t){return t.flatMap((e,a)=>{const n=new Map;for(const o of e)n.set(o[0],[...n.get(o[0])??[],o]);return[...n].sort((o,r)=>o[0]-r[0]).map(([o,r])=>(r.sort((s,i)=>At(s)-At(i)),{at:a*16+o,bar:a,notes:r,top:At(r[r.length-1])}))})}function Pa(t,e){const a=re(t,e),n=a.flat(),o=kn(a),r=n.map(At);return{moments:o.length,notes:n.length,bends:n.filter(s=>s[4]).length,doubles:o.filter(s=>s.notes.length>1).length,middle:r.reduce((s,i)=>s+i,0)/Math.max(1,r.length)}}const Pe={sixths:"Sixths",thirds:"Thirds","double-stops":"Double stops",voicings:"Chord voicings",changes:"Following the chords",leaps:"Wide leaps",chromatic:"Notes in between",position:"Moving up the neck",arpeggio:"Broken chords",bends:"Singing bends",speed:"Fast lines",space:"Leaving space",melody:"Melody",ear:"By ear"},Qn=["low E","A","D","G","B","high E"],ue=t=>t[2]?`fret ${t[2]} on the ${Qn[t[1]]} string`:`the open ${Qn[t[1]]} string`,Zn=t=>t.notes.length===2?At(t.notes[1])-At(t.notes[0]):0;function $n(t,e){const a=Ie(t,e);if(e.kind&&!a?.tex)return[{skill:"ear",strength:1,tip:"No tab for this one. Loop it slowly, sing it back, then find it on the strings."}];const n=kn(re(t,e)),o=[],r=(b,w,$)=>o.push({skill:b,strength:w,tip:$}),s=Math.max(1,kt(t)/4),i=It(t,e),l=b=>n.filter(w=>b.includes(Zn(w))),c=b=>`${ue(b.notes[0])} with ${ue(b.notes[1])}`,u=l([8,9]),d=l([3,4]),f=n.filter(b=>b.notes.length===2&&![3,4,8,9].includes(Zn(b)));u.length&&r("sixths",u.length/2/s,`Bar ${u[0].bar+1}: ${c(u[0])} makes a sixth. Skip the string between, and let both notes ring as one voice.`),d.length&&r("thirds",d.length/3/s,`Bar ${d[0].bar+1}: ${c(d[0])} makes a third. Move the pair as one shape and keep both notes equally loud.`),f.length&&r("double-stops",f.length/4/s,`Bar ${f[0].bar+1}: hold ${c(f[0])}. Pluck both together and balance them by touch.`);const h=n.filter(b=>b.notes.length>=3);h.length&&r("voicings",h.length/4/s,`Bar ${h[0].bar+1}: a ${h[0].notes.length}-note shape around fret ${Math.max(...h[0].notes.map(b=>b[2]))}. Bring out its top note so the chords carry a tune.`);const p=n.slice(1).map((b,w)=>({x:b,by:b.top-n[w].top})).filter(b=>Math.abs(b.by)>=8&&Math.abs(b.by)<=16);p.length&&r("leaps",p.length/3/s,`Bar ${p[0].x.bar+1}: a jump of ${Math.abs(p[0].by)} semitones ${p[0].by>0?"up":"down"} to ${ue(p[0].x.notes.at(-1))}. Look at the target before you move.`);const m=n.slice(2).filter((b,w)=>{const $=b.top-n[w+1].top,D=n[w+1].top-n[w].top;return Math.abs($)===1&&$===D});m.length&&r("chromatic",m.length/2/s,`Bar ${m[0].bar+1}: three notes a half step apart lead into ${ue(m[0].notes.at(-1))}. The last one is the point, so lean on it.`);const y=n.flatMap(b=>b.notes.filter(w=>w[2]).map(w=>w[2])),S=Math.max(0,...y)-Math.min(99,...y);if(S>=8&&r("position",S/10,`It travels from fret ${Math.min(...y)} to fret ${Math.max(...y)}. Plan the shifts first, then add the notes around them.`),e.chart.length){const b=n.filter($=>{const D=wn(e.chart[t.from+$.bar]?.split(" ")[0]??"");return D&&$.at%8===0&&$.top%12===(D.root+(/^m(?!aj)/.test(D.quality)?3:4))%12}),w=new Set(b.map($=>$.bar));w.size&&r("changes",w.size/2.2/s,`Bar ${b[0].bar+1} lands on the third of ${e.chart[t.from+b[0].bar].split(" ")[0]}. That one note tells the listener the chord has changed.`)}let L=0,z=0,R=0;n.slice(1).forEach((b,w)=>{const $=b.top-n[w].top,D=w?n[w].top-n[w-1].top:$;L=Math.abs($)>=3&&Math.abs($)<=5?Math.sign($)===Math.sign(D)&&L?L+1:1:0,L>z&&([z,R]=[L,b.bar])}),z>=2&&r("arpeggio",z/3,`Bar ${R+1}: the notes spell out a chord one at a time. Hold the shape where you can, so they overlap.`);const P=n.filter(b=>b.notes.some(w=>w[4]));if(P.length){const b=P[0].notes.find(w=>w[4]);r("bends",P.length/2.5/s,`Bar ${P[0].bar+1}: bend ${ue(b)} up ${b[4]===1?"a half step":b[4]===2?"a whole step":"a step and a half"}. Play the target note first, then match it.`)}let x=0;const E=i/(kt(t)*16);n.forEach((b,w)=>{const $=n[w+7];$&&$.at>b.at&&(x=Math.max(x,7/(($.at-b.at)*E)))}),x>5&&r("speed",x/7.5,`The fastest stretch is about ${Math.round(x)} notes a second. Get it even at 60% before you add speed.`);const N=n.length/i;return N<1.7&&r("space",1.7/Math.max(.6,N)-.1,"Few notes, so each one matters. Hold the long ones for their full length and let the silences stand."),r("melody",.75,"Sing it before you play it, then make the strings copy your phrasing."),e.tip&&e.skill?[{skill:e.skill,strength:9,tip:e.tip},...o.filter(b=>b.skill!==e.skill).sort((b,w)=>w.strength-b.strength)]:o.sort((b,w)=>w.strength-b.strength)}function Mn(t,e){const a=oe(e.key);if(!a||e.voice==="violin")return 0;const n=kn(re(t,e)).filter(d=>d.notes.length===1);if(n.length<5)return 0;const o=[0,3,5,6,7,10],r=d=>((d-a.tonic)%12+12)%12,s=n.map(d=>o.includes(r(d.top)));let i=s.filter(Boolean).length/n.length>.88?1:0,l=1,c=1;for(let d=1;d<n.length;d++){const f=n[d].top-n[d-1].top,h=d>1?n[d-1].top-n[d-2].top:f;l=s[d]&&s[d-1]&&f&&Math.abs(f)<=3&&Math.sign(f)===Math.sign(h)?l+1:1,c=Math.max(c,l)}c>=5&&i++;const u=new Map;for(let d=2;d<n.length;d++){const f=[n[d-2],n[d-1],n[d]].map(h=>h.top).join();u.set(f,(u.get(f)??0)+1)}return Math.max(0,...u.values())>=3&&i++,n.filter(d=>d.notes[0][4]===2&&r(d.top)===7).length>=2&&i++,i}function xn(t,e){const a=kt(t);return e.title?It(t,e)>16?"long":"short":e.kind&&It(t,e)<16?"short":(e.kind?a>=e.bars-1-(e.phrases?.at(-1)?.from??0)&&t.from===e.phrases?.at(-1)?.from&&a>2:a===e.bars)?"solo":It(t,e)>13?"long":"short"}function Fa(t,e){const a=Pa(t,e),n=$n(t,e),o=kt(t)/4,r=n.filter((s,i)=>i===0||i<3&&s.strength>=1).map(s=>s.skill);return["any",`style:${e.id}`,`voice:${t.voice}`,...e.key?[e.key.endsWith("m")?"minor":"major"]:[],`length:${xn(t,e)}`,...r.map(s=>`skill:${s}`),...a.notes&&a.moments<=15*o?["spacious"]:a.moments>=24*o?["busy"]:[],...r.includes("bends")||e.tip&&a.bends?["bends"]:[],...a.doubles>=5*o||r.some(s=>["sixths","thirds","double-stops"].includes(s))?["double-stops"]:[],...a.notes?a.middle>=66?["high"]:a.middle<=58?["low"]:[]:[],...Mn(t,e)>=2?["classic"]:[],...e.tempo?[e.tempo<80?"slow":"steady"]:[]]}function No(t,e,a=$n(t,e)[0].skill){if(e.title)return e.title;const n=e.name.replace(/, [^,]*$/,"");return xn(t,e)==="solo"?a==="ear"?n:e.kind?`${n}, full excerpt`:`${e.name}, a whole solo`:a==="ear"?`${n}, part ${t.from+1}`:e.kind?`${Pe[a]} from ${n}`:`${Pe[a]} in ${/rock$/.test(e.name)?"":/^[aeiou]/i.test(e.name)?"an ":"a "}${e.name.toLowerCase()}`}function Do(t,e){const a=re(t,e),n=Pa(t,e),o=a.length/4||1;if(e.kind)return 3-Mn(t,e);let r=0;r-=Math.abs(n.moments/o-17)/5,r+=Math.min(n.bends,2)*.3+Math.min(n.doubles/o,5)*.25,r-=a.filter(f=>!f.length).length*1.5/o;let s=0;a.forEach((f,h)=>{const p=Xn(e.chart[t.from+h]);for(const m of f)m[0]%8===0&&(s+=p.has(At(m)%12)?.35:-.35)}),r+=Math.max(-3,Math.min(3,s/o));const i=a.flatMap((f,h)=>f.map(p=>({n:p,at:h*16+p[0],bar:h})));if(!i.length)return-99;const l=i[i.length-1];r+=Xn(e.chart[t.from+l.bar]).has(At(l.n)%12)?1.2:-1,r+=Math.min(1,l.n[3]/6);const c=i.slice(1).map((f,h)=>f.at-i[h].at);c.some(f=>f>=6&&f<=14)&&(r+=.8),c.some(f=>f>18)&&(r-=1.5);let u=0;const d=[];for(const[f,h]of t.parts.entries()){const{cuts:p,fresh:m}=e.players[h.player];if(m&&d.push(...m.slice(h.bar,h.bar+h.bars).filter(Boolean)),r-=(p[h.bar][1]+p[h.bar+h.bars][1])*.8,f){const y=a[u-1]?.at(-1)??a[u-2]?.at(-1),S=a[u]?.[0];y&&S&&(r-=Math.max(0,Math.abs(y[2]-S[2])-3)*.3,r-=Math.max(0,Math.abs(Le[y[1]]+y[2]-Le[S[1]]-S[2])-5)*.15)}u+=h.bars}return d.length&&(r+=Math.max(-1.5,Math.min(1.5,d.reduce((f,h)=>f+h,0)/d.length-2.9))*1.6),r}const ze=(t,e)=>t.reduce((a,n)=>a+(e[n]??0),0);function Oo(t,e,a){const n=1/(1+Math.exp(-ze(e,t))),o=.35*((a?1:0)-n),r={...t};for(const s of e)r[s]=Math.max(-2.5,Math.min(2.5,(r[s]??0)+o));return r}const Io={violin:.6,built:.3,studies:.12},ta=t=>t.kind?t.voice==="electric"?"studies":t.phrases.some(e=>e.tex)?"violin":`${t.voice} by ear`:"built";function zo(t,e){const a=d=>d[Math.floor(e()*d.length)],n=a(t),o=e()<.65?"electric":"acoustic",r=Math.floor(e()*n.backings),s=e();if(s<.06)return{pack:n.id,voice:o,backing:r,from:0,parts:[{player:Math.floor(e()*n.players.length),bar:0,bars:n.bars}]};const i=s<.24?8:4,l=2*Math.floor(e()*(n.bars-i+1)/2),c=(d,f,h)=>{const p=[];for(let m=0;m+f<=n.bars;m++)n.chart.slice(m,m+f).join("|")===n.chart.slice(d,d+f).join("|")&&n.players.forEach((y,S)=>S!==h&&p.push({player:S,bar:m,bars:f}));return a(p)},u=e()<.25?[{player:Math.floor(e()*n.players.length),bar:l,bars:i}]:[c(l,i/2),c(l+i/2,i/2)];return{pack:n.id,voice:o,backing:r,from:l,parts:u}}const Sn=(t,e)=>ze(t,e)>1.4;function Fe(t,e,a,n={}){const{only:o,asked:r,recent:s=[],random:i=Math.random}=n,l=n.explore??i()<.2,c=new Map,u=(m,y)=>{const S=se(m),L=c.get(ta(y))??new Map;if(a.has(S)||L.has(S))return;const z=Fa(m,y);if(o&&!z.some(b=>o.includes(b))||r&&!Sn(z,r))return;const R=z.find(b=>b.startsWith("skill:")),P=l?0:ze(z,e);if(!y.kind&&(R==="skill:melody"||R==="skill:space"))return;const x=Mn(m,y),E=(e.classic??0)>0||R==="skill:speed",N=xn(m,y);L.set(S,{r:m,pull:P,score:Do(m,y)+P*1.3-x*(E?.4:2)-(s.slice(-3).includes(R)?1.5:0)-(R==="skill:melody"?.8:0)+(N==="short"?.6:0)+i()*.8}),c.set(ta(y),L)},d=t.filter(m=>!m.kind);if(d.length)for(let m=0;m<450;m++){const y=zo(d,i);u(y,d.find(S=>S.id===y.pack))}for(const m of t)if(m.kind)for(const y of m.phrases)u({pack:m.id,voice:m.voice,backing:0,from:y.from,parts:[{player:0,bar:y.from,bars:y.bars}]},m);if(!c.size&&r)return Fe(t,e,a,{...n,asked:void 0});if(!c.size)return a.size?Fe(t,e,new Set,n):null;const f=[...c].map(([m,y])=>{const S=[...y.values()].sort((L,z)=>z.score-L.score).slice(0,8);return{best:S,share:(Io[m]??.1)*Math.exp(Math.max(-2,Math.min(2,S[0].pull*.7)))}});let h=i()*f.reduce((m,y)=>m+y.share,0);const{best:p}=f.find(m=>(h-=m.share)<=0)??f[0];return p[Math.floor(i()*p.length)].r}const Ho=[[16,"1"],[12,"2{d}"],[8,"2"],[6,"4{d}"],[4,"4"],[3,"8{d}"],[2,"8"],[1,"16"]],ea=t=>{const e=[];for(;t>0;){const[a,n]=Ho.find(([o])=>o<=t);e.push(n),t-=a}return e},na="\\tuning (E4 B3 G3 D3 A2 E2)";function qo(t,e){if(e.kind){const n=Ie(t,e)?.tex;return n?`\\title "Lick" \\tempo ${e.tempo} . ${na} ${n}`:""}const a=re(t,e).map(n=>{const o=new Map;for(const i of n){let l=i[0];for(;l<15&&o.get(l)?.some(c=>c[1]===i[1]);)l++;o.get(l)?.some(c=>c[1]===i[1])||o.set(l,[...o.get(l)??[],i])}const r=[...o.keys()].sort((i,l)=>i-l);if(!r.length)return"r.1";const s=ea(r[0]).reverse().map(i=>`r.${i}`);return r.forEach((i,l)=>{const[c,...u]=ea((r[l+1]??16)-i),d=o.get(i).map(([,f,h,,p,m])=>`${h}.${6-f}${p?`{b (0 ${p*2}${m?` ${p*2} 0`:""})}`:""}`);s.push(`${d.length>1?`(${d.join(" ")})`:d[0]}.${c}`,...u.map(f=>`r.${f}`))}),s.join(" ")});return`\\title "Lick" \\tempo ${e.tempo} . ${na} ${a.join(" | ")}`}const ja=(t,e)=>(e.timed??e.chart).slice(t.from,t.from+kt(t)).join(" | "),be=44100,Uo=t=>new URL(`./packs/${t}`,document.baseURI).href;async function Ba(t){const e=await localFile(Uo(t));if(!e.ok)throw new Error(`${t}: ${e.status}`);return e}let aa=null;const xe=()=>aa??=Ba("packs.json").then(t=>t.json()).catch(t=>{throw aa=null,t});async function Go(t){const e=await new OfflineAudioContext(2,1,be).decodeAudioData(await(await Ba(t)).arrayBuffer()),a=[e.getChannelData(0),e.getChannelData(Math.min(1,e.numberOfChannels-1))];let n=0;for(let o=0;o<be*.2;o++)Math.abs(a[0][o])>Math.abs(a[0][n])&&(n=o);return a.map(o=>o.subarray(n+Math.round(be*.15)))}// Glue for the exported Solo practice player. Keep the original transport,
// backing tracks, rate/stretch worker, recording and practice progress.
const guitar = makeGuitar(noteBank,decodeSample);
const tones = {...guitar.sounds, original:{name:'Original', description:'Original lead recording'}};
let tone = localStorage.getItem('practice-studio.solo.studyTone') || 'original';
if (!Object.hasOwn(tones,tone)) tone = 'original';
let leadOnly = false;
const loops = new Map();
function Se(recipe,pack,mix='both',opts={}) {
  const speed = opts.speed || (opts.slow ? pack.slow : 1);
  const shift = opts.shift || 0;
  const voice = mix==='band' ? 'original' : tone;
  const id = [se(recipe),mix,speed,shift,voice].join('/');
  if (!loops.has(id)) {
    const pending = makeLoop(recipe,pack,mix,speed,shift,voice);
    loops.set(id,pending);
    pending.catch(()=>loops.delete(id));
    if (loops.size>6) loops.delete(loops.keys().next().value);
  }
  return loops.get(id);
}
async function makeLoop(recipe,pack,mix,speed,shift,voice) {
  const rate = speed<.82 && pack.slow ? pack.slow : 1;
  const key = pack.shifts?.includes(shift) ? shift : 0;
  const prefix = (rate===1?'':'slow-')+(key?'key'+key+'-':'');
  const frames = Math.round(It(recipe,pack)*be/speed);
  async function stem(part) {
    const path = pack.id+'/'+prefix+part+'.mp3';
    const data = await Go(path);
    if (rate===speed && key===shift) return data;
    const src = wa(data.map(c=>c.slice(0,Math.round(It(recipe,pack)*be/rate))),be);
    const stretched = await tn(src,path,0,src.duration,speed/rate,shift-key,true);
    return [0,1].map(c=>stretched.getChannelData(c));
  }
  const tracks = [];
  if(mix!=='lead') tracks.push(stem('backing-0'));
  if(mix!=='band') {
    if(voice==='original') tracks.push(stem('lead'));
    else tracks.push(guitar.render(guitar.score(Ie(recipe,pack),pack.lines),frames,shift,speed,voice));
  }
  const layers = await Promise.all(tracks);
  const buffer = new AudioBuffer({length:frames,numberOfChannels:2,sampleRate:be});
  let peak = 0;
  for(let c=0;c<2;c++) {
    const y = buffer.getChannelData(c);
    for (const layer of layers) {
      const x = layer[c];
      for(let i=0;i<Math.min(x.length,frames);i++) y[i]+=x[i];
    }
    for(let i=0;i<frames;i++) peak=Math.max(peak,Math.abs(y[i]));
  }
  if (peak>.94) for(let c=0;c<2;c++) {
    const y = buffer.getChannelData(c);
    for(let i=0;i<frames;i++) y[i]*=.94/peak;
  }
  return buffer;
}
function controls(card) {
  const bend = card && guitar.score(Ie(card.recipe,card.pack),card.pack.lines).find(n=>n.bend);
  return '<div class="amp" role="group" aria-label="Guitar tone">'+
    Object.entries(tones).map(([id,p])=>'<button data-act="tone" data-tone="'+id+
    '" aria-pressed="'+(tone===id)+'" title="'+p.description+'">'+p.name+'</button>').join('')+
    (card ? '<button class="isolate" data-act="isolate" aria-pressed="'+leadOnly+'">Solo</button>':'')+
    (bend ? '<button data-act="bend" data-time="'+Math.max(0,bend.at-.24)+'">Hear bend</button>':'')+'</div>';
}
async function changeSound(button) {
  if(button.dataset.tone) {
    tone = button.dataset.tone;
    localStorage.setItem('practice-studio.solo.studyTone',tone);
    document.querySelectorAll('[data-tone]').forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.tone===tone)));
  } else {
    leadOnly = !leadOnly;
    button.setAttribute('aria-pressed',String(leadOnly));
  }
  if(H==='discover') {
    zt=true;
    return Nn(_()?ne():0);
  }
  if(H==='practice' && W==='no') {
    if(_t==='band') _t='both';
    return St(_()&&!Z?ne():0);
  }
}

// Crossfade transport changes and avoid stopping a live waveform mid-cycle.
// The app uses et and me for its tab cursor and practice timer.
function ut(at) {
  if (!et) return;
  const old = et, gain = old.outputGain, now = te.currentTime;
  bn += gn();
  et = null;
  old.onended = ()=>old.disconnect();
  const fade = Math.max(now,at ?? now);
  if (gain.cancelAndHoldAtTime) gain.cancelAndHoldAtTime(fade);
  else gain.setTargetAtTime(0,fade,.004);
  gain.linearRampToValueAtTime(0,fade+.012);
  old.stop(fade+.014);
}
function Et(buffer,options={}) {
  const ctx = Oe(), src = ctx.createBufferSource(), level = ctx.createGain();
  const when = ctx.currentTime+(options.delay ?? .03);
  const replacing = !!et;
  ut(when);
  src.buffer=buffer;
  src.loop=va=!!options.loop;
  src.outputGain=level.gain;
  level.gain.setValueAtTime(0,when);
  level.gain.linearRampToValueAtTime(options.gain ?? 1,when+(replacing ? .012 : .002));
  src.connect(level).connect(ctx.destination);
  en=options.from ?? 0;
  me=when;
  src.start(me,en);
  src.onended=()=>{
    if(et===src) { bn+=gn(); et=null; options.ended?.(); }
    src.disconnect();
  };
  et=src;
  return me;
}
let gt=null;const Ra=()=>gt!==null,K=(t,e=200)=>typeof t=="string"?t.slice(0,e):"",pt=(t,e,a,n)=>typeof t=="number"&&isFinite(t)?Math.min(a,Math.max(e,t)):n;function Na(t,e){const a={};for(const[n,o]of Object.entries(e.weights??{}))typeof o=="number"&&(a[n]=pt(o,-2,2,0));return K(e.text)?{id:t,text:K(e.text),weights:a,at:pt(e.at,0,1e14,0),off:e.off===!0}:null}function Da(t,e){const a=(Array.isArray(e.steps)?e.steps:[]).slice(0,20).flatMap(n=>{const o=K(n?.label,80);return n?.kind==="timer"?[{kind:"timer",label:o||"Play",minutes:pt(n.minutes,.5,60,5),note:K(n.note)}]:n?.kind==="licks"?[{kind:"licks",label:o||"Licks",count:Math.round(pt(n.count,1,12,1)),tempo:n.tempo===void 0?void 0:pt(n.tempo,30,110,70),key:n.key==="new"?"new":"home",ear:n.ear===!0,minutes:n.minutes===void 0?void 0:pt(n.minutes,.5,60,5)}]:n?.kind==="discover"?[{kind:"discover",label:o||"Find something new",keep:Math.round(pt(n.keep,1,10,1))}]:[]});return K(e.name)&&a.length?{id:t,name:K(e.name,60),steps:a,at:pt(e.at,0,1e14,0)}:null}function Oa(t,e=K(t.id,60)){const a=K(t.video,11);if(!e||!/^[\w-]{11}$/.test(a)||!K(t.title))return null;const n=t.tab,o=K(n?.url,300),r=K(n?.slow_video,11);return{...o.startsWith("https://")?{tab:{kind:K(n.kind,40),url:o,note:K(n.note,160)}}:{},.../^[\w-]{11}$/.test(r)?{slow:r}:{},id:e,video:a,start:pt(t.start,0,36e3,0),player:K(t.player,80),title:K(t.title,90),instrument:K(t.instrument,20)||"other",skills:(Array.isArray(t.skills)?t.skills:[]).map(s=>K(s,20)).filter(Boolean),why:K(t.why,240),level:K(t.level,10),channel:K(t.channel,80)}}const Ko=t=>Array.isArray(t)?t.filter(e=>e&&typeof e=="object"):[];async function oa(t){const e=await localFile("./feed.json",{cache:"no-cache"}).then(n=>n.ok?n.json():{}).catch(()=>({})),a=(n,o)=>Ko(n).flatMap(r=>o(K(r.id,60),r)??[]);t.requests(a(e.requests,Na).filter(n=>!n.off).sort((n,o)=>o.at-n.at)),t.routines(a(e.routines,Da))}async function _o(t){const e=window.claude;if(!e?.use||(gt=await e.use("db").catch(()=>null),!gt))return oa(t);const a=(o,r)=>o.flatMap(s=>{const i=s.exists?r(s.id,s.data()??{}):null;return i?[i]:[]}),n=o=>console.warn("sync",o);gt.collection("requests").onSnapshot(o=>t.requests(a(o.docs,Na).filter(r=>!r.off).sort((r,s)=>s.at-r.at)),n),gt.collection("videos").onSnapshot(o=>t.videos(a(o.docs,(r,s)=>Oa(s,r))),n),gt.collection("routines").onSnapshot(o=>t.routines(a(o.docs,Da)),n),await gt.collection("licks").get().then(o=>t.licks(a(o.docs,(r,s)=>({id:r,updated:pt(s.updated,0,1e14,0),song:s.song,lick:s.gone?null:Yo(s.lick)})))).catch(n)}const Vo=t=>JSON.parse(JSON.stringify({...t,tab:t.tab&&{...t.tab,bytes:void 0,b64:t.tab.bytes&&t.tab.bytes.length<15e4?btoa(Array.from(t.tab.bytes,e=>String.fromCharCode(e)).join("")):void 0}}));function Yo(t){const e=structuredClone(t),a=e.tab?.b64;return e.tab&&a&&(e.tab.bytes=Uint8Array.from(atob(a),n=>n.charCodeAt(0))),e.tab&&!e.tab.tex&&!e.tab.bytes&&delete e.tab,e}const Ce=new Map,Ye=new Set;function An(t,e){gt&&(Ce.set(t,e),!Ye.has(t)&&(Ye.add(t),(async()=>{for(;Ce.has(t);){const a=Ce.get(t);Ce.delete(t),await gt.doc(t).set(a).catch(n=>console.warn("sync",n))}Ye.delete(t)})()))}const Ia=t=>An(`swipes/${t.id}-${t.at}`,JSON.parse(JSON.stringify(t))),za=(t,e)=>An(`licks/${t.id}`,{lick:Vo(t),song:e??null,updated:t.updated??0}),Jo=t=>An(`licks/${t}`,{gone:!0,updated:Date.now()}),Ha=["songs","licks","audio","takes","settings"],He=new Map(Ha.map(t=>[t,new Map]));let Wt=null,qa=!1;async function Xo(){try{Wt=await new Promise((t,e)=>{const a=indexedDB.open("solo-practice-studio",1);a.onupgradeneeded=()=>Ha.forEach(n=>a.result.createObjectStore(n,{keyPath:"id"})),a.onsuccess=()=>t(a.result),a.onerror=()=>e(a.error)}),qa=!0,navigator.storage?.persist?.().catch(()=>{})}catch{Wt=null}}function qe(t,e,a){return new Promise((n,o)=>{const r=Wt.transaction(t,e),s=a(r.objectStore(t));r.oncomplete=()=>n(s.result),r.onabort=r.onerror=()=>o(r.error??s.error)})}const ve=async t=>Wt?qe(t,"readonly",e=>e.getAll()):[...He.get(t).values()],Ua=async(t,e)=>Wt?qe(t,"readonly",a=>a.get(e)):He.get(t).get(e);async function $t(t,e){Wt?await qe(t,"readwrite",a=>a.put(e)):He.get(t).set(e.id,e)}async function Tt(t,e){Wt?await qe(t,"readwrite",a=>a.delete(e)):He.get(t).delete(e)}const Tn=()=>Date.now().toString(36)+Math.random().toString(36).slice(2,8),Qo=13;class Zo{constructor(e,a){this.host=e,this.o=a,e.replaceChildren(this.canvas),this.g=this.canvas.getContext("2d");const n=o=>(e.style.color=`var(${o})`,getComputedStyle(e).color);this.ink={tone:n("--tone"),lit:n("--lit"),on:n("--on")},e.style.color="",this.resize.observe(e)}canvas=document.createElement("canvas");g;resize=new ResizeObserver(()=>this.paint());ink;head=null;destroy(){this.resize.disconnect()}paint(){const{g:e,canvas:a,o:n,ink:o}=this,r=this.host.clientWidth,s=this.host.clientHeight,i=devicePixelRatio||1;if(!r||!s)return;(a.width!==Math.round(r*i)||a.height!==Math.round(s*i))&&(a.width=Math.round(r*i),a.height=Math.round(s*i)),e.setTransform(i,0,0,i,0,0),e.clearRect(0,0,r,s);const l=Math.min(Qo,n.duration),c=this.head,u=Math.min(n.duration-l,Math.max(0,(c??0)-l*.3)),d=r<420?18:28,f=x=>d+(x-u)/l*(r-d*2),h=n.notes.flatMap(x=>[x.pitch,x.pitch+x.bend]),p=Math.min(...h),m=Math.max(...h),y=s*.24,S=s*.74,L=Math.min(s*.055,(S-y)/Math.max(1,m-p)),z=(y+S)/2,R=x=>z-(x-(p+m)/2)*L,P=Math.max(7,Math.min(s*.055,L*1.8));e.fillStyle=e.strokeStyle=o.on;for(const x of n.bars){const E=f(x);E<-40||E>r||(e.globalAlpha=.28,e.fillRect(Math.round(E)-8,s*.07,1,s*.76),e.globalAlpha=1)}e.lineCap=e.lineJoin="round";for(const x of n.notes){const E=f(x.at),N=Math.max(E+1,f(x.at+x.long)-P*.7);if(N<-20||E>r+20)continue;const b=c!==null&&c>=x.at,w=b&&c<x.at+x.long;if(e.strokeStyle=b?o.lit:o.tone,e.lineWidth=w?P*1.5:P,e.beginPath(),e.moveTo(E+P/2,R(x.pitch)),x.bend){const $=E+P/2+Math.min(N-E,46)*.8;e.bezierCurveTo(E+($-E)*.6,R(x.pitch),E+($-E)*.5,R(x.pitch+x.bend),$,R(x.pitch+x.bend)),e.lineTo(Math.max($,N),R(x.pitch+x.bend))}else e.lineTo(Math.max(E+P/2+.1,N),R(x.pitch));e.stroke()}}}const ts={violin:4,guitar:6,steel:10};function es(t){const e=ts[t]??6,a=300/(e+1);return`<svg class="strings" viewBox="0 0 640 360" preserveAspectRatio="xMidYMid slice" fill="none" aria-hidden="true">${Array.from({length:e},(o,r)=>{const s=30+a*(r+1),i=a*(.75-.45*r/e),l=r%3+1,c=640/l,u=d=>Array.from({length:l},(f,h)=>`Q${c*(h+.5)} ${s+i*d*(h%2?-1:1)} ${c*(h+1)} ${s}`).join("");return`<path d="M0 ${s}${u(2)}" stroke="var(--lit)" stroke-width="${7-4.5*r/e}"/><path d="M0 ${s}${u(-2)}" stroke="var(--tone)" stroke-width="${7-4.5*r/e}"/>`}).join("")}</svg>`}const ns="modulepreload",as=function(t,e){return new URL(t,e).href},sa={},os=function(e,a,n){let o=Promise.resolve();if(a&&a.length>0){let s=function(u){return Promise.all(u.map(d=>Promise.resolve(d).then(f=>({status:"fulfilled",value:f}),f=>({status:"rejected",reason:f}))))};const i=document.getElementsByTagName("link"),l=document.querySelector("meta[property=csp-nonce]"),c=l?.nonce||l?.getAttribute("nonce");o=s(a.map(u=>{if(u=as(u,n),u in sa)return;sa[u]=!0;const d=u.endsWith(".css"),f=d?'[rel="stylesheet"]':"";if(!!n)for(let m=i.length-1;m>=0;m--){const y=i[m];if(y.href===u&&(!d||y.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${u}"]${f}`))return;const p=document.createElement("link");if(p.rel=d?"stylesheet":ns,d||(p.as="script"),p.crossOrigin="",p.href=u,c&&p.setAttribute("nonce",c),document.head.appendChild(p),d)return new Promise((m,y)=>{p.addEventListener("load",m),p.addEventListener("error",()=>y(new Error(`Unable to preload CSS for ${u}`)))})}))}function r(s){const i=new Event("vite:preloadError",{cancelable:!0});if(i.payload=s,window.dispatchEvent(i),!i.defaultPrevented)throw s}return o.then(s=>{for(const i of s||[])i.status==="rejected"&&r(i.reason);return e().catch(r)})};let ss=null;const Ga=()=>ss??=os(()=>import(tabURL),[],import.meta.url);function Wa(t,e){const a=new t.Settings;if(e.tex){const n=new t.importer.AlphaTexImporter;return n.initFromString(e.tex,a),n.readScore()}return t.importer.ScoreLoader.loadScoreFromBytes(e.bytes,a)}async function rs(t){const e=await Ga(),a=Wa(e,{bytes:t}),n=Ka(a);if(!n)throw new Error("no tab");return{bars:a.masterBars.length,track:n.name}}const Ka=t=>t.tracks.find(e=>e.staves.some(a=>a.isStringed&&!a.isPercussion))??null;async function _a(t,e,a,n,o=[]){const r=await Ga(),s=e.tab,i=Wa(r,s),l=Ka(i);if(!l||!t.isConnected)return null;if(a){const E=l.staves[0].bars.slice(s.firstBar-1,s.firstBar-1+e.bars.length).flatMap($=>$.voices.flatMap(D=>D.beats.flatMap(V=>V.notes))),N=Math.min(...E.map($=>$.fret)),b=Math.max(...E.map($=>$.fret));let w=a;N+w<0&&(w+=12),b+w>22&&N+w-12>=0&&(w-=12);for(const $ of E)$.fret+=w}const c=t.clientWidth,u=e.bars.length,d=l.staves[0].bars.slice(s.firstBar-1,s.firstBar-1+u).map((E,N)=>Math.max(...E.voices.map(b=>b.beats.length),o.filter(b=>b.bar===N).length*2)),f=Math.max(1,Math.floor((c-50)/(Math.max(4,...d)*18))),h=Math.max(u>4||u>2&&c<760?2:1,Math.ceil(u/f)),p=E=>r.model.Color.fromJson(E),m=async E=>{t.replaceChildren();const N=new r.AlphaTabApi(t,{core:{useWorkers:!1,enableLazyLoading:!1,fontDirectory:new URL("./font/",document.baseURI).href,engine:"svg"},player:{playerMode:r.PlayerMode.Disabled},display:{staveProfile:r.StaveProfile.Tab,startBar:s.firstBar,barCount:u,barsPerRow:Math.ceil(u/h),scale:E,padding:[8,4],...o.length?{firstSystemPaddingTop:ra,systemPaddingTop:ra}:{},stretchForce:1},notation:{rhythmMode:r.TabRhythmMode.ShowWithBars,elements:Object.fromEntries(["ScoreTitle","ScoreSubTitle","ScoreArtist","ScoreAlbum","ScoreWords","ScoreMusic","ScoreWordsAndMusic","ScoreCopyright","GuitarTuning","TrackNames","EffectTempo","EffectChordNames","ChordDiagrams","EffectDynamics"].map(w=>[w,!1]))}}),b=N.settings.display.resources;return b.tablatureFont=r.model.Font.withFamilyList(["Familjen Grotesk","sans-serif"],14,r.model.FontStyle.Plain,r.model.FontWeight.Bold),b.mainGlyphColor=b.secondaryGlyphColor=b.scoreInfoColor=p(n.ink),b.staffLineColor=b.barSeparatorColor=b.barNumberColor=p(n.soft),await new Promise((w,$)=>{const D=setTimeout(()=>$(new Error("tab timeout")),15e3);N.postRenderFinished.on(()=>{clearTimeout(D),w()}),N.error.on(V=>{clearTimeout(D),$(V)}),N.renderScore(i,[l.index])}),N},y=Math.max(.95,Math.min(c>900&&innerHeight>700?1.6:1.25,(c-50)/(Math.ceil(u/h)*Math.max(4,...d))/17));let S=await m(y);const L=t.parentElement,z=L&&getComputedStyle(L),R=z?(L.clientHeight-parseFloat(z.paddingTop)-parseFloat(z.paddingBottom))/t.offsetHeight:1;R<1&&R>.68&&y>.8&&(S.destroy(),S=await m(Math.max(.8,y*R*.98)));const P=[];for(const E of S.boundsLookup?.staffSystems??[])for(const N of E.bars){const b=N.index-(s.firstBar-1),w=N.bars[0];if(b<0||b>=u||!w)continue;const $=i.masterBars[N.index].calculateDuration();P[b]={spots:w.beats.map(D=>({at:D.beat.playbackStart/$,x:D.onNotesX})),end:N.visualBounds.x+N.visualBounds.w,y:E.visualBounds.y,h:E.visualBounds.h}}const x={place(E,N){const b=P[E];if(!b?.spots.length)return null;let w=b.spots.length-1;for(;w>0&&b.spots[w].at>N;)w--;const $=b.spots[w],D=b.spots[w+1]??{at:1,x:b.end},V=Math.min(1,Math.max(0,(N-$.at)/Math.max(1e-6,D.at-$.at)));return{x:$.x+(D.x-$.x)*V,y:b.y,h:b.h}},destroy:()=>S.destroy()};return is(t,x,o),x}const ra=30;function is(t,e,a){let n=-1,o="";const r=[];for(const s of a){const i=e.place(s.bar,s.at);if(!i||i.y===n&&s.name===o)continue;const l=document.createElement("span");if(l.className="change",l.dataset.at=String(s.bar+s.at),l.innerHTML="<b></b><i></i>",l.children[0].textContent=s.name,s.number){const c=document.createElement("sup");c.textContent=s.number[1],l.children[1].append(s.number[0],c)}t.append(l),l.style.transform=`translate(${Math.round(i.x)-6}px, ${Math.round(i.y-l.offsetHeight-1)}px)`,r.push([l,i.x,i.y]),n=i.y,o=s.name}r.some(([s,i,l],c)=>r[c+1]?.[2]===l&&i+s.offsetWidth+6>r[c+1][1])?t.classList.add("tight"):t.classList.remove("tight")}class sn{constructor(e,a){this.host=e,this.o=a,e.replaceChildren(this.canvas),this.g=this.canvas.getContext("2d"),this.resize.observe(e),e.onpointerdown=n=>this.grab(n)}g;canvas=document.createElement("canvas");resize=new ResizeObserver(()=>this.paint());head=null;set(e){Object.assign(this.o,e),this.paint()}destroy(){this.resize.disconnect()}time(e){const a=this.host.getBoundingClientRect(),[n,o]=this.o.view;return Math.min(this.o.duration,Math.max(0,n+(e.clientX-a.left)/a.width*(o-n)))}grab(e){const{o:a,host:n}=this,o=this.time(e),r=e.clientX,s=(a.view[1]-a.view[0])/n.clientWidth*24;let i=null;if(a.onPhrase&&a.phrase){const[d,f]=a.phrase,h=Math.abs(o-d),p=Math.abs(o-f);Math.min(h,p)<s&&(i=h<p?f:d)}!(i!==null)&&a.draw&&a.onPhrase&&(i=o),n.setPointerCapture(e.pointerId);let c=!1;const u=(d,f)=>{if(Math.abs(d.clientX-r)>6&&(c=!0),!c||i===null)return;const h=this.time(d),p=[Math.min(i,h),Math.max(i,h)];p[1]-p[0]<.2||(a.phrase=p,this.paint(),a.onPhrase(p,f))};n.onpointermove=d=>u(d,!1),n.onpointerup=n.onpointercancel=d=>{n.onpointermove=n.onpointerup=n.onpointercancel=null,u(d,!0),!c&&d.type==="pointerup"&&a.onTap?.(o)}}paint(){const{canvas:e,g:a,o:n}=this,o=this.host.clientWidth,r=this.host.clientHeight,s=devicePixelRatio||1;if(!o||!r)return;(e.width!==Math.round(o*s)||e.height!==Math.round(r*s))&&(e.width=Math.round(o*s),e.height=Math.round(r*s));const i=m=>(this.host.style.color=`var(${m})`,getComputedStyle(this.host).color),l=i("--wave"),c=i("--hot"),u=i("--ink");this.host.style.color="",a.setTransform(s,0,0,s,0,0),a.clearRect(0,0,o,r);const[d,f]=n.view,h=m=>(m-d)/(f-d)*o,p=n.peaks.length/n.duration;for(let m=0;m<o;m+=3){const y=d+m/o*(f-d),S=d+(m+3)/o*(f-d);let L=0;for(let P=Math.floor(y*p),x=Math.max(P+1,Math.floor(S*p));P<x;P++)L=Math.max(L,n.peaks[P]??0);const z=n.phrase&&y>=n.phrase[0]&&y<=n.phrase[1];a.fillStyle=z?c:l;const R=Math.max(2,L*(r-10));a.fillRect(m,(r-R)/2,2,R)}if(n.phrase){a.fillStyle=u;for(const m of n.phrase)a.fillRect(h(m)-1,0,2,r),n.onPhrase&&(a.beginPath(),a.arc(h(m),r/2,9,0,7),a.fill());a.globalAlpha=.45;for(const m of n.bars?.slice(1)??[])a.fillRect(h(n.phrase[0]+m*(n.phrase[1]-n.phrase[0])),0,1,r);a.globalAlpha=1}this.head!==null&&(a.fillStyle=u,a.fillRect(h(this.head)-1,0,3,r))}}const T=t=>document.querySelector(t),mt=T("#app"),X=T("#dialog"),C=t=>String(t).replace(/[&<>"']/g,e=>`&#${e.charCodeAt(0)};`),Kt=t=>`${Math.floor(t/60)}:${String(Math.floor(t%60)).padStart(2,"0")}`,ls=["Pick blocking","Palm blocking","Volume swells","Bar slants","Hybrid picking","Fingerstyle"],cs=["C","G","D","A","E","B","F#","Db","Ab","Eb","Bb","F"].flatMap(t=>[t,Ta(oe(t+"m"))]);let J=[],O=[],v={keys:{play:"PageDown",loop:"l",slower:"PageUp",next:"n",clean:"c",miss:"x",record:"r"},earSpeed:70,minor:"sixth",recordOverTrack:!0,taste:{},seen:[],videos:{},marks:{}},H="today",_t="both",Va=!1,A=0,U=null,M=null,nt=0,ot=!0,it=tt.start,ke=null,Z=null,W="no",Qt=!1,wt=null,Y=[];const Ya=new Set,Pt=()=>Ma(),Vt=t=>J.find(e=>e.id===t.songId),Ue=()=>O.filter(t=>t.shelf!=="later"&&Aa(t.progress,Pt())).sort((t,e)=>t.progress.due.localeCompare(e.progress.due)||+(e.shelf==="favourite")-+(t.shelf==="favourite")),Yt=t=>{const e={...t,updated:Date.now()};return M?.id===e.id&&(M=e),O=O.some(a=>a.id===e.id)?O.map(a=>a.id===e.id?e:a):[...O,e],za(e,Vt(e)),$t("licks",e)},ie=()=>$t("settings",{id:"main",value:v});let ia=0;function G(t){const e=T("#toast");e.textContent=t,e.classList.add("on"),clearTimeout(ia),ia=window.setTimeout(()=>e.classList.remove("on"),2600)}function le(){undoTakes.length=0;H==="discover"&&Rn(),ut(),W!=="no"&&(Qt=!0),wt?.destroy(),wt=null,Y.forEach(t=>t.destroy()),Y=[],Z=null,A++}async function Cn(t){if(U?.song.id===t&&!U.song.recipe)return U;const e=J.find(n=>n.id===t);let a;if(e.notation)a=await acousticLoop(e.notation,1,false);else if(e.recipe){const n=await Ae(e.recipe);Va=n.backings>0,a=await Se(e.recipe,n,_t)}else{const n=await Ua("audio",t);if(!n)throw new Error("missing audio");a=await mn(n.file)}return U={song:e,buffer:a,peaks:$a(a)}}const Ae=async t=>{const e=(await xe()).find(a=>a.id===t.pack);if(!e)throw new Error("missing pack");return e};function ds(t,e,a){const n=se(t),o=It(t,e),r=qo(t,e),s=No(t,e,a),i=O.filter(l=>l.id!=="lick-"+n&&l.name.replace(/ \(\d+\)$/,"")===s).length;return{song:{id:"song-"+n,title:e.name,duration:o,recipe:t},lick:{id:"lick-"+n,songId:"song-"+n,name:i?`${s} (${i+1})`:s,start:0,end:o,key:e.key,chart:ja(t,e),bars:Ro(t,e),tags:[],...r?{tab:{name:"The fingering you hear",firstBar:1,tex:r}}:{},progress:Sa(Pt(),La)}}}async function us(t,e){J.some(a=>a.id===t.id)||J.push(t),await $t("songs",t),await Yt({...O.find(a=>a.id===e.id)??e,shelf:e.shelf})}const rt=t=>`<kbd aria-hidden="true">${C(t)}</kbd>`,fe=t=>v.keys[t]?rt(qn(v.keys[t])):"",Ja=[["discover","Discover"],["today","Practice"],["routines","Routines"]],En=studioNav,je=(t,e)=>{const a=oe(t.key);return a?Ta(yn(a,e)):e?`${e>0?"+":""}${e}`:"Home"},fs=t=>`<div class="ladder">${t.progress.keys.map(e=>`
  <div class="rung"><span>${C(je(t,e.shift))}</span><i><b style="width:${e.tempo}%"></b></i><span class="num">${e.done?"Done":e.tempo+"%"}</span></div>`).join("")}</div>`;function hs(t){if(nn(t.progress))return"Mastered";if(Aa(t.progress,Pt()))return'<span class="due">Due</span>';const[e,a,n]=t.progress.due.split("-").map(Number);return new Date(e,a-1,n).toLocaleDateString(void 0,{weekday:"short",day:"numeric",month:"short"})}let he="all";function dt(){le(),H="today";const t=Ue(),e=t[0]??O.find(s=>s.shelf!=="later")??O[0],a=Object.entries(v.videos).flatMap(([s,i])=>{const l=Ht.find(c=>c.id===s);return l?[{v:l,on:i}]:[]}),n=s=>he==="all"||s===he,o=[...O].sort((s,i)=>+(i.shelf==="favourite")-+(s.shelf==="favourite")||+(s.shelf==="later")-+(i.shelf==="later")).filter(s=>n(s.shelf)).map(s=>`<button class="row" data-act="practise" data-id="${s.id}"><span><strong>${C(s.name)}</strong><span class="soft">${C(Vt(s)?.title??"")}</span></span>${s.shelf==="favourite"?`<span class="fav">${ft.star}</span>`:""}<span>${s.shelf==="later"?"Later":hs(s)}</span><span class="num">${s.progress.keys[0].tempo}%</span></button>`),r=a.filter(s=>n(s.on)).map(({v:s,on:i})=>`<button class="row" data-act="open-video" data-id="${C(s.id)}"><span><strong>${C(s.title)}</strong><span class="soft">${C(s.player)}</span></span>${i==="favourite"?`<span class="fav">${ft.star}</span>`:""}<span>${i==="later"?"Later":"Video"}</span></button>`);mt.innerHTML=`<div class="page"><div class="today">
    <section class="next ${e?oo(e):""}">${e?`
      <p>${t.length?`${t.length} lick${t.length>1?"s":""} to play today`:"Nothing is due today. Play one anyway?"}</p>
      <h1>${C(e.name)}</h1>
      <p>${C(Vt(e)?.title??"")}${e.tags.length?" · "+e.tags.map(C).join(", "):""}</p>
      <button class="go" data-act="practise" data-id="${e.id}">Practice</button>
      <p class="changes" aria-label="Chords">${Me(e.chart).bars.flat().map(s=>vn(s,oe(e.key)??{tonic:0,minor:!1})).filter((s,i,l)=>s!==l[i-1]).slice(0,8).map(s=>`<span>${C(s)}</span>`).join(" ")}</p>${fs(e)}`:`
      <h1>Find your first lick</h1><p>Swipe through a few and keep the ones you want to play.</p>
      <button class="go" data-act="discover">Discover</button>`}
    </section>
    <section class="lists">
      <div><div class="head"><h2>Your collection</h2><button class="plain" data-act="settings">Settings</button></div>
<div class="seg wide" role="group" aria-label="Show">${["all","favourite","later"].map(s=>`<button data-act="shelf" data-s="${s}" aria-pressed="${s===he}">${{all:"Everything",favourite:"Favorites",later:"Later"}[s]}</button>`).join("")}</div>
        ${[...o,...r].join("")||`<p class="soft pad">${{all:"What you keep shows up here.",favourite:"Tap the star on a card to put it here.",later:"Swipe a card up to put it here."}[he]}</p>`}
      </div>
      <div><div class="head"><h2>Recordings</h2><button class="main" data-act="add-song">Open a recording</button></div>
        ${J.filter(s=>!s.recipe).map(s=>`<button class="row" data-act="new-lick" data-id="${s.id}"><span><strong>${C(s.title)}</strong><span class="soft">${Kt(s.duration)}</span></span><span>Pick a phrase</span></button>`).join("")}
        <p class="soft" style="margin-top:12px">CD rips and Bandcamp downloads work well. Files stay on this device.${qa?"":" Storage is blocked here, so nothing will be kept after you close this page."}</p>
      </div>
    </section></div>${En()}</div>`}function Ln(t,e){const a=document.createElement("input");a.type="file",a.accept=t,a.onchange=()=>a.files?.[0]&&e(a.files[0]),a.click()}async function ps(t,scan=false){G("Reading the recording…");try{const e=await mn(t),a={id:Tn(),title:t.name.replace(/\.[^.]+$/,""),duration:e.duration};await $t("audio",{id:a.id,file:new Blob([await t.arrayBuffer()],{type:t.type})}),await $t("songs",a),J.push(a),U={song:a,buffer:e,peaks:$a(e)},await fn(a.id);if(scan&&U?.song.id===a.id)await findMusic(false,true)}catch(e){G(e instanceof DOMException&&e.name==="QuotaExceededError"?"There is no room left on this device for that recording.":"This device can’t open that file. Try MP3, M4A, WAV or FLAC. Protected Apple Music tracks won’t open.")}}const Be=()=>M.progress.keys[nt].shift,la=()=>U.song.id+(U.song.recipe?_t:""),Ge=(t=it)=>Xa(t/100,Be());async function Xa(t,e){const{song:a,buffer:n}=U,o=M,r=a.recipe;if(a.notation&&o.start===0&&o.end===a.duration)return acousticPractice(a.notation,t,e);if(!r)return tn(n,la(),o.start,o.end,t,e,!1);return Se(r,await Ae(r),_t,{speed:t,shift:e})}async function Re(t,e=!1,a={}){le(),_t="both";const n=A;H="practice",M=O.find(r=>r.id===t),mt.innerHTML='<p class="boot">Opening the recording…</p>',await new Promise(r=>setTimeout(r,20));try{await Cn(M.songId)}catch{return n!==A?void 0:(G(Vt(M)?.recipe?"That lick needs a connection the first time it plays.":"That recording is missing from this device. Open it again to practise this lick."),dt())}if(U.song.recipe&&await ms(M,U.song.recipe),n!==A)return;const o=M.progress.keys.findIndex(r=>!r.done);nt=a.keyIndex??(M.progress.keys[0].done&&o>0?o:0),ot=a.ear??(!M.lead&&!Ya.has(M.id+Pt())),it=a.tempo??(ot?v.earSpeed:M.progress.keys[nt].tempo),ke=(await ve("takes")).filter(r=>r.lickId===M.id).sort((r,s)=>s.at-r.at)[0]??null,n===A&&(Ct(),e?St():Ge())}const Qa=t=>{const[,e,a]=/^(b?\d)(.*)$/.exec(t),[,n,o]=/^(m(?!aj)|)(.*)$/.exec(a);return[e+n,o]};function Za(t,e=0,a=!1){const n=oe(t.key),o=yn(n??{tonic:0,minor:!1},e);return Me(t.chart).bars.slice(0,t.bars.length).flatMap((r,s)=>{const i=Bo(r);return r.map((l,c)=>{const u=Ca(l,e);return{bar:s,at:i[c],name:vn(u,o),number:n&&a?Qa(Ea(u,o,v.minor)):void 0}})})}async function ms(t,e){const a=await Ae(e),n=ja(e,a);t.chart!==n&&t.chart===n.replace(/:[\d.]+/g,"")&&await Yt({...t,chart:n})}function bs(t,e){const a=oe(t.key),{bars:n}=Me(t.chart);if(!n.length)return"";const o=a??{tonic:0,minor:!1},r=yn(o,e);return`<div class="chords">${t.bars.map((s,i)=>`<div data-bar="${i}">${(n[i]??[]).map(l=>{const c=Ca(l,e),u=Ea(c,r,v.minor),[d,f]=Qa(u);return`<span><span class="big">${C(vn(c,r))}</span>${a?`<span class="nash">${d}${f?`<sup>${C(f)}</sup>`:""}</span>`:""}</span>`}).join("")}</div>`).join("")}</div>`}function Ct(){const t=M,e=t.progress.keys[nt];wt?.destroy(),wt=null,Y.forEach(n=>n.destroy()),mt.innerHTML=`<div class="practice ${oo(t)}">
    <header class="bar">
      <button class="plain" data-act="today" aria-label="Back to today">‹ Today</button>
      <span class="title">${C(t.name)}</span>
      <div class="seg" role="group" aria-label="Key">${t.progress.keys.map((n,o)=>`<button data-act="key" data-i="${o}" aria-pressed="${o===nt}">${C(je(t,n.shift))}${n.done?" ✓":""}</button>`).join("")}</div>
      <div class="seg" role="group" aria-label="View"><button data-act="ear" aria-pressed="${ot}">By ear</button><button data-act="reveal" aria-pressed="${!ot}">Tab${rt("T")}</button></div>
      <button class="plain icon ${t.shelf==="favourite"?"on":""}" data-act="fav" aria-label="Favorite" aria-pressed="${t.shelf==="favourite"}">${ft.star}</button><button class="plain" data-act="edit">Edit</button><button class="plain" data-act="next">Next${fe("next")||" ›"}</button><button class="plain help" data-act="shortcuts">All keys${rt("?")}</button>
    </header>
    ${(ot||!t.tab)&&bs(t,e.shift)||"<div></div>"}
    <section class="sheet" id="sheet">${ot?`<div class="ear"><p class="big">${C(je(t,e.shift))}</p><p>Find it by ear first, then check yourself.</p><button data-act="reveal">Show the tab</button></div>`:'<div id="tab"></div><div id="head"></div>'}</section>
    <div aria-hidden="true" style="height:0"></div>
    <footer class="deck">
      <div class="hand"><button class="play" data-act="play"><span id="play">Play</span>${rt("Space")}</button><button data-act="loop">Restart${fe("loop")}</button><button data-act="slower">−10%${rt("⇧↓")}</button></div>
      <div class="meter">
        <div class="speed"><button data-act="nudge" data-by="-1" aria-label="1% slower">−</button><span class="big" id="speed"></span><button data-act="nudge" data-by="1" aria-label="1% faster">+</button></div>
        <div class="pips" id="pips"></div>
        <div class="ab" id="ab"></div>
      </div>
      <div class="hand"><button data-act="miss">Miss${fe("miss")}</button><button class="clean" data-act="clean">Clean${fe("clean")}</button><button class="rec" data-act="record"><span id="rec">Record</span>${fe("record")}</button></div>
    </footer></div>`;Y=[new TabClock()],lt(),ot||gs()}function lt(){if(H!=="practice")return;const t=M.progress.keys[nt];T("#speed").textContent=it+"%",T("#pips").innerHTML=Array.from({length:tt.cleanReps},(n,o)=>`<i class="${o<t.streak?"on":""}"></i>`).join("")+`<span>${t.done?"This key is done":it===t.tempo?`clean at ${t.tempo}%`:`Goal is ${t.tempo}%. <button data-act="goal">Go there</button>`}</span>`,T("#play").textContent=_()&&!Z&&W==="no"?"Stop":"Play";const e=T("#rec");e.textContent=W==="no"?"Record":"Stop",e.parentElement.classList.toggle("on",W==="yes");const a=!U.song.recipe||!Va||W!=="no"?"":`<div class="seg" role="group" aria-label="What plays">${["both","band","lead"].map(n=>`<button data-act="mix" data-m="${n}" aria-pressed="${_t===n}">${{both:"Band and lead",band:"Band",lead:"Lead"}[n]}</button>`).join("")}</div>`;T("#ab").innerHTML=(a?controls(null):"")+a+(W==="yes"?"<span>Recording. Play along now.</span>":ke?["original","mine","both"].map(n=>`<button data-act="hear" data-w="${n}" aria-pressed="${Z===n}">${{original:"Original",mine:"My take",both:"Back to back"}[n]}</button>`).join(""):"")}function to(){const t=document.createElement("i");t.style.color="var(--soft)",document.body.append(t);const e={ink:getComputedStyle(document.body).color,soft:getComputedStyle(t).color};return t.remove(),e}async function gs(){const t=T("#tab"),e=A,a=M,n=nt;if(a.lead&&!a.tab){t.innerHTML=takeTab(a,Be());return}if(!a.tab){t.innerHTML='<div class="ear"><p>This lick has no tab yet. The chords and your ears will do, or add a Guitar Pro or MusicXML file.</p><button data-act="add-tab">Add a tab file</button></div>';return}try{await document.fonts.ready;const o=await _a(t,a,Be(),to(),Za(a,Be(),!0));if(e!==A||!t.isConnected||n!==nt)return o?.destroy();wt=o}catch(o){console.error(o),t.isConnected&&(t.innerHTML='<div class="ear"><p>The tab couldn’t be drawn. Try another file from Edit.</p></div>')}}let Lt=0;async function St(t=0){if(!M||W!=="no")return;const e=A,a=++Lt;await vt();const n=await Ge();e!==A||a!==Lt||W!=="no"||(Z=null,Et(n,{loop:!0,from:t*n.duration}),lt())}async function Nt(t){if(it=Math.min(110,Math.max(30,Math.round(t))),lt(),!_()||Z||W!=="no")return;const e=A,a=it;await Ge(),e===A&&a===it&&_()&&!Z&&await St(ne())}const ca={faster:"Three clean. Up 3%.",slower:"Down 5%. Take your time.",keyDone:"This key is done.",mastered:"Mastered in three keys.",rep:""};async function da(t){const e=M,{progress:a,event:n}=To(e.progress,nt,t,Pt());M={...e,progress:a,shelf:e.shelf==="later"?void 0:e.shelf},await Yt(M),ca[n]&&G(ca[n]);const o=a.keys[nt].tempo;n==="faster"||n==="slower"?await Nt(o):lt(),(n==="keyDone"||n==="mastered")&&Ct()}async function ys(){if(W!=="no"){Qt=!0;return}const t=A,e=M,a=it,n=Be();Lt++,ut(),Z=null,W="starting",Qt=!1,lt();try{await vt();const o=await Ge(),r=await xo();if(t!==A||Qt){r.getTracks().forEach(c=>c.stop());return}W="yes",lt();const s=await So(r,o,v.recordOverTrack,()=>Qt);if(!s)return;const i=(await ve("takes")).filter(c=>c.lickId===e.id).sort((c,u)=>u.at-c.at).slice(2);await Promise.all(i.map(c=>Tt("takes",c.id)));const l={id:Tn(),lickId:e.id,at:Date.now(),tempo:a,shift:n,...s};if(await $t("takes",l),t!==A)return;ke=l,W="no",await eo("both")}catch(o){const r=o instanceof DOMException?o.name:"";G(r==="NotAllowedError"?"The microphone isn’t allowed here. Allow it in Safari, then try again.":r==="NotFoundError"?"No microphone was found.":"The recording didn’t work. Try once more.")}finally{W="no",t===A&&lt()}}async function eo(t){if(!ke||W!=="no")return;if(Z===t)return ut(),Z=null,lt();const e=A,a=ke,n=++Lt;await vt();const o=await Xa(a.tempo/100,a.shift);if(e!==A||n!==Lt)return;const r=wa([a.samples],a.rate),s=Math.min(8,Yn(o)/Math.max(1e-4,Yn(r))),i=()=>{Z=null,e===A&&lt()},l=()=>{Et(r,{gain:s,ended:i})};Z=t,t==="mine"?l():Et(o,{ended:t==="both"?l:i}),lt()}function ws(){if(j)return void On();const t=Ue().filter(n=>n.id!==M?.id),e=O.findIndex(n=>n.id===M?.id),a=t[0]??O[(e+1)%O.length];a&&Re(a.id,_())}let I=[],Zt=null,zt=!1,yt=[],Ht=[];const rn=window.top===window,Dt=[{id:"takes",name:"Shape a lick"},{id:"you",name:"Exercises"},{id:"double",name:"Double stops",only:["skill:sixths","skill:thirds","skill:double-stops"]},{id:"fast",name:"Fast",only:["skill:speed"]},{id:"bends",name:"Bends",only:["bends"]},{id:"minor",name:"Minor",only:["minor"]},{id:"long",name:"Longer",only:["length:long"]},{id:"video",name:"Videos",only:["video"]}];let at=Dt.find(m=>m.id==="you");function ln(){const t=studioRatings.taste();return yt.slice(0,4).forEach((e,a)=>{for(const n in e.weights)t[n]=(t[n]??0)+e.weights[n]*.6**a}),t}const cn=t=>["any","video",t.instrument==="guitar"?"voice:electric":`voice:${t.instrument}`,`length:${t.level||"solo"}`,...t.skills.map(e=>`skill:${e}`),...t.skills.some(e=>["sixths","thirds","double-stops"].includes(e))?["double-stops"]:[]];function Pn(t,e){const a=Se(t,e);a.catch(()=>{});const n=Ie(t,e)?.octave,o=$n(t,e),r=o.find(s=>s.strength>=1&&at.only?.includes(`skill:${s.skill}`))??o[0];return{kind:"lick",id:se(t),recipe:t,pack:e,...ds(t,e,r.skill),features:Fa(t,e),tip:r.tip+(n?` The tab sits ${n===-1?"an octave":"two octaves"} below the violin.`:""),audio:a}}const Fn=t=>({kind:"video",id:t.id,video:t,features:cn(t)}),vs=async()=>{const t=await xe();return go.flatMap(e=>{if(typeof e=="string"){const n=Ht.find(o=>o.id===e);return n?[{id:n.id,make:()=>Fn(n)}]:[]}const a=t.find(n=>n.id===e.pack);return a?[{id:se(e),make:()=>Pn(e,a)}]:[]})},ua=Date.now(),fa=new Set;async function no(){const t=at.id,[e,a]=await ks(),n=a==="taste"?yt.slice(0,4).find(o=>Sn(e.features,o.weights)):void 0;return e.told={pick:t,dealt:n?"request":a,request:n?.id,full:0,slow:0},e}async function ks(){if(at.id==="takes")return [nextTake(),"recording"];const t=at.only,e=new Set(I.map(c=>c.id));if(at.id==="you"&&!studioRatings.hasRatings()&&!yt.some(c=>c.at>ua)){const c=(await vs()).find(u=>!v.seen.includes(u.id)&&!e.has(u.id));if(c)return[c.make(),"opening"]}const a=at.id==="you"&&yt[0]?.at>ua&&!fa.has(yt[0].id)?yt[0]:void 0;a&&fa.add(a.id);const n=a?[]:Ht.filter(c=>!studioRatings.seen(c.id)&&!v.videos[c.id]&&!e.has(c.id)&&(!t||cn(c).some(u=>t.includes(u))));if(n.length&&at.id==="video"){const c=ln(),u=n.map(d=>({v:d,s:ze(cn(d),c)+Math.random()*3+(d.tab?1.5:0)+(d.instrument==="violin"?.7:0)})).sort((d,f)=>f.s-d.s);return[Fn(u[0].v),"taste"]}const o=await xe(),r=new Set([...v.seen,...studioRatings.exercises(),...e,...J.flatMap(c=>c.recipe?[se(c.recipe)]:[])]),s=[...dn,...I.map(c=>c.features.find(u=>u.startsWith("skill:"))??"")],i=!a&&Math.random()<.2,l=Fe(o,ln(),r,{explore:i,asked:a?.weights,recent:s,only:at.id==="video"?void 0:t});return[Pn(l,o.find(c=>c.id===l.pack)),i?"surprise":"taste"]}let dn=[];const ha={bends:"bends",spacious:"space",busy:"busy lines","double-stops":"double stops",high:"high notes",low:"low notes",minor:"minor keys",major:"major keys",slow:"slow tempos","voice:electric":"electric guitar","voice:acoustic":"acoustic guitar","voice:violin":"violin","skill:ear":"learning by ear","skill:sixths":"sixths","skill:thirds":"thirds","skill:leaps":"wide leaps","skill:arpeggio":"broken chords","skill:speed":"fast playing","skill:chromatic":"the notes in between","skill:voicings":"chord voicings","skill:changes":"playing the changes"};function $s(t){if(t.recorded)return t.label;if(at.only)return at.name;const e=yt.find(n=>Sn(t.features,n.weights));if(e)return`You asked for ${e.text}`;const a=t.features.filter(n=>ha[n]&&(v.taste[n]??0)>.3).sort((n,o)=>v.taste[o]-v.taste[n])[0];return a?`Because you like ${ha[a]}`:"Something new"}const ao={sixths:"teal",thirds:"teal","double-stops":"teal",voicings:"teal",bends:"red",speed:"red",leaps:"red",space:"blue",melody:"blue",ear:"plum",changes:"brown",chromatic:"brown",arpeggio:"plum",position:"blue"},Ms=t=>ao[t.features.find(e=>e.startsWith("skill:"))?.slice(6)??""]??"red",oo=t=>ao[Object.keys(Pe).find(e=>t.name.startsWith(Pe[e]))??""]??"red",Xt=(t,e=!1)=>`<svg viewBox="0 0 24 24" aria-hidden="true" fill="${e?"currentColor":"none"}" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="${t}"/></svg>`,ft={pass:Xt("M6 6l12 12M18 6L6 18"),like:Xt("M12 20S4 15 4 9.2A4.2 4.2 0 0 1 12 7a4.2 4.2 0 0 1 8 2.2C20 15 12 20 12 20z",!0),star:Xt("M12 3.5l2.6 5.4 5.9.8-4.3 4.1 1 5.9L12 16.9l-5.2 2.8 1-5.9L3.5 9.700l5.9-.8z",!0),later:Xt("M12 7.500V12l3 2M12 3.500a8.5 8.5 0 1 1 0 17 8.5 8.5 0 0 1 0-17z"),play:Xt("M8 5.500l11 6.5-11 6.500z",!0),stop:Xt("M7 7h10v10H7z",!0)};async function ae(){le(),H="discover";const t=A;mt.innerHTML=`<div class="page"><section class="deal">
      <div class="topline"><div class="picks" role="group" aria-label="What to deal"><button data-act="piano">Piano &amp; guitar</button>${Dt.map(e=>`<button data-act="mood" data-id="${e.id}" aria-pressed="${e===at}">${e.name}</button>`).join("")}</div>
      <div id="tone-slot"></div></div><div class="table"><p class="boot">Finding you something good…</p></div>
      <div class="choose">
        <button data-act="later" class="small">${ft.later}<span>Later${rt("↑")}</span></button>
        <button data-act="pass">${ft.pass}<span>Pass${rt("←")}</span></button>
        <button data-act="like">${ft.like}<span>Keep${rt("→")}</span></button>
        <button data-act="favourite" class="small star">${ft.star}<span>Favorite${rt("F")}</span></button>
      </div></section>${En()}</div>`,T(".picks [aria-pressed=true]").scrollIntoView({block:"nearest",inline:"center"}),await jn(t)}async function jn(t=A){try{if(!I.length){const e=await no();if(t!==A)return;I.length||I.push(e)}}catch{t===A&&(T(".table").innerHTML='<div class="ear"><p>Discover needs a connection the first time.</p><button data-act="discover">Try again</button></div>');return}t===A&&(Ss(),zt&&I[0].kind==="lick"?await Nn():I.length<2&&so())}const so=()=>{const t=at;if(t.id==="takes")return;no().then(e=>t===at&&I.length<2&&!I.some(a=>a.id===e.id)&&I.push(e)).catch(()=>{})},ro={electric:"Electric guitar",acoustic:"Acoustic guitar",guitar:"Fingerstyle guitar",violin:"Violin",steel:"Pedal steel",other:"Video"};function xs(t){const e=t.song.duration,a=[...t.lick.bars,1].map(o=>o*e);return{notes:re(t.recipe,t.pack).flatMap((o,r)=>{const s=(a[r+1]-a[r])/16;return o.map(i=>({at:a[r]+i[0]*s,long:Math.max(.5,i[3])*s,pitch:Le[i[1]]+i[2],bend:i[4]}))}),duration:e,bars:t.lick.bars.map(o=>o*e)}}function Ss(){if(I[0]?.recorded)return dealRecording(I[0]);if(I[0]?.kind==="lick")return studyCard(I[0]);const t=I[0],[e,a,n]=t.kind==="video"?[t.video.title,`${t.video.player} · ${t.video.instrument==="guitar"?"Guitar":ro[t.video.instrument]??"Video"}`,t.video.why]:[t.lick.name,`${t.pack.name} · ${Math.round(t.song.duration)} seconds`,t.tip],o=t.kind==="video"?Math.floor(v.marks[t.id]??t.video.start):0,r=t.kind==="lick"?`<div class="media" id="media"><div class="art" id="wave"></div><button class="tap" data-act="replay" id="card-play" aria-label="Play">${ft.play}</button><button class="rate" data-act="slow" aria-pressed="${qt<1}">Slow${rt("S")}</button></div>`:rn?`<div class="media video"><iframe id="tube" title="${C(t.video.title)}" src="https://www.youtube.com/embed/${t.video.video}?playsinline=1&rel=0&enablejsapi=1&start=${o}&origin=${encodeURIComponent(location.origin)}" allow="autoplay; encrypted-media; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe></div>`:`<div class="media">${es(t.video.instrument)}<a class="tap wide" target="_blank" rel="noopener" href="https://www.youtube.com/watch?v=${t.video.video}${o?`&t=${o}s`:""}">${ft.play}<span>Watch on YouTube</span></a></div>`,s=t.kind!=="video"?"":[t.video.tab?`<a target="_blank" rel="noopener" href="${C(t.video.tab.url)}">${t.video.tab.kind==="guitar tab"?"Open the guitar tab":"Open the notation"}</a>`:"",t.video.slow?'<button data-act="slow-video" aria-pressed="false">Slow version</button>':"",rn?`<button data-act="mark-video" class="mark">${v.marks[t.id]?`Starts at ${Kt(v.marks[t.id])}`:"Start here next time"}</button>`:"",t.video.tab?.note?`<p>${C(t.video.tab.note)}</p>`:""].join(""),i=t.kind==="video"?s&&`<div class="links">${s}</div>`:t.lick.tab?'<div id="tab"></div><div id="head"></div>':"";T("#tone-slot").innerHTML=t.kind==="lick"?controls(t):"",T(".table").innerHTML=`<article class="card ${Ms(t)}" id="card" data-id="${C(t.id)}">
      ${r}
      <div class="about"><p class="why">${C($s(t))}</p><h1>${C(e)}</h1><p class="who">${C(a)}</p><p class="tip">${C(n)}</p></div>
      ${i?`<div class="notes ${t.kind==="video"?"few":""}">${i}</div>`:""}
      <b class="stamp yes">Keep</b><b class="stamp no">Pass</b><b class="stamp up">Later</b>
    </article>`,Y.forEach(l=>l.destroy()),Y=[],Zt?.destroy(),Zt=t.kind==="lick"?new Zo(T("#wave"),xs(t)):null,un=ka(),t.kind==="video"&&(Es(),document.querySelector(".card a.tap")?.addEventListener("click",()=>{t.told&&(t.told.opened=!0)})),t.kind==="lick"&&t.lick.tab&&As(t),Ps(T("#card")),Bn()}function Bn(){const t=document.getElementById("card-play");if(!t)return;const e=_();t.innerHTML=e?ft.stop:ft.play,t.setAttribute("aria-label",e?"Stop":"Play"),t.classList.toggle("on",e)}async function As(t){const e=A,a=T("#tab");a.style.setProperty("--staff",Math.max(640,t.lick.bars.length*220)+"px");wt?.destroy(),wt=null;try{const n=await _a(a,t.lick,0,to(),Za(t.lick));if(e!==A||I[0]!==t||!a.isConnected)return n?.destroy();wt=n}catch(n){console.error(n)}}let qt=1,un=0;function Rn(){const t=ka(),e=I[0]?.told;e&&(e[qt<1?"slow":"full"]+=t-un),un=t}async function Ts(){return Rn(),qt=qt<1?1:.65,T(".rate").setAttribute("aria-pressed",String(qt<1)),zt=!0,Nn(_()?ne():0)}function Cs(t){const e=I[0],a=document.getElementById("tube");if(e?.kind!=="video"||!e.video.slow)return;if(!a)return void window.open(`https://www.youtube.com/watch?v=${e.video.slow}`,"_blank","noopener");const n=t.getAttribute("aria-pressed")!=="true";t.setAttribute("aria-pressed",String(n)),a.src=a.src.replace(/embed\/[\w-]{11}/,`embed/${n?e.video.slow:e.video.video}`)}let Je=0;async function Nn(t=0){const e=I[0],a=A,n=++Lt;if(e?.kind!=="lick")return;await vt();let o;try{o=await(e.recorded?playTake(e,qt):studyLoop(e,qt))}catch{return a!==A||I[0]!==e?void 0:(I.shift(),++Je<3?jn(a):(Je=0,G("The music isn’t loading. Check your connection.")))}a!==A||I[0]!==e||n!==Lt||(Je=0,Et(o,{loop:!0,from:t*o.duration}),Bn(),I.length<2&&so())}let ge=0,ye=!1;function Es(){ge=0,ye=!1;const t=document.getElementById("tube");t?.addEventListener("load",()=>t.contentWindow?.postMessage(JSON.stringify({event:"listening",id:"tube"}),"https://www.youtube.com"))}window.addEventListener("message",t=>{if(!(t.origin!=="https://www.youtube.com"||typeof t.data!="string"))try{const e=JSON.parse(t.data)?.info;typeof e?.currentTime=="number"&&(ge=e.currentTime),typeof e?.playerState=="number"&&(ye=e.playerState===1||e.playerState===3)}catch{}});function Ls(t){const e=I[0];if(e?.kind==="video"){if(ge<1)return G("Play the video to the good part first.");v.marks={...v.marks,[e.id]:Math.floor(ge)},ie(),t.textContent=`Starts at ${Kt(ge)}`}}const io=t=>t.recorded?{source:t.song.title,teaches:t.tip,start:t.lick.start}:t.kind==="video"?{source:t.video.title,player:t.video.player,teaches:t.video.why,video:`https://www.youtube.com/watch?v=${t.video.video}`}:{source:t.pack.name,player:ro[t.recipe.voice],teaches:t.tip,chords:t.lick.chart.replace(/:[\d.]+/g,""),bars:t.recipe.parts.map(e=>`player ${e.player+1}, bars ${e.bar+1} to ${e.bar+e.bars}`).join("; ")};let Xe=!1;async function pe(t){const e=I[0];if(e?.recorded)return chooseTake(t);if(!e||Xe||H!=="discover"||!document.getElementById("card"))return;Xe=!0,zt=!0,Rn();const a=A;studioRatings.exercise(e,t);v.seen=[...v.seen.filter(s=>s!==e.id),e.id].slice(-600),dn=[...dn,e.features.find(s=>s.startsWith("skill:"))??""].slice(-3);const n=t==="favourite"||t==="later"?t:void 0;if(e.kind==="video"){const{[e.id]:s,...i}=v.videos;v.videos=t==="pass"?i:{...i,[e.id]:n??"kept"}}ie();const o=e.told;Ia({where:"discover",pick:o?.pick,dealt:o?.dealt,request:o?.request,slow:qt<1,...e.kind==="video"?{opened:!!o?.opened}:{played:{full:Math.round(o?.full??0),slow:Math.round(o?.slow??0)}},id:e.id,title:e.kind==="video"?`${e.video.title}, ${e.video.player}`:e.lick.name,verdict:t,features:e.features,at:Date.now(),about:io(e)}),ut();const r=T("#card");if(r.style.transition="transform .24s ease-in, opacity .24s",r.style.transform=t==="later"?"translateY(-110%)":t==="favourite"?"translate(30%, 90%) scale(.2)":`translateX(${t==="pass"?"-":""}120%) rotate(${t==="pass"?-12:12}deg)`,r.style.opacity="0",t!=="pass"&&e.kind==="lick"&&await us(e.song,{...e.lick,shelf:n}),await new Promise(s=>setTimeout(s,210)),Xe=!1,I.shift(),a===A){if((t==="like"||t==="favourite")&&j?.step.kind==="discover"&&++j.kept>=j.step.keep)return On();await jn(a)}}function Ps(t){let e=null,a=0,n=0;t.onpointerdown=o=>{o.target.closest(".notes button, .rate, a")||(e={x:o.clientX,y:o.clientY},t.setPointerCapture(o.pointerId),t.style.transition="none")},t.onpointermove=o=>{if(!e)return;a=o.clientX-e.x,n=Math.min(0,o.clientY-e.y);const r=-n>Math.abs(a);t.style.transform=r?`translateY(${n}px)`:`translateX(${a}px) rotate(${a/40}deg)`,t.style.setProperty("--yes",String(r?0:Math.max(0,a/110))),t.style.setProperty("--no",String(r?0:Math.max(0,-a/110))),t.style.setProperty("--up",String(r?Math.max(0,-n/110):0))},t.onpointerup=t.onpointercancel=o=>{if(!e)return;e=null;const r=o.type==="pointerup"?-n>110&&-n>Math.abs(a)?"later":a>90?"like":a<-90?"pass":null:null,s=Math.abs(a)<6&&Math.abs(n)<6&&o.type==="pointerup";if(a=n=0,r)return void pe(r).catch(console.error);t.style.transition="transform .2s",t.style.transform="";for(const i of["--yes","--no","--up"])t.style.setProperty(i,"0");s&&Un("replay",mt)}}async function Fs(t){const e=Ht.find(a=>a.id===t);return e?(I=[Fn(e),...I.filter(a=>a.id!==t)].slice(0,2),ae()):G("That video is no longer in the list.")}const lo={id:"built-in",name:"Twelve good minutes",steps:[{kind:"timer",label:"Warm up over the band",minutes:3,note:"Long notes and slow bends. Leave space."},{kind:"licks",label:"Two licks, by ear first",count:2,ear:!0,minutes:3},{kind:"licks",label:"One lick in a new key",count:1,key:"new",minutes:2},{kind:"discover",label:"Find one to keep",keep:1}]};let Dn=[],j=null;const js=t=>t.kind==="timer"?`${t.minutes} min`:t.kind==="discover"?`Keep ${t.keep}`:[`${t.count} lick${t.count>1?"s":""}`,t.tempo&&`${t.tempo}%`,t.minutes&&`${t.minutes} min each`].filter(Boolean).join(", ");function co(){le(),H="routines";const t=[...Dn.sort((e,a)=>(a.at??0)-(e.at??0)),lo];mt.innerHTML=`<div class="page"><section class="routines"><h1>Routines</h1>
    <p class="soft">${Ra()?"Describe a routine in your project chat, and it shows up here.":"Routines you describe in your project chat show up soon after, once you reopen the app."}</p>
    ${t.map(e=>`<article><div class="head"><h2>${C(e.name)}</h2><button class="main" data-act="run" data-id="${C(e.id)}">Start</button></div>
      <ol>${e.steps.map(a=>`<li><span>${C(a.label)}</span><span class="soft">${C(js(a))}</span></li>`).join("")}</ol></article>`).join("")}
    </section>${En()}</div>`}function Bs(t){const e=[...Dn,lo].find(a=>a.id===t);if(e)return zt=!0,j={routine:e,i:-1,step:e.steps[0],licks:[],done:0,until:null,kept:0},In()}function Ot(){j=null,We()}async function On(){if(j)return j.done++,j.step.kind==="licks"&&j.done<j.licks.length?uo():In()}async function In(){if(!j)return;if(j.i++,j.i>=j.routine.steps.length)return Ot(),dt(),G("Routine done. Good work.");const t=j.step=j.routine.steps[j.i];if(Object.assign(j,{done:0,kept:0,until:null,licks:[]}),t.kind==="timer")return j.until=Date.now()+t.minutes*6e4,Rs(t);if(t.kind==="discover")return We(),ae();const e=new Set,a=[...Ue(),...O.slice().sort((n,o)=>(n.progress.last??"").localeCompare(o.progress.last??""))];return j.licks=a.filter(n=>!e.has(n.id)&&e.add(n.id)).slice(0,t.count),j.licks.length?uo():(G("Keep a lick in Discover first."),Ot(),ae())}function uo(){const t=j.step,e=O.find(n=>n.id===j.licks[j.done].id);if(t.kind!=="licks"||!e)return In();j.until=t.minutes?Date.now()+t.minutes*6e4:null,We();const a=e.progress.keys.findIndex(n=>n.shift!==0&&!n.done);return Re(e.id,!1,{tempo:t.tempo,keyIndex:t.key==="new"?a>0?a:1:void 0,ear:t.ear??!1})}function Rs(t){le(),H="timer",mt.innerHTML=`<div class="ear full"><h1>${C(t.label)}</h1><p class="big" id="clock"></p>${t.note?`<p>${C(t.note)}</p>`:""}<div class="tags"><button data-act="jam" id="jam">Play a band loop</button><button class="main" data-act="advance">Next step</button></div></div>`,We()}async function Ns(){if(_()){ut(),T("#jam").textContent="Play a band loop";return}const t=A;await vt();const e=await xe(),a=new Set(e.map(i=>i.id)),n=Ue().concat(O).find(i=>a.has(Vt(i)?.recipe?.pack??"")),o=n?Vt(n).recipe:Fe(e,ln(),new Set),r=await Ae(o),s=await Se(o,r,"band");t===A&&(Et(s,{loop:!0}),T("#jam").textContent=`Stop, ${r.key} at ${r.tempo} bpm`)}function We(){const t=T("#run");t.hidden=!j,j&&(t.innerHTML=`<span><strong>${C(j.step.label)}</strong> Step ${j.i+1} of ${j.routine.steps.length}</span><span class="num" id="left"></span><button data-act="advance">Next</button><button data-act="end-run">End</button>`)}let g,zn,$e=0,st=null;const fo=t=>Array.from({length:t},(e,a)=>a/t);async function fn(t,e){le();const a=A;H="edit",mt.innerHTML='<p class="boot">Opening the recording…</p>',await new Promise(l=>setTimeout(l,20));try{await Cn(t)}catch{a===A&&(G("That recording is missing from this device."),dt());return}if(a!==A)return;const{song:n,peaks:o}=U,r=Math.min(8,n.duration);g=e?structuredClone(e):{id:Tn(),songId:t,name:"",start:0,end:r,key:"",chart:"",bars:fo(4),tags:[],progress:Sa(Pt(),La)},st=null;const s=!e;mt.innerHTML=`<div class="edit">
    <header class="bar"><button class="plain" data-act="${s?"today":"practise"}" data-id="${g.id}">‹ ${s?"Today":"Practice"}</button><h2 style="flex:1">${C(n.title)}</h2>
      ${s?'<button class="plain" data-act="delete-song">Delete recording</button>':'<button class="plain" data-act="delete-lick">Delete lick</button>'}<button class="main" data-act="save-lick">Save lick</button></header>
    <div><div class="wave" id="whole"></div><div class="wave zoom" id="zoom"></div>
      <div class="tools"><button class="main" data-act="edit-song" id="edit-song">Play song</button><button data-act="edit-loop" id="edit-loop">Loop phrase</button><button data-act="mark" data-end="0">Start here</button><button data-act="mark" data-end="1">End here</button><button data-act="tap" id="tap">Tap bar lines</button><span class="soft" id="where" style="align-self:center"></span></div></div>
    ${!e&&!n.recipe&&!n.recording&&!n.notation?'<div class="find-music"><button class="main" data-act="useselection">Tab this selection</button><button data-act="findphrases">Find phrases</button><small>Analyze up to five minutes from the start marker. Tab works best on a single clear melody.</small></div>':""}<form class="form" id="form">
      <label class="w6">Name<input id="f-name" value="${C(g.name)}" placeholder="First phrase of the outro" autocomplete="off"></label>
      <label class="w3">Bars<select id="f-bars">${[1,2,3,4,5,6,7,8].map(l=>`<option ${l===g.bars.length?"selected":""}>${l}</option>`).join("")}</select></label>
      <label class="w3">Key<select id="f-key"><option value="">Not sure</option>${cs.map(l=>`<option ${l===g.key?"selected":""}>${l}</option>`).join("")}</select></label>
      <label class="w8">Chords<input id="f-chart" value="${C(g.chart)}" placeholder="Bm | G A | D | A7" autocomplete="off" autocapitalize="off" spellcheck="false"><small id="chart-note">One bar between each line. Nashville numbers appear when you choose a key.</small></label>
      <div class="w4 field">Tab<button type="button" data-act="add-tab" id="tab-name"></button><small id="tab-note"></small></div>
      ${[1,2].map(l=>`<label class="w3">Also learn in<select id="f-key${l}">${Array.from({length:11},(c,u)=>u-5).filter(Boolean).map(c=>`<option value="${c}" ${c===g.progress.keys[l].shift?"selected":""}></option>`).join("")}</select></label>`).join("")}
      <label class="w6" id="first-bar" hidden>Phrase starts at tab bar<input id="f-first" type="number" min="1" value="${g.tab?.firstBar??1}"></label>
      <div class="w12 field">Technique<div class="tags">${ls.map(l=>`<button type="button" data-act="tag" aria-pressed="${g.tags.includes(l)}">${l}</button>`).join("")}</div></div>
    </form></div>`;const i={peaks:o,duration:n.duration,phrase:[g.start,g.end]};ho(),Y=[new sn(T("#whole"),{...i,view:[0,n.duration],draw:!0,onPhrase:hn,onTap:Ne}),new sn(T("#zoom"),{...i,view:zn,bars:g.bars,draw:!1,onPhrase:hn,onTap:Ne})],T("#form").addEventListener("input",po),T("#form").addEventListener("submit",l=>l.preventDefault()),ht()}function ho(){const t=Math.max(1,(g.end-g.start)*.3),e=U.song.duration;zn=[Math.max(0,g.start-t),Math.min(e,g.end+t)]}function hn([t,e],a){g.start=t,g.end=e,a&&(ho(),ct&&Hn()),Y[0].set({phrase:[t,e]}),Y[1].set({phrase:[t,e],view:zn}),ht()}function po(){const t=e=>T(e).value;g.name=t("#f-name"),g.key=t("#f-key"),g.chart=t("#f-chart"),+t("#f-bars")!==g.bars.length&&(g.bars=fo(+t("#f-bars")),st=null),[1,2].forEach(e=>{g.progress=Ao(g.progress,e,+t("#f-key"+e))}),g.tab&&(g.tab.firstBar=Math.max(1,Math.round(+t("#f-first"))||1)),Y[1].set({bars:g.bars}),ht()}function ht(){const{bad:t,bars:e}=Me(g.chart),a=T("#chart-note");a.textContent=t.length?`Can’t read ${t.join(", ")}`:e.length&&e.length!==g.bars.length?`${e.length} bar${e.length>1?"s":""} of chords for ${g.bars.length} bars of music`:"One bar between each line. Nashville numbers appear when you choose a key.",a.classList.toggle("bad",t.length>0),T("#where").textContent=`${Kt(g.start)} to ${Kt(g.end)}, ${(g.end-g.start).toFixed(1)} seconds`,T("#tab-name").textContent=g.tab?g.tab.name:"Add a tab file",T("#tab-note").textContent=g.tab?"Tap to replace it":"Guitar Pro or MusicXML",T("#first-bar").hidden=!g.tab,T("#edit-song").textContent=_()&&!ct?"Stop":"Play song",T("#edit-loop").textContent=_()&&ct?"Stop":"Loop phrase",T("#tap").textContent=st?`Tap bar ${st.length+1}`:"Tap bar lines",[1,2].forEach(n=>{const o=T("#f-key"+n);o.value=String(g.progress.keys[n].shift);for(const r of o.options){const s=+r.value,i=je(g,s);r.textContent=g.key?`${i} (${s>0?"+":""}${s})`:`${i} semitones`}})}let ct=!1;async function Ne(t){const e=A;await vt(),e===A&&(ct=!1,$e=t,Et(U.buffer,{from:t,ended:ht}),ht())}async function Hn(){const t=A;await vt();const e=await tn(U.buffer,U.song.id,g.start,g.end,1,0,!!U.song.recipe);t===A&&(ct=!0,Et(e,{loop:!0}),ht())}async function Ds(){if(g.bars.length<2)return G("Choose two or more bars first.");if(!st)return st=[0],(!_()||!ct)&&await Hn(),G("Tap at the start of bar 2, then each bar after it."),ht();const t=Ut()/(g.end-g.start);t<=st[st.length-1]+.02||(st.push(t),st.length===g.bars.length&&(g.bars=st,st=null,Y[1].set({bars:g.bars}),G("Bar lines set.")),ht())}function Os(){const t=H==="edit"?g:structuredClone(M);Ln(".gp,.gp3,.gp4,.gp5,.gpx,.gp7,.xml,.musicxml,.mxl",async e=>{try{const a=new Uint8Array(await e.arrayBuffer()),n=await rs(a);t.tab={name:e.name,firstBar:1,bytes:a},H==="edit"?(ht(),G(`${n.bars} bars of tab. Choose the bar where your phrase starts.`)):(M=t,await Yt(t),Ct())}catch{G("That file has no tab I can read. Try Guitar Pro or MusicXML.")}})}const mo=[["play","Play or stop"],["loop","Restart the loop"],["slower","10% slower"],["next","Next lick"],["clean","Clean rep"],["miss","Missed rep"],["record","Record a take"]];let ee=null;const qn=t=>t===" "?"Space":t.length===1?t.toUpperCase():t.replace(/([a-z])([A-Z])/g,"$1 $2");async function Is(){const t=await xe(),e=n=>{const o=document.getElementById("download");o&&(o.textContent=n)},a=t.flatMap(n=>[0,...n.shifts??[]].flatMap(o=>["",...n.slow?["slow-"]:[]].flatMap(r=>["lead","backing-0"].map(s=>`${n.id}/${r}${o?`key${o}-`:""}${s}`))));for(const[n,o]of a.entries()){e(`Saving ${n+1} of ${a.length}`);const r=await localFile(`./packs/${o}.mp3`);if(!r.ok)throw new Error(o);await r.arrayBuffer()}e("All saved")}function zs(){const t=a=>v.keys[a]?qn(v.keys[a]):"",e=[["Discover",[["Space","Play or stop"],["→","Keep"],["←","Pass"],["↑","Later"],["F","Favorite"],["Z","Undo in My mix"],["↓","Favorite in My mix"],["S","Slow"],["P","Next kind of lick"]]],["Practice",[["Space","Play or stop"],["← →","Back or on a bar"],["↑ ↓","Speed by 1%"],["⇧ ↑ ↓","Speed by 10%"],["T","Tab or by ear"],["K","Next key"],["B","Band, lead or both"],[t("clean"),"Clean rep"],[t("miss"),"Missed rep"],[t("loop"),"Restart"],[t("record"),"Record a take"],[t("next"),"Next lick"],["F","Favorite"],["Esc","Back to the list"]]],["Anywhere",[["1","Discover"],["2","Practice"],["3","Routines"],["?","Show or hide this list"]]]];X.innerHTML=`<div class="stack shortcuts"><div class="head"><h2>Keys</h2><button data-act="close">Done</button></div>
    <div class="cols">${e.map(([a,n])=>`<section><h3>${a}</h3>${n.filter(([o])=>o).map(([o,r])=>`<p><span>${r}</span><kbd>${C(o)}</kbd></p>`).join("")}</section>`).join("")}</div>
    <div class="tags"><button data-act="settings">Change the practice keys</button></div></div>`,X.open||X.showModal()}function pn(){X.innerHTML=`<div class="stack"><div class="head"><h2>Settings</h2><button data-act="close">Done</button></div>
    <div><strong>Footswitch and keys</strong><p class="soft">Press Set, then press the key or pedal. Connect a pedal over Bluetooth first.</p></div>
    ${mo.map(([t,e])=>`<div class="map"><span>${e}</span><span class="num">${v.keys[t]?C(qn(v.keys[t])):"Not set"}</span><button data-act="learn" data-a="${t}">${ee===t?"Press it now":"Set"}</button></div>`).join("")}
    <label class="map"><span>By-ear speed</span><select id="s-ear" style="width:110px">${[65,70,75].map(t=>`<option value="${t}" ${t===v.earSpeed?"selected":""}>${t}%</option>`).join("")}</select></label>
    <label class="map"><span>In a minor key, call the home chord</span><select id="s-minor" style="width:110px"><option value="sixth">6m</option><option value="one" ${v.minor==="one"?"selected":""}>1m</option></select></label>
    <label class="check"><input type="checkbox" id="s-over" ${v.recordOverTrack?"checked":""}>Play the track while I record (use headphones)</label>
    <div class="tags"><button data-act="backup">Save a backup</button><button data-act="restore">Restore a backup</button></div>
    <p class="soft">A backup holds your licks, tabs and progress. It leaves out recordings and takes.</p>
${rn?'<div class="tags"><button data-act="download" id="download">Save all the music for offline</button></div>':""}
    <details><summary>Who is playing</summary><div class="stack soft"><p>Every lick is played by one guitar: a Gretsch Anniversary recorded note by note (Black And Green Guitars, Karoryfer, CC0), through a clean amplifier measured from Guitar-TECHS (Pedroza and others, CC BY 4.0). The tunes are traditional or in the public domain, or written for this app.</p></div></details></div>`,X.open||X.showModal()}X.addEventListener("change",()=>{document.getElementById("s-ear")&&(v.earSpeed=+T("#s-ear").value,v.minor=T("#s-minor").value,v.recordOverTrack=T("#s-over").checked,ie())});X.addEventListener("close",()=>{ee=null,H==="practice"&&W==="no"&&Ct()});async function Hs(){const t={app:"solo-practice",version:1,songs:J,settings:v,licks:O.map(n=>({...n,tab:n.tab&&{...n.tab,bytes:n.tab.bytes&&Array.from(n.tab.bytes)}}))},e=new File([JSON.stringify(t)],`solo-practice-${Pt()}.json`,{type:"application/json"});if(navigator.canShare?.({files:[e]}))try{await navigator.share({files:[e]});return}catch(n){if(n.name==="AbortError")return}if(window.top!==window)return G("Backups work once the app is installed, not from this link.");const a=document.createElement("a");a.href=URL.createObjectURL(e),a.download=e.name,a.click(),setTimeout(()=>URL.revokeObjectURL(a.href),5e3)}function qs(){Ln(".json,application/json",async t=>{try{const e=JSON.parse(await t.text());if(e.app!=="solo-practice"||!Array.isArray(e.licks)||!Array.isArray(e.songs))throw new Error("not a backup");for(const a of e.songs)await $t("songs",a),J=[...J.filter(n=>n.id!==a.id),a];for(const a of e.licks)await Yt({...a,tab:a.tab&&{...a.tab,bytes:a.tab.bytes&&Uint8Array.from(a.tab.bytes)}});v={...v,...e.settings},await ie(),X.close(),dt(),G("Backup restored.")}catch{G("That isn’t a Solo practice backup.")}})}function pa(t,e){X.innerHTML=`<div class="stack"><h2>Delete ${C(t)}?</h2><p>This can’t be undone.</p><div class="tags"><button class="main" data-act="${e}">Delete</button><button data-act="close">Keep it</button></div></div>`,X.showModal()}async function ma(t){const e=new Set(t.map(a=>a.id));for(const a of await ve("takes"))e.has(a.lickId)&&await Tt("takes",a.id);for(const a of e)await Tt("licks",a),Jo(a);O=O.filter(a=>!e.has(a.id))}const Us={choices:studioRatings.panel,home:woodRoom.enter,piano:playPorch,measure:chooseMeasure,trade:tradeMeasure,importaudio:openMusic,findphrases:()=>findMusic(),useselection:()=>findMusic(true),trim:trimRecording,fixtab:fixTab,appearance:toggleStudio,profile:soundPanel,undo:undoTake,compose:shapeLine,fiddle:tryFiddle,sunoguide:promptEditor,midisave:downloadScore,tabsave:saveGuitarTabs,reply:toggleReply,tone:changeSound,isolate:changeSound,bend:t=>{zt=true;I[0].measure=null;for(const b of document.querySelectorAll("[data-bar]"))b.setAttribute("aria-pressed",b.dataset.bar==="all");return Nn(+t.dataset.time/I[0].song.duration/(trading?2:1))},today:()=>{Ot(),dt()},discover:()=>(Ot(),zt=!0,vt(),ae()),mood:t=>t.dataset.id==="takes"&&!mixReady?shapeLine():(at=Dt.find(e=>e.id===t.dataset.id)??Dt[0],I=[],zt=!0,vt(),ae()),shelf:t=>{he=t.dataset.s,dt()},fav:async()=>{await Yt({...M,shelf:M.shelf==="favourite"?void 0:"favourite"});const t=T(".icon[data-act=fav]"),e=M.shelf==="favourite",a=U.song.recipe;if(M.lead){rememberTone(M.id.slice(5),e?"favourite":"like");await ie()}if(a){const n=Pn(a,await Ae(a));studioRatings.exercise(n,e?"favourite":"like");Ia({where:"practice",id:n.id,title:M.name,verdict:e?"favourite":"like",features:n.features,at:Date.now(),about:io(n)})}t.classList.toggle("on",e),t.setAttribute("aria-pressed",String(e))},"open-video":t=>Fs(t.dataset.id),"mark-video":Ls,"slow-video":Cs,slow:Ts,download:Is,routines:()=>{Ot(),co()},like:()=>pe("like"),pass:()=>pe("pass"),favourite:()=>pe("favourite"),later:()=>pe("later"),"play-video":()=>{const t=document.getElementById("tube");if(!t)return document.querySelector(".card a.tap")?.click();ye=!ye,t.contentWindow?.postMessage(JSON.stringify({event:"command",func:ye?"playVideo":"pauseVideo",args:[]}),"https://www.youtube.com")},"next-key":()=>we(`[data-act=key][data-i="${(nt+1)%M.progress.keys.length}"]`),"next-mix":()=>we(`[data-act=mix][data-m=${{both:"band",band:"lead",lead:"both"}[_t]}]`),"next-mood":()=>we(`[data-act=mood][data-id=${Dt[(Dt.indexOf(at)+1)%Dt.length].id}]`),replay:()=>{if(zt=!0,_())Lt++,ut(),Bn();else return Nn()},run:t=>Bs(t.dataset.id),advance:()=>On(),"end-run":()=>{Ot(),dt()},jam:()=>Ns(),mix:async t=>{const e=_()&&!Z;_t=t.dataset.m;const a=A;if(await Cn(M.songId),a===A&&(lt(),e))return St(ne())},practise:t=>(Ot(),Re(t.dataset.id)),"add-song":()=>Ln("audio/*,.m4a,.mp3,.wav,.flac,.aif,.aiff",ps),"new-lick":t=>fn(t.dataset.id),edit:()=>fn(M.songId,M),settings:pn,shortcuts:zs,close:()=>X.close(),play:()=>{if(Lt++,W!=="no"){Qt=!0;return}if(_()&&!Z)ut(),lt();else return St()},loop:()=>St(),slower:()=>Nt(it-10),nudge:t=>Nt(it+ +t.dataset.by),goal:()=>Nt(M.progress.keys[nt].tempo),clean:()=>da(!0),miss:()=>da(!1),next:ws,record:ys,hear:t=>eo(t.dataset.w),key:t=>{const e=_()&&!Z;if(W==="no"&&(nt=+t.dataset.i,it=ot?v.earSpeed:M.progress.keys[nt].tempo,Ct(),e))return St()},ear:()=>{if(!ot)return ot=!0,Ct(),Nt(v.earSpeed)},reveal:()=>{if(ot)return ot=!1,Ya.add(M.id+Pt()),Ct(),Nt(M.progress.keys[nt].tempo)},"add-tab":Os,"edit-song":()=>{if(_()&&!ct)ut(),ht();else return Ne($e||Math.max(0,g.start-2))},"edit-loop":()=>{if(_()&&ct)ut(),ht();else return Hn()},mark:t=>{const e=ct&&_()?g.start+Ut():_()?Ut():$e,a=t.dataset.end==="1"?[g.start,e]:[e,g.end>e+.2?g.end:Math.min(U.song.duration,e+8)];if(a[1]-a[0]<.2)return G("The end has to come after the start.");hn(a,!0)},tap:Ds,tag:t=>{const e=t.textContent,a=!g.tags.includes(e);g.tags=a?[...g.tags,e]:g.tags.filter(n=>n!==e),t.setAttribute("aria-pressed",String(a))},"save-lick":async()=>(po(),Me(g.chart).bad.length?G("Fix the chord marked in red first."):g.end-g.start>60?G("Keep a lick under a minute. Two to four bars works best."):(g.name=g.name.trim()||`${U.song.title}, ${Kt(g.start)}`,await Yt(g),Re(g.id))),"delete-lick":()=>pa(g.name||"this lick","really-delete-lick"),"really-delete-lick":async()=>{X.close(),await ma([g]),dt()},"delete-song":()=>pa(`${U.song.title} and its licks`,"really-delete-song"),"really-delete-song":async()=>{const{id:t}=U.song;X.close(),await ma(O.filter(e=>e.songId===t)),await Tt("audio",t),await Tt("songs",t),J=J.filter(e=>e.id!==t),forgetSource(t),U=null,dt()},learn:t=>{ee=t.dataset.a,pn()},backup:Hs,restore:qs},Un=(t,e)=>Promise.resolve(Us[t](e)).catch(a=>{console.error(a),G("Something went wrong. Try that again.")});document.addEventListener("click",t=>{const e=t.target.closest("[data-act]");e&&!e.disabled&&Un(e.dataset.act,e)});document.addEventListener("keydown",t=>{if(ee){if(t.preventDefault(),t.key!=="Escape"){for(const a in v.keys)v.keys[a]===t.key&&(v.keys[a]="");v.keys[ee]=t.key,ie()}return ee=null,pn()}if(t.metaKey||t.ctrlKey||t.altKey||t.target.closest("input, select, summary"))return;if(document.documentElement.classList.add("keyboard"),t.key==="Tab"){De=!0;return}if(X.open){t.key==="?"&&document.querySelector(".shortcuts")&&(t.preventDefault(),X.close());return}const e=Gs(t);e&&((t.key===" "||t.key==="Enter")&&De&&t.target.closest("button, a")||(t.preventDefault(),typeof e=="function"?e():t.repeat||Un(e,mt)))});let De=!1;document.addEventListener("pointerdown",()=>{De=!1,window.focus()});document.addEventListener("click",()=>{const t=document.activeElement;!De&&t instanceof HTMLButtonElement&&!X.open&&t.blur()});const we=t=>document.querySelector(t)?.click();function Gs(t){const e=t.key.length===1?t.key.toLowerCase():t.key,a=mo.map(([n])=>n).find(n=>v.keys[n]&&v.keys[n].toLowerCase()===e.toLowerCase());if(H==="practice"&&a)return a;if(e==="?")return"shortcuts";if(e==="1"||e==="2"||e==="3")return W==="no"&&H!=="edit"?Ja[+e-1][0]:void 0;if(H==="home")return woodRoom.keypress(e);if(H==="discover"){if(I[0]?.recorded&&e==="z")return "undo";if(I[0]?.kind==="lick"&&e==="ArrowDown")return "favourite";const n=I[0]?.kind==="video";return e===" "||a==="play"?n?"play-video":"replay":{ArrowLeft:"pass",ArrowRight:"like",ArrowUp:"later",f:"favourite",p:"next-mood",s:n?()=>we("[data-act=slow-video]"):"slow"}[e]}if(H==="practice")return e.startsWith("Arrow")?e==="ArrowLeft"||e==="ArrowRight"?()=>Ws(e==="ArrowLeft"?-1:1):()=>void Nt(it+(e==="ArrowUp"?1:-1)*(t.shiftKey?10:1)):{" ":"play",t:ot?"reveal":"ear",k:"next-key",b:"next-mix",f:"fav",Escape:"today"}[e];if(H==="edit")return e===" "?"edit-song":e==="ArrowLeft"||e==="ArrowRight"?()=>Ks(e==="ArrowLeft"?-1:1):void 0;if(H==="timer")return e===" "?"jam":e==="n"?"advance":void 0;if(H==="today"&&(e===" "||e==="Enter"))return()=>we(".next .go")}function Ws(t){if(W!=="no")return;const{bars:e}=M,a=_()&&!Z?ne():0;let n=e.length-1;for(;n>0&&e[n]>a+.001;)n--;const o=a-e[n]>((e[n+1]??1)-e[n])*.25;St(e[(n+(t>0?1:o?0:-1)+e.length)%e.length])}const Ks=t=>void Ne(Math.min(U.song.duration-.1,Math.max(0,(_()&&!ct?Ut():$e)+t))),Gn=()=>document.documentElement.classList.toggle("asleep",!document.hasFocus());window.addEventListener("focus",Gn);window.addEventListener("blur",()=>setTimeout(Gn));function ba(t,e,a){if(t.lead&&!t.tab)return followTab(t,e,a);const n=document.getElementById("head");if(!n)return;let o=t.bars.length-1;for(;o>0&&t.bars[o]>e;)o--;const r=t.bars[o],s=t.bars[o+1]??1,i=a?wt?.place(o,(e-r)/(s-r)):null,l=o+(e-r)/(s-r);let c=null;const u=document.querySelectorAll("#tab .change");if(a)for(const p of u)+p.dataset.at<=l+.001&&(c=p);if(u.forEach(p=>p.classList.toggle("now",p===c)),n.style.display=i?"block":"none",!i)return;const d=T("#tab"),f=i.y+d.offsetTop,h=n.parentElement;followStaff(h,i);n.style.height=i.h+"px",n.style.transform=`translate(${i.x+d.offsetLeft}px, ${f}px)`,n.dataset.y!==String(f)&&(n.dataset.y=String(f),h.scrollHeight>h.clientHeight+4&&h.scrollTo({top:Math.max(0,f-36),behavior:"smooth"}))}function bo(){requestAnimationFrame(bo);if(H==="home")woodRoom.tick();const t=_();if(j?.until){const o=Math.max(0,Math.ceil((j.until-Date.now())/1e3)),r=Kt(o);for(const s of["left","clock"]){const i=document.getElementById(s);i&&i.textContent!==r&&(i.textContent=r)}!o&&W==="no"&&(j.until=null,G("Time. Tap Next when you’re ready."))}if(H==="discover"&&Zt&&I[0]?.kind==="lick"){const o=takePosition(I[0]),{lick:r,song:s}=I[0],i=t?o*s.duration:null;i!==Zt.head&&(Zt.head=i,Zt.paint()),ba(r,o,t&&o<1)}if(H==="edit"&&Y[1]){const o=t?ct?g.start+Ut():Ut():null;if(o!==null&&!ct&&($e=o),t||Y[1].head!==null)for(const r of Y)r.head=o,r.paint()}if(H!=="practice"||!Y[0]||!M)return;const e=t&&Z!=="mine";if(!e&&Y[0].head===null)return;const a=e?Math.min(.9999,ne()):0;Y[0].head=e?M.start+a*(M.end-M.start):null,Y[0].paint();let n=M.bars.length-1;for(;n>0&&M.bars[n]>a;)n--;document.querySelectorAll(".chords div").forEach(o=>o.classList.toggle("now",e&&+o.dataset.bar===n)),ba(M,a,e)}async function _s(){await Xo(),v={...v,...(await Ua("settings","main"))?.value},v.oneGuitar||(v={...v,taste:{},oneGuitar:!0},await ie()),J=await ve("songs"),O=await ve("licks");if(location.hash==="#piano"){sessionPair();at=Dt[0]}else if(location.hash==="#redbud"){activateMix(fiddleBrief());at=Dt[0]}else if(v.brief?.exact){activateMix(v.brief);at=Dt[0]}for(const t of O.filter(e=>e.songId==="demo"))await Tt("licks",t.id);await Tt("songs","demo"),J=J.filter(t=>t.id!=="demo"),O=O.filter(t=>t.songId!=="demo"),Ht=(await localFile("./videos.json").then(t=>t.json()).catch(()=>[])).flatMap(t=>Oa(t)??[]),await studioRatings.start(),["#piano","#redbud","#exercises"].includes(location.hash)?ae():woodRoom.enter(),requestAnimationFrame(bo),window.focus(),Gn(),matchMedia("(prefers-color-scheme: dark)").addEventListener("change",()=>{H==="practice"&&W==="no"&&Ct()}),_o({requests:t=>{const e=t[0]?.id!==yt[0]?.id&&!!t.length;yt=t,I=I.slice(0,1),e&&Ra()&&H==="discover"&&G("Got it. New licks will lean that way.")},videos:t=>{Ht=[...Ht.filter(e=>!t.some(a=>a.id===e.id)),...t]},routines:t=>{Dn=t,H==="routines"&&co()},licks:async t=>{let e=!1;for(const n of t){const o=O.find(s=>s.id===n.id);if(o&&(o.updated??0)>=n.updated||!n.lick&&!o)continue;if(e=!0,O=O.filter(s=>s.id!==n.id),!n.lick){await Tt("licks",n.id);continue}const r={...n.lick,updated:n.updated};O.push(r),await $t("licks",r),n.song&&!J.some(s=>s.id===n.song.id)&&(J.push(n.song),await $t("songs",n.song))}e&&H==="today"&&dt();const a=new Map(t.map(n=>[n.id,n.updated]));for(const n of O)(a.get(n.id)??-1)<(n.updated??0)&&za(n,Vt(n))}})}_s();
