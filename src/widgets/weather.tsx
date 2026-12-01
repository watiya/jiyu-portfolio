// 생활: 한 주 기온. 날마다 점 기둥이 최저에서 최고까지 서고, 오늘만 진하게 칩니다.
// 오른쪽 세그먼트로 최고와 최저 기온을 바꿔 봅니다.
import { useState } from "react";
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Temperature", sub: "Seoul, this week", ranges: ["High", "Low"], note: ["today's high", "today's low"], label: "Daily temperature range for a week", days: ["M", "T", "W", "T", "F", "S", "S"] },
  ko: { title: "주간 기온", sub: "서울, 이번 주", ranges: ["최고", "최저"], note: ["오늘 최고", "오늘 최저"], label: "일주일 일별 기온 범위", days: ["월", "화", "수", "목", "금", "토", "일"] },
};
const LOW = [-3, -1, 0, -4, -6, -2, 1];
const HIGH = [4, 6, 8, 3, 1, 5, 9];
const TODAY = 3;
const MIN = -8;
const ROWS = 12;

export function WeatherWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const [r, setR] = useState(0);
  const val = (r === 0 ? HIGH : LOW)[TODAY];
  const row = (v: number) => Math.round(((v - MIN) / (11 - MIN)) * (ROWS - 1));
  return (
    <Card {...p} lang={lang} size="medium" title={t.title} icon="trend" sub={t.sub} ranges={t.ranges} range={r} onRange={setR}>
      <div className="wg-row" style={{ gap: 14 }}>
        <div style={{ flex: "0 0 96px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <Stat value={val} suffix="°" note={t.note[r]} />
        </div>
        <Plot w={250} h={110} label={t.label}>
          {t.days.map((d, i) => {
            const x = 18 + i * 36;
            const lo = row(LOW[i]);
            const hi = row(HIGH[i]);
            const mark = row((r === 0 ? HIGH : LOW)[i]);
            return (
              <g key={i}>
                {Array.from({ length: ROWS }, (_, k) => {
                  const y = 8 + (ROWS - 1 - k) * 7;
                  if (k < lo || k > hi) return <Dot key={k} x={x} y={y} r={1} off />;
                  return <Dot key={k} x={x} y={y} r={k === mark ? 3 : 2} c={i * 3 + k} o={i === TODAY ? 1 : 0.4} />;
                })}
                <text x={x} y={106} textAnchor="middle">
                  {d}
                </text>
              </g>
            );
          })}
        </Plot>
      </div>
    </Card>
  );
}
