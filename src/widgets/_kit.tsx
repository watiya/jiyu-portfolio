// 위젯 공통 틀. 모든 위젯이 이 파일 하나를 함께 씁니다. 위젯을 가져갈 때는 이 파일도 같은 폴더에 둡니다.
// 외부 패키지 없이 React 만 씁니다. 색, 글꼴, 모서리, 모션은 전부 CSS 변수에서 읽고, 변수가 없으면 아래 기본값으로 돕니다.
// 읽는 변수: --accent-default --accent-secondary --accent-on --card-bg --card-line --card-radius
//           --text-default --text-muted --text-subtle --line-default --font-body --font-heading --font-mono
//           --duration-1 --duration-2 --duration-3 --ease-emphasis
import { useEffect, useState, type CSSProperties, type ReactNode } from "react";

export type Lang = "en" | "ko";
export type WidgetState = "default" | "loading" | "empty" | "error";
export type WidgetSize = "small" | "medium" | "large";

/** 모든 위젯이 받는 값. 크기는 위젯마다 정해져 있고, 칸은 바깥 격자가 정합니다 */
export type WidgetProps = {
  /** 격자 안 순서. 등장 때 엇갈려 나타나는 간격에 씁니다 */
  index?: number;
  /** 채움 스타일: 카드 전체가 강조색 */
  filled?: boolean;
  state?: WidgetState;
  lang?: Lang;
  /** 오류 상태의 「다시 시도」. 없으면 버튼을 그리지 않습니다 */
  onRetry?: () => void;
};

const UI = {
  en: { loading: "Loading", empty: "Nothing to show yet", error: "Could not load", retry: "Retry" },
  ko: { loading: "불러오는 중", empty: "표시할 기록 없음", error: "불러오지 못함", retry: "다시 시도" },
};

// 머리 아이콘 타일에 쓰는 16px 선 아이콘
const ICONS = {
  download: "M8 2v8M4.5 7L8 10.5 11.5 7M3 13h10",
  users: "M6 7a2.5 2.5 0 100-5 2.5 2.5 0 000 5zM1.5 14c0-2.5 2-4 4.5-4s4.5 1.5 4.5 4M11 3.2a2.2 2.2 0 010 4M12.5 10.2c1.3.5 2 1.7 2 3.8",
  trend: "M2 12l4-4 3 2.5L14 4M10.5 4H14v3.5",
  target: "M8 14.5a6.5 6.5 0 100-13 6.5 6.5 0 000 13zM8 11a3 3 0 100-6 3 3 0 000 6z",
  list: "M5 4h9M5 8h9M5 12h9M2 4h.01M2 8h.01M2 12h.01",
  bars: "M3 13V8M8 13V3M13 13V6",
  pie: "M8 2a6 6 0 106 6H8V2z",
  ring: "M8 14.5A6.5 6.5 0 118 1.5a6.5 6.5 0 010 13zM8 5v3.2l2 1.3",
  gauge: "M2.5 12a5.5 5.5 0 1111 0M8 12l2.5-3.5",
  calendar: "M3 4h10v9H3zM3 7h10M6 2v3M10 2v3",
  grid: "M2.5 2.5h4v4h-4zM9.5 2.5h4v4h-4zM2.5 9.5h4v4h-4zM9.5 9.5h4v4h-4z",
  heart: "M8 13.5S2.5 10 2.5 6a2.8 2.8 0 015.5-.8A2.8 2.8 0 0113.5 6c0 4-5.5 7.5-5.5 7.5z",
  steps: "M2 12h3V8h3V5h3V3h3",
} as const;
export type IconName = keyof typeof ICONS;

/** 점 하나. c 는 가로 순서라 등장 때 왼쪽부터 차례로 켜집니다. off 는 바탕 점이라 움직이지 않습니다 */
export function Dot({ x, y, r = 2, c = 0, o, fill = "var(--wg-on)", off = false }: { x: number; y: number; r?: number; c?: number; o?: number; fill?: string; off?: boolean }) {
  if (off) return <circle cx={x} cy={y} r={r} fill="var(--wg-off)" />;
  return <circle className="wg-dot" cx={x} cy={y} r={r} fill={fill} opacity={o} style={{ "--c": c } as CSSProperties} />;
}

/** 차트 그림판. viewBox 의 크기만 정하면 남는 칸에 맞춰 줄고 늘어납니다 */
export function Plot({ w, h, label, children, anchor = "xMidYMid" }: { w: number; h: number; label: string; children: ReactNode; anchor?: string }) {
  return (
    <svg className="wg-svg" viewBox={`0 0 ${w} ${h}`} preserveAspectRatio={`${anchor} meet`} role="img" aria-label={label}>
      {children}
    </svg>
  );
}

/** 굴러가는 숫자. 숫자 칸마다 0~9 가 쌓여 있고, 처음 그려질 때 제 자리까지 올라갑니다 */
function Roll({ text }: { text: string }) {
  const [armed, setArmed] = useState(false);
  useEffect(() => {
    const id = requestAnimationFrame(() => setArmed(true));
    return () => cancelAnimationFrame(id);
  }, []);
  let k = 0;
  return (
    <span className="wg-roll" role="img" aria-label={text}>
      {[...text].map((ch, i) => {
        if (!/\d/.test(ch)) return <span key={i} className="wg-ch" aria-hidden="true">{ch}</span>;
        const n = Number(ch);
        const delay = k++;
        return (
          <span key={i} className="wg-d" aria-hidden="true">
            <span className="wg-d__s" style={{ transform: `translateY(${armed ? -n * 10 : 0}%)`, "--k": delay } as CSSProperties}>
              {Array.from({ length: 10 }, (_, d) => (
                <b key={d}>{d}</b>
              ))}
            </span>
          </span>
        );
      })}
    </span>
  );
}

const fmt = (v: number, decimals = 0) => new Intl.NumberFormat("en-US", { minimumFractionDigits: decimals, maximumFractionDigits: decimals }).format(v);

/** 증감 배지. 양수는 초록 위 화살표, 음수는 빨강 아래 화살표 */
export function Delta({ v, unit = "%", invert = false }: { v: number; unit?: string; invert?: boolean }) {
  const up = v >= 0;
  // 값이 낮을수록 좋은 지표(응답 시간, 오류)는 invert 로 색만 뒤집는다. 화살표는 값의 방향 그대로
  const good = invert ? !up : up;
  return (
    <span className="wg-delta" data-good={good}>
      <svg width="8" height="8" viewBox="0 0 8 8" aria-hidden="true">
        <path d={up ? "M4 1l3 5H1z" : "M4 7L1 2h6z"} fill="currentColor" />
      </svg>
      {Math.abs(v)}
      {unit}
    </span>
  );
}

/** 큰 숫자 한 줄: 굴러가는 값, 단위, 증감 배지 */
export function Stat({ value, decimals = 0, prefix = "", suffix = "", unit, delta, deltaUnit, invert, note }: { value: number; decimals?: number; prefix?: string; suffix?: string; unit?: string; delta?: number; deltaUnit?: string; invert?: boolean; note?: string }) {
  return (
    <div className="wg-stat">
      <div className="wg-stat__row">
        <span className="wg-val">
          <Roll text={prefix + fmt(value, decimals) + suffix} />
          {unit && <span className="wg-unit">{unit}</span>}
        </span>
        {delta !== undefined && <Delta v={delta} unit={deltaUnit} invert={invert} />}
      </div>
      {note && <span className="wg-note">{note}</span>}
    </div>
  );
}

/** 값이 가운데에 놓이는 링·도넛용 글자 */
export function Center({ value, decimals = 0, suffix = "", note, low = false }: { value: number; decimals?: number; suffix?: string; note?: string; low?: boolean }) {
  return (
    <div className="wg-center" data-low={low || undefined}>
      <span className="wg-val wg-val--c">
        <Roll text={fmt(value, decimals) + suffix} />
      </span>
      {note && <span className="wg-note">{note}</span>}
    </div>
  );
}

// 불러오는 중, 빈, 오류 상태가 같이 쓰는 점 바탕
const SKEL = { small: [24, 9], medium: [54, 8], large: [54, 22] } as const;
function DotField({ size, wave }: { size: WidgetSize; wave?: boolean }) {
  const [cols, rows] = SKEL[size];
  return (
    <svg className="wg-svg wg-field" viewBox={`0 0 ${cols * 7} ${rows * 7}`} preserveAspectRatio="xMidYMid meet" aria-hidden="true">
      {Array.from({ length: rows }, (_, r) =>
        Array.from({ length: cols }, (_, c) => (
          <circle key={`${r}-${c}`} className={wave ? "wg-wave" : undefined} cx={c * 7 + 3.5} cy={r * 7 + 3.5} r={1.6} fill="var(--wg-off)" style={wave ? ({ "--w": c + r } as CSSProperties) : undefined} />
        )),
      )}
    </svg>
  );
}

export type Foot = { label: string; value: string };

export function Card({
  size,
  title,
  icon,
  sub,
  ranges,
  range = 0,
  onRange,
  index = 0,
  filled = false,
  state = "default",
  lang = "en",
  onRetry,
  foot,
  children,
}: WidgetProps & { size: WidgetSize; title: string; icon: IconName; sub: string; foot?: Foot[]; children: ReactNode; ranges?: string[]; range?: number; onRange?: (i: number) => void }) {
  const S = UI[lang];
  return (
    <article className="wg" data-size={size} data-filled={filled || undefined} data-state={state} aria-label={title} aria-busy={state === "loading" || undefined} style={{ "--wg-i": index } as CSSProperties}>
      <style href="wg-kit" precedence="default">
        {CSS}
      </style>
      <header className="wg-head">
        <span className="wg-ico" aria-hidden="true">
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <path d={ICONS[icon]} />
          </svg>
        </span>
        <div className="wg-ttl">
          <h3 className="wg-title">{title}</h3>
          <span className="wg-sub">{sub}</span>
        </div>
        {ranges && (
          <div className="wg-seg" role="tablist" aria-label={title}>
            {ranges.map((r, i) => (
              <button key={r} type="button" role="tab" aria-selected={i === range} onClick={() => onRange?.(i)}>
                {r}
              </button>
            ))}
          </div>
        )}
      </header>
      <div className="wg-body">
        {state === "default" && children}
        {state === "loading" && (
          <>
            <span className="wg-sr">{S.loading}</span>
            <div className="wg-sk" style={{ width: "46%", height: 28 }} />
            <div className="wg-sk" style={{ width: "30%", height: 10 }} />
            <DotField size={size} wave />
          </>
        )}
        {(state === "empty" || state === "error") && (
          <>
            <DotField size={size} />
            <div className="wg-msg" role={state === "error" ? "alert" : undefined}>
              <span className="wg-msg__dot" data-kind={state} aria-hidden="true" />
              <span>{state === "empty" ? S.empty : S.error}</span>
              {state === "error" && onRetry && (
                <button type="button" className="wg-retry" onClick={onRetry}>
                  {S.retry}
                </button>
              )}
            </div>
          </>
        )}
      </div>
      {foot && state === "default" && (
        <footer className="wg-foot">
          {foot.map((f) => (
            <div key={f.label}>
              <span className="wg-note">{f.label}</span>
              <b>{f.value}</b>
            </div>
          ))}
        </footer>
      )}
    </article>
  );
}

const CSS = `
.wg{--wg-base:var(--accent-default,#3b5bdb);--wg-on:var(--wg-base);--wg-on2:var(--accent-secondary,#e8590c);--wg-fg:var(--text-default,#16181d);--wg-mute:var(--text-muted,#555b68);--wg-sub:var(--text-subtle,#7a8090);--wg-line:var(--card-line,var(--line-default,#e3e5ea));--wg-off:color-mix(in oklab,var(--wg-fg) 13%,transparent);--wg-dim:color-mix(in oklab,var(--wg-fg) 34%,transparent);--wg-pos:color-mix(in oklab,oklch(0.64 0.17 150) 72%,var(--wg-fg));--wg-neg:color-mix(in oklab,oklch(0.62 0.21 25) 78%,var(--wg-fg));
position:relative;box-sizing:border-box;width:100%;height:100%;min-width:0;display:flex;flex-direction:column;gap:8px;padding:14px;overflow:hidden;
background:var(--card-bg,#fff);color:var(--wg-fg);border:1px solid var(--wg-line);border-radius:var(--card-radius,16px);
font-family:var(--font-body,system-ui,sans-serif);font-size:12px;line-height:1.3;
transition:transform var(--duration-2,200ms) var(--ease-emphasis,ease),background-color var(--duration-2,200ms) ease,color var(--duration-2,200ms) ease,border-color var(--duration-2,200ms) ease,border-radius var(--duration-2,200ms) ease;
animation:wg-in calc(var(--duration-3,320ms)*1.3) var(--ease-emphasis,ease) backwards;animation-delay:calc(var(--wg-i,0)*var(--duration-1,120ms)*.5)}
.wg:hover{transform:translateY(-2px)}
.wg[data-size=large]{padding:16px;gap:10px}
.wg[data-filled]{--wg-on:var(--wg-fg);--wg-on2:color-mix(in oklab,var(--wg-fg) 58%,transparent);--wg-fg:var(--accent-on,#fff);--wg-mute:color-mix(in oklab,var(--wg-fg) 80%,transparent);--wg-sub:color-mix(in oklab,var(--wg-fg) 64%,transparent);--wg-off:color-mix(in oklab,var(--wg-fg) 22%,transparent);--wg-dim:color-mix(in oklab,var(--wg-fg) 46%,transparent);--wg-pos:var(--wg-fg);--wg-neg:var(--wg-fg);background:var(--wg-base);border-color:transparent}
.wg[data-filled]::before{content:"";position:absolute;inset:0;pointer-events:none;background:linear-gradient(150deg,color-mix(in oklab,#fff 18%,transparent),transparent 46%)}
.wg>*{position:relative}
.wg-head{display:flex;align-items:center;gap:8px;min-width:0}
.wg-ico{flex:none;display:grid;place-items:center;width:28px;height:28px;border-radius:50%;color:var(--wg-on);background:color-mix(in oklab,var(--wg-on) 14%,transparent)}
.wg[data-filled] .wg-ico{background:color-mix(in oklab,var(--wg-fg) 20%,transparent)}
.wg-ttl{flex:1;min-width:0;display:flex;flex-direction:column;gap:1px}
.wg-title{margin:0;font:600 12.5px/1.2 var(--font-body,system-ui,sans-serif);letter-spacing:0;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wg-sub{color:var(--wg-sub);font-size:10.5px;line-height:1.25;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wg-seg{flex:none;display:flex;gap:1px;padding:2px;border:1px solid var(--wg-line);border-radius:999px;position:relative;z-index:2}
.wg-seg button{padding:2px 7px;border:0;border-radius:999px;background:transparent;color:var(--wg-mute);font:500 10px/1.3 var(--font-mono,ui-monospace,monospace);cursor:pointer;white-space:nowrap}
.wg-seg button[aria-selected=true]{background:var(--wg-fg);color:var(--card-bg,#fff)}
.wg[data-filled] .wg-seg{border-color:color-mix(in oklab,var(--wg-fg) 36%,transparent)}
.wg[data-filled] .wg-seg button[aria-selected=true]{background:var(--wg-fg);color:var(--wg-base)}
.wg-seg button:focus-visible{outline:2px solid var(--wg-on);outline-offset:1px}
.wg-body{position:relative;flex:1 1 0;min-height:0;display:flex;flex-direction:column;gap:8px}
.wg-row{flex:1 1 0;min-height:0;display:flex;gap:12px;align-items:stretch}
.wg-svg{display:block;flex:1 1 0;min-height:0;min-width:0;width:100%;overflow:visible}
.wg-svg text{font-family:var(--font-mono,ui-monospace,monospace);font-size:9px;fill:var(--wg-sub)}
.wg-stat{display:flex;flex-direction:column;gap:2px;min-width:0}
.wg-stat__row{display:flex;align-items:center;flex-wrap:wrap;gap:4px 8px}
.wg-val{display:inline-flex;align-items:baseline;gap:4px;font-family:var(--font-heading,inherit);font-style:normal;font-weight:var(--heading-weight,600);font-size:30px;letter-spacing:-.02em;font-variant-numeric:tabular-nums;white-space:nowrap}
.wg[data-size=large] .wg-val{font-size:40px}
.wg-val--c{font-size:28px}
.wg[data-size=large] .wg-val--c{font-size:34px}
.wg-unit{font:500 12px var(--font-body,system-ui,sans-serif);letter-spacing:0;color:var(--wg-mute)}
.wg-note{display:block;color:var(--wg-sub);font-size:10.5px;line-height:1.3}
.wg-roll{display:inline-flex;line-height:1.1}
.wg-ch{display:inline-block;height:1.1em}
.wg-d{display:inline-block;height:1.1em;overflow:hidden}
.wg-d__s{display:block;transition:transform calc(var(--duration-3,320ms)*2.4) var(--ease-emphasis,cubic-bezier(.2,0,0,1));transition-delay:calc(var(--k,0)*var(--duration-1,120ms)*.4)}
.wg-d__s b{display:block;height:1.1em;font-weight:inherit}
.wg-delta{display:inline-flex;align-items:center;gap:3px;padding:1px 6px;border-radius:999px;font:600 10.5px/1.4 var(--font-body,system-ui,sans-serif);font-variant-numeric:tabular-nums;color:var(--wg-pos);background:color-mix(in oklab,var(--wg-pos) 14%,transparent)}
.wg-delta[data-good=false]{color:var(--wg-neg);background:color-mix(in oklab,var(--wg-neg) 14%,transparent)}
.wg[data-filled] .wg-delta{background:color-mix(in oklab,var(--wg-fg) 20%,transparent)}
.wg-center[data-low]{justify-content:flex-end;padding-bottom:2px}
.wg-center{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:1px;text-align:center;pointer-events:none}
.wg-foot{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:8px;padding-top:10px;border-top:1px solid var(--wg-line)}
.wg[data-filled] .wg-foot{border-top-color:color-mix(in oklab,var(--wg-fg) 26%,transparent)}
.wg-foot b{display:block;margin-top:2px;font:600 13px/1.2 var(--font-body,system-ui,sans-serif);font-variant-numeric:tabular-nums;overflow:hidden;text-overflow:ellipsis;white-space:nowrap}
.wg-dot{transform-box:fill-box;transform-origin:center;animation:wg-pop calc(var(--duration-3,320ms)*1.4) var(--ease-emphasis,ease) backwards;animation-delay:calc(var(--wg-i,0)*var(--duration-1,120ms)*.5 + var(--c,0)*var(--duration-1,120ms)*.09)}
.wg-sr{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}
.wg-sk{border-radius:6px;background:var(--wg-off);animation:wg-pulse calc(var(--duration-3,320ms)*4) ease-in-out infinite alternate}
.wg-wave{animation:wg-pulse calc(var(--duration-3,320ms)*4) ease-in-out infinite alternate;animation-delay:calc(var(--w,0)*var(--duration-1,120ms)*.5)}
.wg-field{flex:1 1 0}
.wg-msg{position:absolute;inset:0;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:6px;text-align:center;color:var(--wg-mute);font-weight:500;font-size:12px}
.wg-msg__dot{width:8px;height:8px;border-radius:50%;background:var(--wg-sub)}
.wg-msg__dot[data-kind=error]{background:var(--wg-neg)}
.wg-retry{margin-top:2px;padding:4px 12px;border:1px solid var(--wg-dim);border-radius:999px;font:600 11px var(--font-body,system-ui,sans-serif);color:var(--wg-fg);background:transparent;cursor:pointer}
.wg-retry:hover{background:color-mix(in oklab,var(--wg-fg) 8%,transparent)}
.wg-retry:focus-visible{outline:2px solid var(--wg-on);outline-offset:2px}
.wg-list{list-style:none;margin:0;padding:0;display:flex;flex-direction:column}
.wg{container:wg/inline-size}
@container wg (max-width:210px){.wg-seg{display:none}.wg-sub{display:none}.wg-head{gap:7px}.wg-legend{display:none}.wg-wf .wg-delta{display:none}.wg-wf .wg-val{font-size:22px}.wg-wf>div:first-child{flex-basis:54%!important}}
@keyframes wg-in{from{opacity:0;transform:translateY(10px) scale(.98)}}
@keyframes wg-pop{from{opacity:0;transform:scale(.15)}}
@keyframes wg-pulse{from{opacity:.35}to{opacity:1}}
@media (prefers-reduced-motion:reduce){.wg,.wg *{animation:none!important;transition:none!important}.wg:hover{transform:none}}
`;
