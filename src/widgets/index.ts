// 위젯 컴포넌트 연결과 「코드 복사」용 원문 읽기. 글자 정보는 meta.ts.
import type { ComponentType } from "react";
import type { Lang, WidgetProps } from "./_kit.tsx";
import { KpiWidget } from "./kpi.tsx";
import { BarsWidget } from "./bars.tsx";
import { LollipopWidget } from "./lollipop.tsx";
import { RingWidget } from "./ring.tsx";
import { GaugeWidget } from "./gauge.tsx";
import { WaffleWidget } from "./waffle.tsx";
import { TargetWidget } from "./target.tsx";
import { RankingWidget } from "./ranking.tsx";
import { StepWidget } from "./step.tsx";
import { LineAreaWidget } from "./line-area.tsx";
import { DonutWidget } from "./donut.tsx";
import { HeatmapWidget } from "./heatmap.tsx";
import { BubbleWidget } from "./bubble.tsx";
import { WeatherWidget } from "./weather.tsx";
import { AirWidget } from "./air.tsx";

export { WIDGETS, SHELVES, AREA, type Shelf, type WidgetMeta, type WidgetSize } from "./meta.ts";
export type { WidgetProps, WidgetState, Lang } from "./_kit.tsx";

export const COMPONENTS: Record<string, ComponentType<WidgetProps>> = {
  kpi: KpiWidget,
  bars: BarsWidget,
  lollipop: LollipopWidget,
  ring: RingWidget,
  gauge: GaugeWidget,
  waffle: WaffleWidget,
  target: TargetWidget,
  ranking: RankingWidget,
  step: StepWidget,
  "line-area": LineAreaWidget,
  donut: DonutWidget,
  heatmap: HeatmapWidget,
  bubble: BubbleWidget,
  weather: WeatherWidget,
  air: AirWidget,
};

// 원문은 눌렀을 때만 읽는다. 첫 화면 묶음에 소스 글자를 싣지 않는다
const RAW = import.meta.glob<string>("./*.tsx", { query: "?raw", import: "default" });

/** 위젯 파일 원문. 공통 틀(_kit.tsx)을 import 하는 파일이라 틀도 뒤에 붙여, 한 번 붙여 넣고 두 파일로 나누면 돈다 */
export async function widgetSource(id: string, lang: Lang): Promise<string> {
  const load = RAW[`./${id}.tsx`];
  const kit = RAW["./_kit.tsx"];
  if (!load || !kit) throw new Error(`widget source not found: ${id}`);
  const [file, shared] = await Promise.all([load(), kit()]);
  const head = lang === "ko" ? ["// 1/2  파일 이름: ", "// 2/2  파일 이름: ", "  (위젯 파일과 같은 폴더에 둡니다)"] : ["// 1/2  file: ", "// 2/2  file: ", "  (keep it in the same folder as the widget)"];
  return `${head[0]}${id}.tsx\n${file}\n${head[1]}_kit.tsx${head[2]}\n${shared}`;
}
