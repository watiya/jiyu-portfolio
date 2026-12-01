// 숫자: 주문 수. 큰 숫자 한 줄과 점 막대 열네 개. 지난 칸은 옅게, 마지막 칸만 진하게 칩니다.
// 오른쪽 세그먼트로 7일과 30일을 바꿉니다.
import { useState } from "react";
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Orders", sub: "Orders placed", note: ["vs previous 7 days", "vs previous 30 days"], label: ["Daily orders, last 14 days", "Weekly orders, last 14 weeks"], ranges: ["7D", "30D"] },
  ko: { title: "주문 수", sub: "접수된 주문", note: ["이전 7일 대비", "이전 30일 대비"], label: ["최근 14일 일별 주문", "최근 14주 주별 주문"], ranges: ["7일", "30일"] },
};
const DATA = [
  { value: 592, delta: 2.8, bars: [71, 80, 76, 88, 84, 79, 92, 97, 90, 101, 95, 88, 99, 104] },
  { value: 2486, delta: 6.3, bars: [38, 42, 40, 47, 51, 49, 56, 60, 58, 66, 70, 68, 76, 84] },
];

export function KpiWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const [r, setR] = useState(1);
  const d = DATA[r];
  const max = Math.max(...d.bars);
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="list" sub={t.sub} ranges={t.ranges} range={r} onRange={setR}>
      <Stat value={d.value} delta={d.delta} note={t.note[r]} />
      <Plot w={168} h={80} label={t.label[r]} anchor="xMidYMax">
        {d.bars.map((v, i) => {
          const rows = Math.max(1, Math.round((v / max) * 12));
          return Array.from({ length: rows }, (_, j) => <Dot key={`${i}-${j}`} x={6 + i * 12} y={75 - j * 6} r={2.3} c={i * 2} o={i === d.bars.length - 1 ? 1 : 0.42} />);
        })}
      </Plot>
    </Card>
  );
}
