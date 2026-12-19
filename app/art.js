const mint = "#74d6b4",
  gold = "#ffce61",
  pink = "#ff9286",
  blue = "#8ac8fa",
  violet = "#b4a2fc",
  ink = "#28324a";
export function Art({ name }) {
  const face = (m = "M40 53 Q48 62 56 53", eyes = true) => (
    <g>
      {eyes && (
        <g fill={ink} stroke="none">
          <ellipse cx="35" cy="44" rx="3" ry="4" />
          <ellipse cx="61" cy="44" rx="3" ry="4" />
        </g>
      )}
      <path d={m} fill="none" />
      <g fill="#ff8f89" stroke="none">
        <ellipse cx="27" cy="52" rx="6" ry="3.5" />
        <ellipse cx="69" cy="52" rx="6" ry="3.5" />
      </g>
    </g>
  );
  let body;
  if (name === "Pebble")
    body = (
      <>
        <path
          fill={mint}
          d="M8 60Q10 36 35 18Q53 5 70 26Q95 55 84 71Q74 84 34 80Q4 78 8 60Z"
        />
        {face()}
      </>
    );
  else if (/Help/.test(name))
    body = (
      <>
        <path
          fill={gold}
          d="M28 73L9 48Q5 38 16 40L28 51L19 23Q18 13 28 17L39 41L34 12Q37 3 45 10L51 38L52 13Q58 5 63 14L64 40L70 24Q78 18 81 28L76 59Q72 81 53 84Q40 87 28 73Z"
        />
        <path
          fill={pink}
          d="M51 73Q27 56 40 51Q46 48 51 55Q60 44 66 55Q69 62 51 73Z"
        />
        <path d="M5 24l5 5M85 10l-5 5" />
      </>
    );
  else if (/break|tired|Rest/.test(name))
    body = (
      <>
        <path
          fill={violet}
          d="M12 72Q0 59 19 45Q19 23 43 24Q62 20 70 42Q95 41 88 66Q85 80 60 78H28Z"
        />
        <path
          fill="none"
          d="M28 52q6 7 12 0M56 52q6 7 12 0M44 63q4 3 8 0M62 12h10l-10 11h10M80 4h9l-9 10h9"
        />
      </>
    );
  else if (/hot|Sunny/.test(name))
    body = (
      <>
        {Array.from({ length: 8 }, (_, i) => (
          <path
            key={i}
            transform={"rotate(" + 45 * i + " 48 48)"}
            d="M48 4V11"
          />
        ))}
        <circle fill={gold} cx="48" cy="48" r="29" />
        {face(name === "Sunny" ? undefined : "M44 59q4 -7 8 0")}
        {name !== "Sunny" && (
          <path fill={blue} d="M73 24Q57 44 73 44Q87 44 73 24Z" />
        )}
      </>
    );
  else if (/Stay|hug/.test(name))
    body = (
      <>
        {[0, 1].map((i) => (
          <g key={i} transform={"translate(" + i * 34 + " " + i * 6 + ")"}>
            <path
              fill={i ? mint : gold}
              d="M7 73V51a23 23 0 0 1 46 0V73Q31 82 7 73Z"
            />
            <path d="M20 49v3M40 49v3M27 57q3 4 6 0" />
          </g>
        ))}
        <path
          fill={pink}
          d="M49 30Q26 14 40 9Q45 7 49 14Q60 2 63 15Q63 21 49 30Z"
        />
      </>
    );
  else if (/hurts/.test(name))
    body = (
      <g transform="rotate(-40 48 48)">
        <rect x="4" y="31" width="88" height="34" rx="14" fill="#ffb683" />
        <rect x="33" y="34" width="30" height="28" rx="6" fill="#fff0d9" />
        {[15, 23, 73, 81].map((x) => (
          <path key={x} d={"M" + x + " 44v1m0 7v1"} />
        ))}
      </g>
    );
  else if (/talk|Talking|speak|understand|slowly|loud/.test(name))
    body = (
      <>
        <path
          fill={mint}
          d="M16 77L20 64Q4 55 10 31Q15 12 52 14Q90 14 87 45Q85 72 39 68Z"
        />
        <path fill="none" d="M27 37v6m11 -16v26m11 -20v13m11 -18v24m11 -17v8" />
        {/No|hard|speak|loud/.test(name) && (
          <path stroke={ink} strokeWidth="6" d="M18 11L79 80" />
        )}
      </>
    );
  else if (/Water|River/.test(name))
    body = (
      <>
        <path fill={blue} d="M48 6Q104 79 48 84Q-8 79 48 6Z" />
        {face()}
      </>
    );
  else if (name === "Play")
    body = (
      <>
        <circle cx="48" cy="48" r="36" fill={pink} />
        <path fill={gold} d="M15 34Q53 32 60 82Q22 55 81 34Z" />
      </>
    );
  else if (name === "I need space")
    body = (
      <>
        <circle cx="48" cy="48" r="21" fill={blue} />
        {face()}
        <path
          fill="none"
          d="M24 48H5l9 -9M5 48l9 9M72 48h19l-9 -9M91 48l-9 9"
        />
      </>
    );
  else if (name === "It feels unfair")
    body = (
      <>
        <path
          d="M48 13V80M27 80H69M12 39L84 19M14 39L5 65H27ZM82 19L70 46H92Z"
          fill={gold}
        />
      </>
    );
  else if (name === "Again")
    body = (
      <path
        d="M14 48A34 34 0 1 1 28 76M14 48L6 27M14 48L34 36"
        strokeWidth="8"
        fill="none"
      />
    );
  else if (name === "All done")
    body = (
      <>
        <circle cx="48" cy="48" r="36" fill={mint} />
        <path d="M26 47L42 63L70 32" strokeWidth="7" fill="none" />
      </>
    );
  else if (/space|Star|ready/.test(name))
    body = (
      <>
        <path
          fill={gold}
          d="M48 6L61 32L90 37L69 57L73 85L48 72L22 85L27 57L6 37L35 32Z"
        />
        {face()}
      </>
    );
  else if (/time|Again/.test(name))
    body = (
      <>
        <circle cx="48" cy="48" r="36" fill={blue} />
        <circle cx="48" cy="48" r="28" fill="white" />
        <path fill="none" d="M48 29V48L61 55" />
      </>
    );
  else if (/Show/.test(name))
    body = (
      <>
        <path fill="white" d="M5 48Q48 -9 91 48Q48 105 5 48Z" />
        <circle cx="48" cy="48" r="20" fill={mint} />
        <circle cx="48" cy="48" r="9" fill={ink} />
      </>
    );
  else if (/Food|Snack/.test(name))
    body = (
      <>
        <path fill={pink} d="M48 28C-5 5 9 94 48 80C87 94 101 5 48 28Z" />
        <path fill={mint} d="M48 28Q43 6 69 8Q66 26 48 28Z" />
        {face()}
      </>
    );
  else if (name === "Toilet")
    body = (
      <>
        <path
          fill="white"
          d="M12 10H36V44H83Q83 62 65 68L70 83H31L35 67Q17 60 17 44H12Z"
        />
        <path d="M17 44H83M20 19h8" />
      </>
    );
  else if (/else/.test(name))
    body = (
      <>
        <rect x="10" y="18" width="76" height="60" rx="22" fill={violet} />
        <path strokeWidth="9" d="M30 48h1m16 0h1m16 0h1" />
      </>
    );
  else {
    let mad = /angry|unfair/.test(name),
      sad = /sad|worried/.test(name),
      fear = /scared|much/.test(name);
    body = (
      <>
        <circle
          fill={mad ? pink : sad ? blue : fear ? violet : gold}
          cx="48"
          cy="47"
          r="36"
        />
        {face(
          mad || sad
            ? "M38 64Q48 54 58 64"
            : fear
              ? "M43 61a5 7 0 1 0 10 0a5 7 0 1 0-10 0"
              : undefined,
        )}
        {sad && <path fill="#ecfaff" d="M28 50Q14 69 28 69Q40 69 28 50Z" />}
        {(mad || fear) && (
          <path d={mad ? "M26 31l14 6m16 0l14 -6" : "M26 35l11 -5m22 0l11 5"} />
        )}
      </>
    );
  }
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 96 96"
      stroke={ink}
      strokeWidth="3.6"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      {body}
    </svg>
  );
}
