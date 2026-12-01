// 위젯 목록: 아이디 중복, 선반 연결, 칸 수, 문구 규칙. 컴포넌트가 아니라 meta.ts 와 원문 파일을 본다.
import { test } from "node:test";
import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import { AREA, SHELVES, WIDGETS } from "./meta.ts";

const DIR = new URL(".", import.meta.url).pathname;

test("아이디는 겹치지 않고 파일이 있다", () => {
  const ids = WIDGETS.map((w) => w.id);
  assert.equal(new Set(ids).size, ids.length);
  const files = new Set(readdirSync(DIR));
  for (const id of ids) assert.ok(files.has(`${id}.tsx`), `${id}.tsx`);
});

test("모든 위젯은 있는 선반에 들어가고, 선반마다 2~4개다", () => {
  const shelfIds = new Set(SHELVES.map((s) => s.id));
  for (const w of WIDGETS) assert.ok(shelfIds.has(w.shelf), w.id);
  assert.ok(SHELVES.length >= 6 && SHELVES.length <= 8);
  for (const s of SHELVES) {
    const n = WIDGETS.filter((w) => w.shelf === s.id).length;
    assert.ok(n >= 2 && n <= 4, `${s.id}: ${n}`);
  }
});

test("한국어와 영어 이름이 있고 크기가 정해져 있다", () => {
  for (const w of [...WIDGETS, ...SHELVES]) {
    assert.ok(w.title.en && w.title.ko, w.id);
  }
  for (const w of WIDGETS) assert.ok(w.size in AREA, w.id);
});

test("위젯 원문에 엠 대시와 참고 키트 이름이 없다", () => {
  const dash = String.fromCharCode(0x2014);
  const kits = new RegExp(["pan", "ora|dot", "ty"].join(""), "i");
  for (const f of readdirSync(DIR).filter((n) => /\.tsx?$/.test(n) && !n.endsWith(".test.ts"))) {
    const text = readFileSync(`${DIR}${f}`, "utf8");
    assert.ok(!text.includes(dash), `${f}: em-dash`);
    assert.ok(!kits.test(text), `${f}: kit name`);
  }
});

test("위젯 원문은 외부 패키지를 쓰지 않는다 (react 와 같은 폴더 파일만)", () => {
  for (const f of readdirSync(DIR).filter((n) => n.endsWith(".tsx"))) {
    const text = readFileSync(`${DIR}${f}`, "utf8");
    for (const m of text.matchAll(/^import .* from "([^"]+)";/gm)) {
      assert.ok(m[1] === "react" || m[1].startsWith("./"), `${f}: ${m[1]}`);
    }
  }
});
