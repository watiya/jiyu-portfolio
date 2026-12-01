// 추세: 배포별 응답 시간 계단선. 값은 다음 배포까지 그대로 이어지다가 새 배포에서 한 번에 바뀝니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Response time", period: "p95 by deploy", note: "latest deploy", goal: "300 ms", first: "d1", last: "d8", label: "p95 response time per deploy, 412 down to 264 milliseconds" },
  ko: { title: "응답 시간", period: "배포별 p95", note: "최근 배포", goal: "300ms", first: "1회", last: "8회", label: "배포별 p95 응답 시간, 412에서 264밀리초" },
};
const RATES = [412, 388, 388, 341, 356, 302, 288, 264];
const COLS = 40;
const ROWS = 15;
const row = (v: number) => Math.round(((v - 240) / (430 - 240)) * (ROWS - 1));

export function StepWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const y = (r: number) => 8 + (ROWS - 1 - r) * 6;
  const span = (i: number) => [Math.round((i * COLS) / RATES.length), Math.round(((i + 1) * COLS) / RATES.length) - 1];
  const goalRow = row(300);
  return (
    <Card {...p} lang={lang} size="medium" title={t.title} icon="steps" sub={t.period}>
      <div className="wg-row" style={{ gap: 14 }}>
        <div style={{ flex: "0 0 112px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Stat value={264} unit="ms" delta={-8.3} invert note={t.note} />
        </div>
        <Plot w={250} h={110} label={t.label}>
          {Array.from({ length: COLS / 2 }, (_, k) => (
            <Dot key={`g${k}`} x={3 + k * 12} y={y(goalRow)} r={1} off />
          ))}
          <text x={250} y={y(goalRow) - 4} textAnchor="end">
            {t.goal}
          </text>
          {RATES.map((v, i) => {
            const [a, b] = span(i);
            const r = row(v);
            const prev = i > 0 ? row(RATES[i - 1]) : r;
            const dots = [];
            for (let c = a; c <= b; c++) dots.push(<Dot key={`h${c}`} x={3 + c * 6.1} y={y(r)} r={2.3} c={c} />);
            const lo = Math.min(r, prev);
            const hi = Math.max(r, prev);
            for (let q = lo + 1; q < hi; q++) dots.push(<Dot key={`v${i}-${q}`} x={3 + a * 6.1} y={y(q)} r={1.7} c={a} o={0.55} />);
            return dots;
          })}
          <circle cx={3 + (COLS - 1) * 6.1} cy={y(row(RATES[RATES.length - 1]))} r={6} fill="none" stroke="var(--wg-on)" strokeWidth="1.3" />
          <text x={3} y={108}>
            {t.first}
          </text>
          <text x={250} y={108} textAnchor="end">
            {t.last}
          </text>
        </Plot>
      </div>
    </Card>
  );
}
