// 분포: 요일과 시간대별 방문. 칸마다 점 하나의 크기가 방문 수입니다. 가장 붐비는 칸은 고리로 짚습니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: {
    title: "Visits by time",
    sub: "Weekday and hour",
    note: "visits in the last 7 days",
    label: "Visits by weekday and time of day, busiest on Saturday evening",
    days: ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"],
    hours: ["0", "6", "12", "18"],
    foot: [
      { label: "Busiest", value: "Sat 8 PM" },
      { label: "Quietest", value: "Tue 4 AM" },
      { label: "Peak share", value: "9%" },
    ],
  },
  ko: {
    title: "시간대별 방문",
    sub: "요일과 시간",
    note: "최근 7일 방문",
    label: "요일과 시간대별 방문 수, 토요일 저녁이 가장 붐빔",
    days: ["월", "화", "수", "목", "금", "토", "일"],
    hours: ["0시", "6시", "12시", "18시"],
    foot: [
      { label: "가장 붐빔", value: "토 20시" },
      { label: "가장 한산함", value: "화 4시" },
      { label: "최고 비중", value: "9%" },
    ],
  },
};
const COLS = 12;
const X0 = 26;
const PITCH_X = 29.5;
const PITCH_Y = 22;

// 낮에 늘고 저녁에 정점을 찍는 모양에 요일 가중을 얹은 값. 같은 칸은 늘 같은 값이 나온다
function level(d: number, c: number) {
  const hour = c * 2 + 1;
  const day = Math.exp(-Math.pow((hour - 20) / 4.2, 2)) * 0.8 + Math.exp(-Math.pow((hour - 12.5) / 3, 2)) * 0.45;
  const wk = d >= 4 ? 1 + (d - 3) * 0.14 : 0.85;
  const jitter = (Math.abs(Math.sin(d * 12.9 + c * 78.2) * 4375.5) % 1) * 0.12;
  return Math.min(1, (day * wk + jitter) / 1.05);
}

export function BubbleWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="large" title={t.title} icon="grid" sub={t.sub} foot={t.foot}>
      <Stat value={24.8} decimals={1} suffix="K" delta={5.2} note={t.note} />
      <Plot w={380} h={190} label={t.label} anchor="xMidYMax">
        {t.hours.map((h, i) => (
          <text key={h} x={X0 + i * 3 * PITCH_X - 8} y={10}>
            {h}
          </text>
        ))}
        {t.days.map((d, i) => (
          <text key={d} x={0} y={30 + i * PITCH_Y + 3}>
            {d}
          </text>
        ))}
        {t.days.map((_, d) =>
          Array.from({ length: COLS }, (_, c) => {
            const v = level(d, c);
            const x = X0 + c * PITCH_X + 8;
            const y = 30 + d * PITCH_Y;
            return <Dot key={`${d}-${c}`} x={x} y={y} r={1.4 + v * 8.6} c={d * 2 + c} o={0.25 + v * 0.75} />;
          }),
        )}
        <circle cx={X0 + 10 * PITCH_X + 8} cy={30 + 5 * PITCH_Y} r={12} fill="none" stroke="var(--wg-on)" strokeWidth="1.4" />
      </Plot>
    </Card>
  );
}
