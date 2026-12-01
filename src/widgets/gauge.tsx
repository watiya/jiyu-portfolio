// 원형: 예산 사용률 게이지. 반원 점 네 겹이 왼쪽부터 짙어지며 채워지고, 끝 점에 고리를 겁니다.
import { Card, Center, Dot, Plot, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Budget used", period: "This month", note: "of $4,000", label: "68 percent of the monthly budget used" },
  ko: { title: "예산 사용", period: "이번 달", note: "월 예산 400만 원 중", label: "월 예산의 68퍼센트 사용" },
};
const FRAC = 0.68;
const RINGS = [
  { r: 76, n: 40 },
  { r: 67, n: 35 },
  { r: 58, n: 30 },
  { r: 49, n: 26 },
];

export function GaugeWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const tip = Math.PI + FRAC * Math.PI;
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="gauge" sub={t.period}>
      <div style={{ position: "relative", flex: "1 1 0", minHeight: 0, display: "flex" }}>
        <Plot w={168} h={92} label={t.label} anchor="xMidYMax">
          {RINGS.map(({ r, n }) =>
            Array.from({ length: n + 1 }, (_, k) => {
              const f = k / n;
              const a = Math.PI + f * Math.PI;
              const on = f <= FRAC;
              return <Dot key={`${r}-${k}`} x={84 + Math.cos(a) * r} y={86 + Math.sin(a) * r} r={on ? 2.1 : 1.5} c={Math.round(f * 30)} o={on ? 0.3 + 0.7 * (f / FRAC) : undefined} off={!on} />;
            }),
          )}
          <circle cx={84 + Math.cos(tip) * 76} cy={86 + Math.sin(tip) * 76} r={6} fill="none" stroke="var(--wg-on)" strokeWidth="1.4" />
        </Plot>
        <div style={{ position: "absolute", left: 0, right: 0, bottom: 0, height: "62%" }}>
          <Center low value={68} suffix="%" note={t.note} />
        </div>
      </div>
    </Card>
  );
}
