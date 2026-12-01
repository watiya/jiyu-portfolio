// 원형: 유입 경로 도넛. 점 세 겹 고리를 비율대로 나눠 칠하고, 가운데에 합계가 굴러갑니다.
import { Card, Center, Dot, Plot, type WidgetProps } from "./_kit.tsx";

const T = {
  en: {
    title: "Traffic sources",
    period: "Last 30 days",
    note: "visits",
    names: ["Search", "Social", "Direct"],
    label: "Visits by source: search 42 percent, social 33, direct 25",
    foot: [
      { label: "Top source", value: "Search" },
      { label: "Social growth", value: "+12%" },
      { label: "Bounce rate", value: "38%" },
    ],
  },
  ko: {
    title: "유입 경로",
    period: "최근 30일",
    note: "방문",
    names: ["검색", "소셜", "직접"],
    label: "경로별 방문: 검색 42퍼센트, 소셜 33, 직접 25",
    foot: [
      { label: "가장 큰 경로", value: "검색" },
      { label: "소셜 증가", value: "+12%" },
      { label: "이탈률", value: "38%" },
    ],
  },
};
const SHARE = [42, 33, 25];
const FILL = ["var(--wg-on)", "var(--wg-on2)", "var(--wg-dim)"];
const RINGS = [
  { r: 108, n: 83 },
  { r: 99, n: 76 },
  { r: 90, n: 69 },
];

export function DonutWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const total = 38420;
  const seg = (f: number) => (f < 0.42 ? 0 : f < 0.75 ? 1 : 2);
  return (
    <Card {...p} lang={lang} size="large" title={t.title} icon="pie" sub={t.period} foot={t.foot}>
      <div className="wg-row" style={{ gap: 16, alignItems: "center" }}>
        <div style={{ position: "relative", flex: "1 1 0", minWidth: 0, alignSelf: "stretch", display: "flex" }}>
          <Plot w={240} h={240} label={t.label}>
            {RINGS.map(({ r, n }) =>
              Array.from({ length: n }, (_, k) => {
                const f = k / n;
                const a = -Math.PI / 2 + f * Math.PI * 2;
                return <Dot key={`${r}-${k}`} x={120 + Math.cos(a) * r} y={120 + Math.sin(a) * r} r={2.5} c={Math.round(f * 40)} fill={FILL[seg(f)]} />;
              }),
            )}
          </Plot>
          <Center value={total} note={t.note} />
        </div>
        <ul className="wg-list" style={{ flex: "0 0 38%", gap: 12 }}>
          {SHARE.map((s, i) => (
            <li key={i} style={{ display: "flex", flexDirection: "column", gap: 2 }}>
              <span style={{ display: "flex", alignItems: "center", gap: 6, color: "var(--wg-mute)", fontSize: 11 }}>
                <i style={{ width: 8, height: 8, borderRadius: "50%", background: FILL[i], flex: "none" }} />
                {t.names[i]}
              </span>
              <b style={{ fontSize: 18, fontVariantNumeric: "tabular-nums", fontFamily: "var(--font-heading, inherit)", fontWeight: "var(--heading-weight, 600)", fontStyle: "normal" }}>
                {s}%
                <span style={{ marginLeft: 6, fontFamily: "var(--font-body, system-ui)", fontSize: 10.5, fontWeight: 500, color: "var(--wg-sub)" }}>{Math.round((total * s) / 100).toLocaleString("en-US")}</span>
              </b>
            </li>
          ))}
        </ul>
      </div>
    </Card>
  );
}
