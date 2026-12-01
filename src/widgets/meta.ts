// 위젯 목록의 글자 정보. 컴포넌트는 index.ts 가 잇는다(여기는 node 테스트가 읽을 수 있게 순수 데이터만).
// 선반(SHELVES)은 목록에서 따로 떼어 둔 자리다. 주제를 바꾸려면 이 파일의 SHELVES 와 각 위젯의 shelf 만 고친다.
export type WidgetSize = "small" | "medium" | "large";

/** 격자 칸 수. small 1×1, medium 2×1, large 2×2 */
export const AREA: Record<WidgetSize, number> = { small: 1, medium: 2, large: 4 };

export type Shelf = { id: string; title: { en: string; ko: string } };

export const SHELVES: Shelf[] = [
  { id: "commerce", title: { en: "Sales and commerce", ko: "매출·커머스" } },
  { id: "booking", title: { en: "Bookings and stays", ko: "예약·숙박" } },
  { id: "marketing", title: { en: "Marketing", ko: "마케팅" } },
  { id: "finance", title: { en: "Money", ko: "금융" } },
  { id: "team", title: { en: "Schedule and team", ko: "일정·팀" } },
  { id: "ops", title: { en: "Operations and servers", ko: "운영·서버" } },
  { id: "life", title: { en: "Weather and daily life", ko: "날씨·생활" } },
];

export type WidgetMeta = {
  id: string;
  title: { en: string; ko: string };
  size: WidgetSize;
  shelf: string;
};

export const WIDGETS: WidgetMeta[] = [
  { id: "line-area", title: { en: "Revenue", ko: "매출 추이" }, size: "large", shelf: "commerce" },
  { id: "kpi", title: { en: "Orders", ko: "주문 수" }, size: "small", shelf: "commerce" },
  { id: "ring", title: { en: "Occupancy", ko: "객실 점유율" }, size: "small", shelf: "booking" },
  { id: "heatmap", title: { en: "Booked nights", ko: "예약 달력" }, size: "large", shelf: "booking" },
  { id: "donut", title: { en: "Traffic sources", ko: "유입 경로" }, size: "large", shelf: "marketing" },
  { id: "bars", title: { en: "Clicks by day", ko: "요일별 클릭" }, size: "small", shelf: "marketing" },
  { id: "bubble", title: { en: "Visits by time", ko: "시간대별 방문" }, size: "large", shelf: "marketing" },
  { id: "gauge", title: { en: "Budget used", ko: "예산 사용" }, size: "small", shelf: "finance" },
  { id: "target", title: { en: "Spending vs budget", ko: "예산 대비 지출" }, size: "medium", shelf: "finance" },
  { id: "ranking", title: { en: "Tasks done", ko: "완료한 작업" }, size: "medium", shelf: "team" },
  { id: "waffle", title: { en: "Sprint status", ko: "스프린트 현황" }, size: "small", shelf: "team" },
  { id: "lollipop", title: { en: "Errors", ko: "오류 건수" }, size: "small", shelf: "ops" },
  { id: "step", title: { en: "Response time", ko: "응답 시간" }, size: "medium", shelf: "ops" },
  { id: "weather", title: { en: "Temperature", ko: "주간 기온" }, size: "medium", shelf: "life" },
  { id: "air", title: { en: "Air quality", ko: "공기질" }, size: "small", shelf: "life" },
];
