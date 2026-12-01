// 숫자: 항목별 지출 대비 예산 막대. 점 한 줄이 예산을 얼마나 썼는지 보이고, 줄 끝의 고리가 예산선입니다.
import { Card, Dot, Plot, type WidgetProps } from "./_kit.tsx";

const T = {
  en: {
    title: "Spending vs budget",
    period: "November",
    rows: [
      { name: "Food", now: "$410", goal: "$500", pct: 82 },
      { name: "Transport", now: "$162", goal: "$300", pct: 54 },
      { name: "Subscriptions", now: "$58", goal: "$60", pct: 97 },
    ],
  },
  ko: {
    title: "예산 대비 지출",
    period: "11월",
    rows: [
      { name: "식비", now: "41만", goal: "50만", pct: 82 },
      { name: "교통", now: "16만", goal: "30만", pct: 54 },
      { name: "구독", now: "5.8만", goal: "6만", pct: 97 },
    ],
  },
};
const N = 52;

export function TargetWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="medium" title={t.title} icon="target" sub={t.period}>
      <ul className="wg-list" style={{ flex: 1, justifyContent: "space-around", gap: 4 }}>
        {t.rows.map((r, i) => {
          const on = Math.round((r.pct / 100) * (N - 1));
          return (
            <li key={r.name} style={{ display: "flex", flexDirection: "column", gap: 3 }}>
              <div style={{ display: "flex", alignItems: "baseline", gap: 6, fontSize: 11.5 }}>
                <span style={{ flex: 1, fontWeight: 600 }}>{r.name}</span>
                <span style={{ fontVariantNumeric: "tabular-nums", color: "var(--wg-mute)" }}>
                  {r.now} / {r.goal}
                </span>
                <b style={{ width: 34, textAlign: "right", fontVariantNumeric: "tabular-nums" }}>{r.pct}%</b>
              </div>
              <div style={{ display: "flex", height: 10 }}>
              <Plot w={380} h={10} label={`${r.name} ${r.pct}%`} anchor="xMinYMid">
                {Array.from({ length: N - 1 }, (_, k) => (k <= on ? <Dot key={k} x={4 + k * 7.3} y={5} r={2.4} c={k + i * 3} o={0.4 + 0.6 * (k / on)} /> : <Dot key={k} x={4 + k * 7.3} y={5} r={1.5} off />))}
                <circle cx={4 + (N - 1) * 7.3} cy={5} r={4} fill="none" stroke="var(--wg-on)" strokeWidth="1.3" />
              </Plot>
              </div>
            </li>
          );
        })}
      </ul>
    </Card>
  );
}
