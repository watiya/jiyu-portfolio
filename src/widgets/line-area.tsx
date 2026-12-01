// 추세: 매출 추이 선과 면. 선은 큰 점, 면은 아래로 갈수록 옅어지는 점, 선 위쪽은 바탕 점입니다.
// 오른쪽 세그먼트로 4주, 12주, 26주를 바꿉니다.
import { useState } from "react";
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: {
    title: "Revenue",
    sub: "Net sales per week",
    ranges: ["4W", "12W", "26W"],
    note: "sales in the latest week",
    label: "Weekly revenue",
    foot: [
      { label: "Peak week", value: "$72K" },
      { label: "Average", value: "$49K" },
      { label: "Best day", value: "Sat" },
    ],
  },
  ko: {
    title: "매출 추이",
    sub: "주별 순매출",
    ranges: ["4주", "12주", "26주"],
    note: "가장 최근 주의 매출",
    label: "주별 매출",
    foot: [
      { label: "최고 주", value: "7,240만" },
      { label: "평균", value: "4,900만" },
      { label: "가장 많은 요일", value: "토" },
    ],
  },
};
// 단위는 만 원 기준 천 단위 값. 영어는 달러 K 로 읽는다
const SERIES = [
  [5.9, 6.2, 6.6, 7.2],
  [3.1, 3.4, 3.3, 3.9, 4.2, 4.0, 4.8, 5.1, 5.0, 5.9, 6.6, 7.2],
  Array.from({ length: 26 }, (_, i) => 2.2 + i * 0.19 + Math.sin(i * 0.9) * 0.35),
];
const DELTA = [8.1, 12.4, 41.6];
const COLS = 47;
const ROWS = 24;

// 마디 사이를 코사인으로 이어 부드러운 선을 만든다
function at(data: number[], col: number) {
  const x = (col / (COLS - 1)) * (data.length - 1);
  const i = Math.min(data.length - 2, Math.floor(x));
  const f = (1 - Math.cos((x - i) * Math.PI)) / 2;
  return data[i] * (1 - f) + data[i + 1] * f;
}

export function LineAreaWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const [r, setR] = useState(1);
  const data = SERIES[r];
  const last = data[data.length - 1];
  const lo = Math.min(...data) - 0.4;
  const hi = Math.max(...data) + 0.4;
  const row = (v: number) => Math.round(((v - lo) / (hi - lo)) * (ROWS - 1));
  const y = (k: number) => 8 + (ROWS - 1 - k) * 8;
  const end = data.length;
  const labels = [`${lang === "ko" ? "" : "W"}1${lang === "ko" ? "주" : ""}`, `${lang === "ko" ? "" : "W"}${Math.round(end / 2)}${lang === "ko" ? "주" : ""}`, `${lang === "ko" ? "" : "W"}${end}${lang === "ko" ? "주" : ""}`];
  return (
    <Card {...p} lang={lang} size="large" title={t.title} icon="trend" sub={t.sub} ranges={t.ranges} range={r} onRange={setR} foot={t.foot}>
      {lang === "ko" ? <Stat value={Math.round(last * 1000)} unit="만 원" delta={DELTA[r]} note={t.note} /> : <Stat value={last * 10} decimals={1} prefix="$" suffix="K" delta={DELTA[r]} note={t.note} />}
      <Plot w={380} h={226} label={`${t.label}, ${end}`} anchor="xMidYMax">
        {Array.from({ length: COLS }, (_, c) => {
          const line = row(at(data, c));
          const x = 4 + c * 8;
          const cells = [];
          for (let k = 0; k < ROWS; k++) {
            if (k > line) cells.push(<Dot key={k} x={x} y={y(k)} r={1.1} off />);
            else if (k === line) cells.push(<Dot key={k} x={x} y={y(k)} r={3} c={c} />);
            else cells.push(<Dot key={k} x={x} y={y(k)} r={2} c={c} o={0.1 + 0.32 * (1 - (line - k) / Math.max(1, line))} />);
          }
          return cells;
        })}
        <circle cx={4 + (COLS - 1) * 8} cy={y(row(last))} r={8} fill="none" stroke="var(--wg-on)" strokeWidth="1.4" />
        {[0, 1, 2].map((k) => (
          <text key={k} x={k === 0 ? 4 : k === 1 ? 4 + ((COLS - 1) * 8) / 2 : 4 + (COLS - 1) * 8} y={222} textAnchor={k === 0 ? "start" : k === 1 ? "middle" : "end"}>
            {labels[k]}
          </text>
        ))}
      </Plot>
    </Card>
  );
}
