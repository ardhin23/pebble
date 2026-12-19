import { useEffect, useRef } from "react";
import { Volume2 } from "lucide-react";
import { steps, bodyMessage } from "./body.mjs";

const points = [[50,10],[50,22],[50,34],[50,46],[19,38],[10,58],[38,73],[65,94]];
const questions = ["Where?", "How does it feel?", "How strong?", "Message ready"];

export function Body({t, lang, path, select, revise, speak, speaking}) {
  const stage = path.length;
  const heading = useRef(null);
  const last = useRef(stage);
  useEffect(() => {
    if (last.current !== stage) heading.current.focus();
    last.current = stage;
  }, [stage]);
  return <section className="bodyFlow" aria-labelledby="bodyQuestion">
    <div className="trail">
      {steps.map((step,i)=><button key={i} disabled={i>=stage}
        aria-current={i===stage?"step":undefined} onClick={()=>revise(path.slice(0,i))}>
        <span>{i+1}</span>{t(step[path[i]] || questions[i])}
      </button>)}
    </div>
    <h2 ref={heading} tabIndex={-1} id="bodyQuestion">{t(questions[stage])}</h2>
    {stage===0 && <div className="mapLayout">
      <div className="bodyMap" aria-hidden="true">
        <svg viewBox="0 0 100 200" width="100%" height="100%">
          <g fill="var(--p2)" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round">
            <circle cx="50" cy="20" r="16"/>
            <path d="M43 36v7L25 49Q19 51 17 62L4 111q-3 14 10 11l16-54 2 36-5 82-6 4q-5 7 5 7h14l10-78 10 78h14q10 0 5-7l-6-4-5-82 2-36 16 54q13 3 10-11L83 62Q81 51 75 49L57 43v-7Z"/>
          </g>
        </svg>
        {points.map(([x,y],i)=><span key={i} style={{left:x+"%",top:y+"%"}}
          onClick={()=>select(i)}>{i+1}</span>)}
      </div>
      <div className="places" role="group" aria-label={t("Body map")}>
        {steps[0].map((label,i)=><button key={label} onClick={()=>select(i)}>
          <span aria-hidden="true">{i+1}</span> {t(label)}
        </button>)}
      </div>
    </div>}
    {(stage===1 || stage===2) && <div className={stage===1?"sensations":"levels"}>
      {steps[stage].map((label,i)=><button key={label} onClick={()=>select(i)}>
        {stage===2 && <span aria-hidden="true">{"●".repeat(i+1)}</span>}{t(label)}
      </button>)}
    </div>}
    {stage>0 && <div className="bodyResult">
      <strong>{bodyMessage(path,lang)}</strong>
      <button className="primary" onClick={speak}><Volume2/>{t(speaking?"Stop voice":"Speak")}</button>
      <button onClick={()=>revise(path.slice(0,-1))}>{t("Undo")}</button>
      {stage>1 && <button onClick={()=>revise([])}>{t("Start over")}</button>}
    </div>}
  </section>
}

const starters = ["That’s not what I meant.","Please ask one question at a time.",
  "I want to try again.","I’m done for now."];

export function Packs({cfg,play,t}) {
  const saved = cfg.phrases || [];
  const items = starters.map(t).filter(text=>!saved.includes(text));
  return <div className="panel packs">
    <p lang="en">Choose one phrase to show it and say it aloud. The first time, you can allow speech or cancel to keep it on screen.</p>
    {[[t("Conversation"),items],[t("Saved phrases"),saved]].map(([title,list])=>
      list.length>0 && <section key={title}>
        <h3>{title}</h3>
        {list.map(text=><button key={text} onClick={()=>play(text)}>
          <Volume2 aria-hidden="true"/><span dir="auto">{text}</span>
        </button>)}
      </section>)}
  </div>
}
