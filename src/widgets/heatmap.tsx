// 분포: 예약 달력. 18주를 요일 줄로 깔고, 예약이 많은 날일수록 점이 커지고 짙어집니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: {
    title: "Booked nights",
    period: "Last 18 weeks",
    unit: "nights",
    note: "nights booked in the period",
    label: "Booked rooms per day for 18 weeks",
    months: [["Aug", 0], ["Sep", 4], ["Oct", 9], ["Nov", 13]] as [string, number][],
    days: ["Mon", "Wed", "Fri"],
    less: "less",
    more: "more",
    foot: [
      { label: "Longest stay", value: "6 nights" },
      { label: "Busiest day", value: "Sat" },
      { label: "Average stay", value: "2.4" },
    ],
  },
  ko: {
    title: "예약 달력",
    period: "최근 18주",
    unit: "박",
    note: "기간 중 예약된 숙박",
    label: "18주 동안 하루별 예약 객실 수",
    months: [["8월", 0], ["9월", 4], ["10월", 9], ["11월", 13]] as [string, number][],
    days: ["월", "수", "금"],
    less: "적음",
    more: "많음",
    foot: [
      { label: "최장 숙박", value: "6박" },
      { label: "가장 바쁜 요일", value: "토" },
      { label: "평균 숙박", value: "2.4박" },
    ],
  },
};
const WEEKS = 18;
const PITCH = 19.5;
const X0 = 24;
const Y0 = 22;
const SIZE = [1.8, 3.2, 4.8, 6.4, 8];

// 같은 칸은 늘 같은 값이 나오는 간단한 해시. 주말과 최근 주가 조금 더 진합니다
function level(w: number, d: number) {
  const h = Math.abs(Math.sin(w * 12.9898 + d * 78.233) * 43758.5453) % 1;
  const s = h * 0.75 + (d >= 5 ? 0.18 : 0) + (w / WEEKS) * 0.28 - 0.1;
  return s < 0.22 ? 0 : s < 0.4 ? 1 : s < 0.58 ? 2 : s < 0.76 ? 3 : 4;
}

export function HeatmapWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="large" title={t.title} icon="calendar" sub={t.period} foot={t.foot}>
      <Stat value={412} unit={t.unit} delta={9.6} note={t.note} />
      <Plot w={380} h={190} label={t.label} anchor="xMidYMax">
        {t.months.map(([m, w]) => (
          <text key={m} x={X0 + w * PITCH - 4} y={10}>
            {m}
          </text>
        ))}
        {t.days.map((d, i) => (
          <text key={d} x={0} y={Y0 + i * 2 * PITCH + 3}>
            {d}
          </text>
        ))}
        {Array.from({ length: WEEKS }, (_, w) =>
          Array.from({ length: 7 }, (_, d) => {
            const lv = level(w, d);
            const x = X0 + w * PITCH + 6;
            const y = Y0 + d * PITCH;
            return lv === 0 ? <Dot key={`${w}-${d}`} x={x} y={y} r={SIZE[0]} off /> : <Dot key={`${w}-${d}`} x={x} y={y} r={SIZE[lv]} c={w * 2 + d} o={0.3 + lv * 0.175} />;
          }),
        )}
        <text x={X0} y={184}>
          {t.less}
        </text>
        {SIZE.map((r, i) => (i === 0 ? <circle key={i} cx={X0 + 40} cy={181} r={r} fill="var(--wg-off)" /> : <circle key={i} cx={X0 + 40 + i * 16} cy={181} r={r * 0.7} fill="var(--wg-on)" opacity={0.3 + i * 0.175} />))}
        <text x={X0 + 40 + 5 * 16} y={184}>
          {t.more}
        </text>
      </Plot>
    </Card>
  );
}
