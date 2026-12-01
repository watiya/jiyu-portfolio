// 첫 화면 위젯 띠. 위젯 네 개를 한 줄로 보여 주고, 다이얼을 돌리면 같이 바뀌는 것을 눈앞에서 보게 한다.
// 격자는 /widgets 와 같은 규칙(.wboard)을 쓰되 폭에 따라 보이는 개수가 달라진다.
import { useLang } from "../i18n/useLang.ts";
import { COMPONENTS } from "../widgets/index.ts";

const PICK = [
  { id: "kpi", wide: false },
  { id: "ring", wide: false },
  { id: "step", wide: false },
  { id: "weather", wide: true },
];

export function WidgetStrip() {
  const { lang } = useLang();
  return (
    <div className="wboardwrap wstrip">
      <ul className="wboard wboard--strip" role="list">
        {PICK.map((p, i) => {
          const Comp = COMPONENTS[p.id];
          return (
            <li key={p.id} className="wcell" data-size={p.id === "kpi" || p.id === "ring" ? "small" : "medium"} data-xl={p.wide || undefined}>
              <Comp index={i} lang={lang} />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
