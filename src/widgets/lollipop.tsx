// 비교: 서비스별 오류 건수. 줄기는 점선, 머리는 큰 점. 가장 많은 서비스를 고리로 짚습니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Errors", period: "By service", note: "errors in 24 hours", label: "Errors by service in the last 24 hours", days: ["API", "Auth", "Web", "Push", "Pay"] },
  ko: { title: "오류 건수", period: "서비스별", note: "최근 24시간 오류", label: "최근 24시간 서비스별 오류 건수", days: ["API", "인증", "웹", "푸시", "결제"] },
};
const VALUES = [62, 48, 34, 27, 21];
const TOTAL = VALUES.reduce((a, b) => a + b, 0);

export function LollipopWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="bars" sub={t.period}>
      <Stat value={TOTAL} delta={-12} invert note={t.note} />
      <Plot w={168} h={86} label={t.label} anchor="xMidYMax">
        {VALUES.map((v, i) => {
          const x = 17 + i * 33.5;
          const top = 66 - (v / 70) * 54;
          const stems = Math.floor((66 - top) / 6);
          return (
            <g key={i}>
              {Array.from({ length: stems }, (_, j) => (
                <Dot key={j} x={x} y={66 - j * 6} r={1.4} c={i * 6 + j} o={0.5} />
              ))}
              <Dot x={x} y={top} r={5} c={i * 6 + stems} />
              {i === 0 && <circle cx={x} cy={top} r={9} fill="none" stroke="var(--wg-on)" strokeWidth="1.2" opacity="0.6" />}
              <text x={x} y={82} textAnchor="middle">
                {t.days[i]}
              </text>
            </g>
          );
        })}
      </Plot>
    </Card>
  );
}
