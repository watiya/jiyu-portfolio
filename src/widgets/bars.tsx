// 비교: 요일별 클릭. 막대는 점 세 줄 폭이고, 가장 높은 요일만 진하게 칩니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Clicks by day", period: "This week", note: "ad clicks this week", days: ["M", "T", "W", "T", "F", "S", "S"], label: "Ad clicks per weekday" },
  ko: { title: "요일별 클릭", period: "이번 주", note: "이번 주 광고 클릭", days: ["월", "화", "수", "목", "금", "토", "일"], label: "요일별 광고 클릭 수" },
};
const DAYS = [32, 44, 38, 52, 47, 64, 41];

export function BarsWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const max = Math.max(...DAYS);
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="bars" sub={t.period}>
      <Stat value={9.4} decimals={1} suffix="K" delta={4.6} note={t.note} />
      <Plot w={168} h={86} label={t.label} anchor="xMidYMax">
        {DAYS.map((v, i) => {
          const rows = Math.max(1, Math.round((v / max) * 10));
          const peak = v === max;
          return (
            <g key={i}>
              {Array.from({ length: rows }, (_, j) =>
                [0, 1, 2].map((k) => <Dot key={`${j}-${k}`} x={4 + i * 24 + k * 6} y={64 - j * 6} r={2.2} c={i * 3 + k} o={peak ? 1 : 0.42} />),
              )}
              <text x={10 + i * 24} y={82} textAnchor="middle">
                {t.days[i]}
              </text>
            </g>
          );
        })}
      </Plot>
    </Card>
  );
}
