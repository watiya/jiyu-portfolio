// 분포: 스프린트 진행 와플. 작업 백 건을 아래 왼쪽부터 완료, 진행, 대기 순으로 채웁니다.
import { Card, Dot, Plot, Stat, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Sprint status", period: "Sprint 12", note: "done", names: ["Done", "Doing", "To do"], label: "Sprint tasks: 54 done, 28 in progress, 18 to do out of 100" },
  ko: { title: "스프린트 현황", period: "12번째 스프린트", note: "완료", names: ["완료", "진행", "대기"], label: "작업 100건 중 완료 54, 진행 28, 대기 18" },
};
const SPLIT = [54, 28, 18];
const FILL = ["var(--wg-on)", "var(--wg-on2)", "var(--wg-dim)"];

export function WaffleWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const cells = SPLIT.flatMap((n, g) => Array.from({ length: n }, () => g));
  return (
    <Card {...p} lang={lang} size="small" title={t.title} icon="grid" sub={t.period}>
      <div className="wg-row wg-wf" style={{ gap: 10, alignItems: "center" }}>
        <div style={{ flex: "0 0 56%", minWidth: 0, display: "flex", alignSelf: "stretch" }}>
          <Plot w={90} h={90} label={t.label}>
            {cells.map((g, i) => (
              <Dot key={i} x={4.5 + (i % 10) * 9} y={85.5 - Math.floor(i / 10) * 9} r={3.1} c={(i % 10) + Math.floor(i / 10)} fill={FILL[g]} />
            ))}
          </Plot>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, minWidth: 0, flex: 1 }}>
          <Stat value={54} suffix="%" delta={6} deltaUnit={lang === "ko" ? "%p" : " pts"} note={t.note} />
          <ul className="wg-list wg-legend" style={{ gap: 2 }}>
            {SPLIT.map((n, g) => (
              <li key={g} style={{ display: "flex", alignItems: "center", gap: 5, fontSize: 10.5 }}>
                <i style={{ width: 7, height: 7, borderRadius: "50%", background: FILL[g], flex: "none" }} />
                <span style={{ flex: 1, color: "var(--wg-mute)" }}>{t.names[g]}</span>
                <b style={{ fontVariantNumeric: "tabular-nums" }}>{n}</b>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Card>
  );
}
