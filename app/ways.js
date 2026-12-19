import { useState, useRef } from "react";
import { parsePack, packText } from "./pack.mjs";
import { download } from "./panels";

export function MoreWays({t, msg, choose}) {
  const [area, mark] = useState(-1);
  const [strength, rate] = useState(-1);
  const areas = [
    [t("Head"),50,10], [t("Throat"),50,22],
    [t("Chest"),50,34], [t("Stomach"),50,46],
    [t("Arms"),19,38], [t("Hands"),10,58],
    [t("Legs"),38,73], [t("Feet"),65,94],
  ];
  const levels = [t("A little"), t("Quite a bit"), t("A lot")];
  const base = area >= 0 ? areas[area][0] : msg;
  const preview = [base,levels[strength]].filter(Boolean).join(" · ");
  const select = i=>mark(i===area?-1:i);
  return <div className="panel ways">
    <p lang="en">{"Where? How strong? Choose either or both. Check your words below."}</p>
    <div className="mapLayout">
      <div className="bodyMap" aria-hidden="true">
        <svg viewBox="0 0 100 200" width="100%" height="100%">
          <g fill="var(--p2)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <circle cx="50" cy="20" r="16"/>
            <path d="M43 36v7L25 49Q19 51 17 62L4 111q-3 14 10 11l16-54 2 36-5 82-6 4q-5 7 5 7h14l10-78 10 78h14q10 0 5-7l-6-4-5-82 2-36 16 54q13 3 10-11L83 62Q81 51 75 49L57 43v-7Z"/>
          </g>
        </svg>
        {areas.map(([,x,y],i)=><span key={i} className={area===i?"picked":""}
          style={{left:x+"%",top:y+"%"}} onClick={()=>select(i)}>{i+1}</span>)}
      </div>
      <div className="places" role="group" aria-label={t("Body map")}>
        {areas.map(([label],i)=><button key={label} aria-pressed={area===i} onClick={()=>select(i)}>
          <span aria-hidden="true">{i+1}</span> {label}
        </button>)}
      </div>
    </div>
    <div className="levels" role="group" aria-label={t("How strong?")}>
      {levels.map((label,i)=><button key={label} aria-pressed={i===strength} onClick={()=>rate(i===strength?-1:i)}>
        <span aria-hidden="true">{"●".repeat(i+1)}</span>{label}
      </button>)}
    </div>
    <div className="preview" role="status" dir="auto">{preview || t("Choose a place or strength")}</div>
    <button className="primary" disabled={area<0 && strength<0} onClick={()=>choose(preview)}>{t("Show message")}</button>
    <button onClick={()=>{mark(-1);rate(-1)}}>{t("Clear choices")}</button>
  </div>
}

export function Packs({cfg,change,status,t}) {
  const [source, setSource]=useState(null);
  const [selected,pick]=useState([]);
  const [note,tell]=useState("");
  const request=useRef(0);
  const saved=cfg.phrases||[];
  const available=source===null?saved:source.filter(s=>!saved.includes(s));
  const full=saved.length+selected.length>24;
  function start(list){
    request.current++;
    setSource(list);pick([]);tell("");
  }
  async function load(e){
    const f=e.target.files[0];
    if(!f)return;
    e.target.value="";
    start([]);
    const id=request.current;
    try {
      if(f.size>32000)throw Error();
      const phrases=parsePack(await f.text());
      if(id===request.current)start(phrases);
    }catch{
      if(id===request.current)tell("Invalid pack. No changes made.");
    }
  }
  function apply(){
    if(source===null){
      try { download("pebble-phrases.json", JSON.parse(packText(selected))); }
      catch {tell("Check your selected phrases.");}
    }else if(!full){
      change({phrases:[...saved,...selected]});
      start(null);
      tell("Added to My message.");
    }
  }
  return <div className="panel packs">
    <p lang="en">{"Share only phrases you select. Files are readable. Leave out names and private details."}</p>
    <button onClick={()=>start(["That’s not what I meant.","Please ask one question at a time.","I want to try again.","I’m done for now."])}>{t("Try a conversation pack")}</button>
    <label>{t("Review a phrase file")}<input type="file" accept=".json,application/json" onChange={load}/></label>
    <h3>{source===null?t("Saved phrases"):t("Choose phrases to add")} · {saved.length}/24</h3>
    {!available.length && !note && <p>{source===null?"Save a phrase in My message first.":"No new phrases."}</p>}
    {available.map(s=><label className="pickPhrase" key={s}>
      <input type="checkbox" checked={selected.includes(s)} onChange={e=>pick(e.target.checked?[...selected,s]:selected.filter(x=>x!==s))}/>
      <span dir="auto">{s}</span>
    </label>)}
    <button className="primary" disabled={!selected.length || (source!==null && full)} onClick={apply}>
      {source===null?t("Download selected phrases"):t("Add selected phrases")} ({selected.length})
    </button>
    {source!==null && <button onClick={()=>start(null)}>{t("Cancel")}</button>}
    <small role="status">{source!==null && full?"Choose fewer phrases. The limit is 24.":note} {status}</small>
  </div>
}
