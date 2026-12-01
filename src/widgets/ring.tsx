// 원형: 객실 점유율 링. 점 두 겹이 시계 방향으로 차오르고, 가운데 숫자가 같이 굴러갑니다.
import { Card, Center, Dot, Plot, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Occupancy", period: "Tonight", note: "18 of 25", label: "Occupancy, 72 percent" },
  ko: { title: "객실 점유율", period: "오늘 밤", note: "25실 중 18", label: "객실 점유율 72퍼센트" },
};
const PCT = 72;
const RINGS = [
  { r: 56, n: 52, o: 1 },
  { r: 46, n: 43, o: 0.55 },
];

export function RingWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="ring" sub={t.period}>
      <div style={{ position: "relative", flex: "1 1 0", minHeight: 0, display: "flex" }}>
        <Plot w={124} h={124} label={t.label}>
          {RINGS.map(({ r, n, o }) =>
            Array.from({ length: n }, (_, k) => {
              const a = -Math.PI / 2 + (k / n) * Math.PI * 2;
              const on = k / n < PCT / 100;
              return <Dot key={`${r}-${k}`} x={62 + Math.cos(a) * r} y={62 + Math.sin(a) * r} r={on ? 2.2 : 1.5} c={Math.round((k / n) * 30)} o={on ? o : undefined} off={!on} />;
            }),
          )}
        </Plot>
        <Center value={PCT} suffix="%" note={t.note} />
      </div>
    </Card>
  );
}
