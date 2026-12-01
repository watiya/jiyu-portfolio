// 생활: 공기질 단계. 다섯 단계 점 줄 위에서 지금 단계만 크게 켜지고, 아래에 이번 주 세 가지 수치를 둡니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Air quality", sub: "Fine dust, now", note: "PM2.5, moderate", label: "Air quality level 3 of 5", levels: ["Good", "Fair", "Moderate", "Poor", "Bad"] },
  ko: { title: "공기질", sub: "초미세먼지, 지금", note: "PM2.5, 보통", label: "공기질 5단계 중 3단계", levels: ["좋음", "양호", "보통", "나쁨", "매우 나쁨"] },
};
const LEVEL = 2;

export function AirWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="gauge" sub={t.sub}>
      <Stat value={28} unit="µg" delta={-6} invert note={t.note} />
      <Plot w={168} h={46} label={t.label} anchor="xMidYMax">
        {t.levels.map((n, i) => {
          const on = i === LEVEL;
          return (
            <g key={n}>
              {Array.from({ length: 4 }, (_, k) => (on || i < LEVEL ? <Dot key={k} x={8 + i * 34 + k * 7} y={14} r={on ? 3 : 2} c={i * 4 + k} o={on ? 1 : 0.4} /> : <Dot key={k} x={8 + i * 34 + k * 7} y={14} r={1.4} off />))}
              <text x={8 + i * 34 + 10} y={40} textAnchor="middle" opacity={on ? 1 : 0.55}>
                {i + 1}
              </text>
            </g>
          );
        })}
        <circle cx={8 + LEVEL * 34 + 10} cy={14} r={15} fill="none" stroke="var(--wg-on)" strokeWidth="1.2" />
      </Plot>
    </Card>
  );
}
