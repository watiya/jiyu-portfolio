// 한국어 문장 끝(~다. ~요.)마다 줄바꿈 문자를 넣는다. 한 문장 한 줄 규칙(2026-12-03).
// 화면에서는 white-space: pre-line 인 곳(index.css 의 한국어 본문)에서만 줄이 바뀌고, 나머지에서는 공백으로 보인다
export const breakSentences = (s: string) => s.replace(/([다요]\.)[ \t]+(?=\S)/g, "$1\n");

// 문구 객체 전체에 적용한다. 함수 문구는 결과에 적용하고, skip 에 든 최상위 키(메타 설명, 탭 제목)는 그대로 둔다
export function breakKo<T>(v: T, skip: string[] = []): T {
  return walk(v, new Set(skip), true) as T;
}

function walk(v: unknown, skip: Set<string>, top: boolean): unknown {
  if (typeof v === "string") return breakSentences(v);
  if (typeof v === "function") return (...a: unknown[]) => walk((v as (...x: unknown[]) => unknown)(...a), skip, false);
  if (Array.isArray(v)) return v.map((x) => walk(x, skip, false));
  if (v && typeof v === "object") {
    return Object.fromEntries(Object.entries(v).map(([k, x]) => [k, top && skip.has(k) ? x : walk(x, skip, false)]));
  }
  return v;
}
