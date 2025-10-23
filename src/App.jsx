
import { useEffect, useMemo, useRef, useState } from "react";

/* ===== Data ===== */
const YOU = "Rafif Rizqi Ramadhan";
const HER  = "Audreyelle Febyari";
const PIN  = "250825";
const SPOTIFY = "https://open.spotify.com/embed/playlist/1RGNqa6bQBtHNorXZWGoqC?utm_source=generator";
const LOCK_EASTER = "It all started on a special date only we’ll never forget 💗";

const HERO = [
  "https://i.imgur.com/5u9So6l.jpeg",
  "https://i.imgur.com/2skJspo.jpeg",
  "https://i.imgur.com/BGEfUoY.jpeg",
  "https://i.imgur.com/DsPtjTe.jpeg",
  "https://i.imgur.com/MlqrHvl.jpeg",
  "https://i.imgur.com/mpZIhZd.jpeg",
  "https://i.imgur.com/eYr9Yaj.jpeg",
  "https://i.imgur.com/xSN9ITV.jpeg",
];

const STORY = [
  { title:"Gym", img:"https://i.imgur.com/5u9So6l.jpeg", text:"First time sweating together stronger together always cheering each other." },
  { title:"Photobooth", img:"https://i.imgur.com/2skJspo.jpeg", text:"Goofy faces and keepsakes we’ll look back on and smile every time." },
  { title:"Date Night", img:"https://i.imgur.com/BGEfUoY.jpeg", text:"Simple food long talks and us perfect date night." },
  { title:"First Mall", img:"https://i.imgur.com/DsPtjTe.jpeg", text:"Our first mall stroll together hand in hand just us." },
  { title:"The last picture before LDR", img:"https://i.imgur.com/MlqrHvl.jpeg", text:"Before distance a picture to hold onto. We keep going together." },
];

const GALLERY = [
  "https://i.imgur.com/5u9So6l.jpeg",
  "https://i.imgur.com/2skJspo.jpeg",
  "https://i.imgur.com/BGEfUoY.jpeg",
  "https://i.imgur.com/DsPtjTe.jpeg",
  "https://i.imgur.com/MlqrHvl.jpeg",
  "https://i.imgur.com/mpZIhZd.jpeg",
  "https://i.imgur.com/eYr9Yaj.jpeg",
  "https://i.imgur.com/xSN9ITV.jpeg",
];

/* ===== Utils ===== */
function useInterval(cb, delay){
  const ref = useRef();
  useEffect(()=>{ ref.current = cb; },[cb]);
  useEffect(()=>{
    if(delay == null) return;
    const id = setInterval(()=>ref.current && ref.current(), delay);
    return ()=> clearInterval(id);
  },[delay]);
}

/* ===== Lock Screen ===== */
function LockScreen({ onUnlock }){
  const [digits, setDigits] = useState("");
  const [pressing, setPressing] = useState(false);
  const [showHint, setShowHint] = useState(false);
  const hintTimer = useRef(null);

  const push = (d)=>{
    if(digits.length>=6) return;
    const n = digits + d;
    setDigits(n);
    if(n.length===6){
      if(n===PIN) onUnlock();
      else setTimeout(()=> setDigits(""), 400);
    }
  };

  const dots = useMemo(()=> Array.from({length:6}, (_,i)=> i < digits.length), [digits]);

  useEffect(()=>{
    if(!pressing) return;
    hintTimer.current = setTimeout(()=> setShowHint(true), 650);
    return ()=> clearTimeout(hintTimer.current);
  },[pressing]);

  return (
    <div className="slide grid place-items-center bg-gradient-to-br from-pink-100 to-pink-200">
      <div className="w-[min(92vw,440px)] rounded-3xl bg-white/90 p-6 shadow-soft border border-pink-100">
        <div
          className="inline-flex items-center gap-2 rounded-full px-3 py-1 bg-pink-50 text-pink-600 text-sm font-medium mb-3 select-none cursor-pointer"
          onMouseDown={()=>setPressing(true)}
          onMouseUp={()=>{setPressing(false); setShowHint(false);}}
          onMouseLeave={()=>{setPressing(false); setShowHint(false);}}
          onTouchStart={()=>setPressing(true)}
          onTouchEnd={()=>{setPressing(false); setShowHint(false);}}
        >
          <span className="text-lg">❤️🔑</span>
        </div>

        {showHint && (
          <div className="mb-3 text-sm text-rose-500 animate-fade">
            {LOCK_EASTER}
          </div>
        )}

        <h2 className="text-2xl font-extrabold text-rose-600 text-center">Private Page</h2>

        <div className="flex justify-center gap-2 my-4">
          {dots.map((f,i)=>(<span key={i} className={f?'h-3 w-3 rounded-full bg-rose-500':'h-3 w-3 rounded-full bg-rose-200'} />))}
        </div>

        <div className="grid grid-cols-3 gap-3">
          {[1,2,3,4,5,6,7,8,9].map(n=>(
            <button key={n} onClick={()=>push(String(n))}
              className="py-3 rounded-xl bg-gradient-to-b from-pink-400 to-rose-500 text-white font-semibold shadow hover:brightness-110 active:scale-[.98] transition">
              {n}
            </button>
          ))}
          <button onClick={()=>setDigits("")} className="py-3 rounded-xl bg-rose-100 text-rose-600 font-medium">Reset</button>
          <button onClick={()=>push('0')} className="py-3 rounded-xl bg-gradient-to-b from-pink-400 to-rose-500 text-white font-semibold shadow hover:brightness-110 active:scale-[.98] transition">0</button>
          <div></div>
        </div>
      </div>
    </div>
  );
}

/* ===== Slides ===== */
function HeroSlide(){
  const [i,setI] = useState(0);
  useInterval(()=> setI(v=>(v+1)%HERO.length), 3000);
  return (
    <div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200">
      <div className="max-w-6xl mx-auto h-full grid md:grid-cols-2 gap-6 items-center">
        <div>
          <span className="inline-block text-xs rounded-full bg-pink-50 text-rose-600 px-3 py-1 mb-3">
            Since March 2025  Officially since 25/08/2025
          </span>
          <h1 className="text-4xl md:text-5xl font-extrabold text-rose-700 leading-tight">
            {YOU} &amp; {HER}
          </h1>
          <p className="mt-4 text-rose-800/80">
            A small place to keep our footprints  photos stories and all the simple things that make us choose each other day after day.
          </p>
          <p className="mt-6 text-sm text-rose-500">Made with ❤️ by {YOU} for {HER}</p>
        </div>
        <div className="rounded-3xl overflow-hidden shadow-soft border border-pink-100 h-[70vh]">
          <img src={HERO[i]} alt="us" className="w-full h-full object-cover animate-fade" />
        </div>
      </div>
    </div>
  );
}

function StorySlide(){
  return (
    <div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Our Story</h3>
        <div className="grid md:grid-cols-2 gap-5">
          {STORY.map((s,i)=>(
            <div key={i} className="rounded-2xl bg-white/70 p-4 shadow-sm backdrop-blur">
              <div className="flex gap-4">
                <img src={s.img} alt={s.title} className="h-28 w-28 object-cover rounded-xl"/>
                <div>
                  <h4 className="text-lg font-bold text-rose-600">{s.title}</h4>
                  <p className="text-rose-700/80 mt-1">{s.text}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function GallerySlide(){
  const [i,setI] = useState(0);
  useInterval(()=> setI(v=>(v+1)%GALLERY.length), 2500);
  const rolling = GALLERY.slice(i).concat(GALLERY.slice(0,i)).slice(0,8);
  return (
    <div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200 overflow-y-auto">
      <div className="max-w-6xl mx-auto">
        <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Gallery</h3>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
          {rolling.map((src,idx)=>(<img key={idx} src={src} alt="" className="h-40 md:h-44 w-full object-cover rounded-xl" />))}
        </div>
      </div>
    </div>
  );
}

function MusicSlide(){
  return (
    <div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200">
      <div className="max-w-4xl mx-auto w-full">
        <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Music</h3>
        <div className="rounded-2xl overflow-hidden shadow-soft border border-pink-100">
          <iframe
            title="Spotify"
            src={SPOTIFY}
            width="100%"
            height="352"
            frameBorder="0"
            allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture"
            loading="lazy"
          />
        </div>
      </div>
    </div>
  );
}

function AnniversarySlide(){
  const [revealed, setRevealed] = useState(false);
  const [down, setDown] = useState(false);
  const timer = useRef(null);
  const start = ()=>{ setDown(true); timer.current = setTimeout(()=> setRevealed(true), 800); };
  const end = ()=>{ setDown(false); clearTimeout(timer.current); };

  return (
    <div className="slide p-6 bg-gradient-to-b from-pink-100 to-pink-200">
      <div className="max-w-4xl mx-auto text-center">
        <h3 className="text-2xl md:text-3xl font-extrabold text-rose-600 mb-4">Anniversary</h3>
        <div className="rounded-3xl bg-white/70 p-6 text-center shadow backdrop-blur">
          <h4 className="text-2xl font-extrabold text-rose-600 mb-2">Happy Anniversary, sayang</h4>
          {!revealed ? (
            <>
              <p className="text-rose-700/80 mb-5">Hold the button below for a second to reveal the message.</p>
              <button
                className={"mx-auto px-5 py-2 rounded-full border border-rose-300 text-rose-600 bg-white " + (down ? "scale-[.98]" : "")}
                onMouseDown={start} onMouseUp={end} onMouseLeave={end}
                onTouchStart={start} onTouchEnd={end}
              >
                {"❤️".repeat(14)}
              </button>
            </>
          ) : (
            <p className="max-w-3xl mx-auto text-rose-700/90 leading-relaxed">
              happyy anniv sayaang aku mau ucapin terimakasiii buatt semua semuanyaa yang udaa terjadi selama kita bersama
              aku happy sekali bersama kamu aku harap kita selalu bareng selamanyaa walaupun skarang kita ldr tapi aku yakin
              kitaa bisa melewatin rintangan ini semua aku harap kita makin saling mengerti makin sayang makin kompak makin
              seruu dan saling menjaga kepercayaan ituuu sajaa sayaangg ILOVEYOUUSOOOMUCHHHH!!
            </p>
          )}
        </div>
      </div>
    </div>
  );
}

/* ===== Root App with horizontal slider ===== */
export default function App(){
  const [unlocked, setUnlocked] = useState(false);
  const [idx, setIdx] = useState(0);
  const trackRef = useRef(null);
  const audioRef = useRef(null);
  const [playing, setPlaying] = useState(false);

  // Create audio
  useEffect(()=>{
    const a = new Audio("/song.mp3");
    a.loop = true;
    audioRef.current = a;
    return ()=>{ a.pause(); a.src=""; };
  },[]);

  // Autoplay after unlock
  const onUnlock = async ()=>{
    setUnlocked(true);
    try {
      await audioRef.current?.play();
      setPlaying(true);
    } catch { setPlaying(false); }
  };

  // Manual play/pause (button shown only after unlock)
  const togglePlay = async ()=>{
    if(!audioRef.current) return;
    if(audioRef.current.paused){ await audioRef.current.play(); setPlaying(true); }
    else { audioRef.current.pause(); setPlaying(false); }
  };

  // Swipe handlers
  const startX = useRef(0);
  const delta = useRef(0);
  const onTouchStart = (e)=>{ startX.current = e.touches[0].clientX; };
  const onTouchMove  = (e)=>{ delta.current = e.touches[0].clientX - startX.current; };
  const onTouchEnd   = ()=>{
    if(Math.abs(delta.current) > 50){
      if(delta.current < 0) setIdx(i=> Math.min(i+1, 4));
      else setIdx(i=> Math.max(i-1, 0));
    }
    delta.current = 0;
  };

  // Keyboard arrows
  useEffect(()=>{
    const onKey = (e)=>{
      if(e.key === "ArrowRight") setIdx(i=> Math.min(i+1, 4));
      if(e.key === "ArrowLeft")  setIdx(i=> Math.max(i-1, 0));
    };
    window.addEventListener("keydown", onKey);
    return ()=> window.removeEventListener("keydown", onKey);
  },[]);

  return (
    <div className="slider-viewport">
      {/* Play button only after unlock */}
      {unlocked && (
        <button onClick={togglePlay} className="fab-audio rounded-full bg-rosecute-500 text-white px-4 py-2 text-sm shadow-soft">
          {playing ? "Pause" : "Play"}
        </button>
      )}

      <div
        ref={trackRef}
        className="slider-track"
        style={{ transform:`translateX(-${idx * 100}vw)` }}
        onTouchStart={onTouchStart}
        onTouchMove={onTouchMove}
        onTouchEnd={onTouchEnd}
      >
        {!unlocked ? (
          <LockScreen onUnlock={onUnlock} />
        ) : (
          <>
            <HeroSlide />
            <StorySlide />
            <GallerySlide />
            <MusicSlide />
            <AnniversarySlide />
          </>
        )}
      </div>
    </div>
  );
}
