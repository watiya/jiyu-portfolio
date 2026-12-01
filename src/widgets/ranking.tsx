// 숫자: 담당자별 완료 작업 순위. 점 막대 길이가 1위 대비 비율이고, 1위만 진하게 칩니다.
// 오른쪽 세그먼트로 이번 주와 이번 달을 바꿉니다.
import { useState } from "react";
import { Card, Dot, Plot, type WidgetProps } from "./_kit.tsx";

const T = {
  en: { title: "Tasks done", sub: "By teammate", ranges: ["Week", "Month"], rows: ["Mina", "Joon", "Sora", "Hajun"], unit: "tasks" },
  ko: { title: "완료한 작업", sub: "담당자별", ranges: ["주간", "월간"], rows: ["미나", "준", "소라", "하준"], unit: "건" },
};
const DONE = [
  [48, 41, 33, 19],
  [196, 214, 151, 122],
];
const N = 24;

export function RankingWidget({ lang = "en", ...p }: WidgetProps) {
  const t = T[lang];
  const [r, setR] = useState(0);
  // 값이 큰 순으로 다시 줄을 세운다. 기간을 바꾸면 순위도 바뀐다
  const rows = t.rows.map((name, i) => ({ name, v: DONE[r][i] })).sort((a, b) => b.v - a.v);
  return (
    <Card {...p} lang={lang} size="medium" title={t.title} icon="list" sub={t.sub} ranges={t.ranges} range={r} onRange={setR}>
      <ol className="wg-list" style={{ flex: 1, justifyContent: "space-around" }}>
        {rows.map(({ name, v }, i) => {
          const on = Math.max(1, Math.round((v / rows[0].v) * N));
          return (
            <li key={name} style={{ display: "grid", gridTemplateColumns: "14px minmax(0,64px) minmax(0,1fr) 52px", alignItems: "center", gap: 8, fontSize: 12 }}>
              <span style={{ color: "var(--wg-sub)", fontVariantNumeric: "tabular-nums", fontSize: 10.5 }}>{i + 1}</span>
              <span style={{ fontWeight: 600, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{name}</span>
              <div style={{ display: "flex", height: 10 }}>
                <Plot w={150} h={10} label={`${name} ${v}`} anchor="xMinYMid">
                  {Array.from({ length: N }, (_, k) => (k < on ? <Dot key={k} x={3 + k * 6.2} y={5} r={2.3} c={k + i * 2} o={i === 0 ? 1 : 0.5} /> : <Dot key={k} x={3 + k * 6.2} y={5} r={1.3} off />))}
                </Plot>
              </div>
              <b style={{ textAlign: "right", fontVariantNumeric: "tabular-nums" }}>
                {v}
                <span style={{ marginLeft: 2, fontWeight: 500, fontSize: 10, color: "var(--wg-sub)" }}>{t.unit}</span>
              </b>
            </li>
          );
        })}
      </ol>
    </Card>
  );
}
