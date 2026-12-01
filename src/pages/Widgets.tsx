// 위젯 (/widgets). 선반 목록 + 격자 + 열기(크게 보기, 코드 복사, 지금 토큰 받기).
// 위젯은 CSS 변수만 읽으므로 첫 화면 다이얼을 돌리면 여기도 같이 바뀐다. 그 점을 페이지 맨 위에 보여 준다.
import { useEffect, useRef, useState, type CSSProperties } from "react";
import { useLang } from "../i18n/useLang.ts";
import { useTokens } from "../tokens/useTokens.ts";
import { toCss, download } from "../tokens/export.ts";
import { useReveal } from "../hooks.ts";
import { internalClick } from "../router.ts";
import { Corners, SectionLabel } from "../components/Annot.tsx";
import { COMPONENTS, SHELVES, WIDGETS, widgetSource, type WidgetMeta, type WidgetState } from "../widgets/index.ts";

const STATES: WidgetState[] = ["default", "loading", "empty", "error"];

export function Widgets({ go }: { go: (href: string) => void }) {
  const { lang, t } = useLang();
  const W = t.widgetsPage;
  const { toast, tokens, dials } = useTokens();
  const ref = useReveal<HTMLElement>();
  const [shelf, setShelf] = useState("all");
  const [filled, setFilled] = useState(false);
  const [openId, setOpenId] = useState<string | null>(null);
  const opener = useRef<HTMLElement | null>(null);

  const list = shelf === "all" ? WIDGETS : WIDGETS.filter((w) => w.shelf === shelf);
  const shelfName = shelf === "all" ? W.all : (SHELVES.find((s) => s.id === shelf)?.title[lang] ?? "");
  const countOf = (id: string) => (id === "all" ? WIDGETS.length : WIDGETS.filter((w) => w.shelf === id).length);

  const copyCode = async (m: WidgetMeta) => {
    try {
      await navigator.clipboard.writeText(await widgetSource(m.id, lang));
      toast(W.copied(m.title[lang]));
    } catch {
      toast(t.toasts.copyFailed);
    }
  };
  const saveTokens = () => {
    download("tokens.css", toCss(tokens), "text/css");
    toast(W.tokensSaved);
  };
  const open = (m: WidgetMeta, el: HTMLElement | null) => {
    opener.current = el;
    setOpenId(m.id);
  };
  const close = () => {
    setOpenId(null);
    opener.current?.focus();
  };
  const current = WIDGETS.find((w) => w.id === openId) ?? null;

  return (
    <section className="wdg container reveal" ref={ref} aria-labelledby="wdg-title">
      <SectionLabel index="01" title={W.title} aside={<>{W.aside(WIDGETS.length)}</>} />
      <div className="section__head">
        <h1 id="wdg-title" className="h1">
          {W.title}
        </h1>
        <p className="lede">{W.lede}</p>
      </div>

      <div className="wdg__live">
        <Corners />
        <div className="wdg__live-head mono">
          <span className="wdg__live-dot" aria-hidden="true" />
          <span>{W.live}</span>
        </div>
        <p className="wdg__live-note">{W.liveNote}</p>
        <ul className="wdg__live-vals mono" role="list">
          <li>
            <i style={{ background: "var(--accent-default)" }} aria-hidden="true" />
            --accent-default
          </li>
          <li>hue {dials.hue}</li>
          <li>radius {dials.radius}</li>
          <li>motion {dials.motion}</li>
          <li>theme {dials.theme}</li>
        </ul>
        <a className="btn btn--sm" href="/#play" onClick={internalClick(go)}>
          {W.dials} →
        </a>
      </div>

      <div className="wdg__layout">
        <nav className="wshelf" aria-label={W.shelves}>
          <p className="wshelf__cap mono">{W.shelves}</p>
          <ul role="list">
            {[{ id: "all", name: W.all }, ...SHELVES.map((s) => ({ id: s.id, name: s.title[lang] }))].map((s) => (
              <li key={s.id}>
                <button type="button" aria-pressed={shelf === s.id} onClick={() => setShelf(s.id)}>
                  <span>{s.name}</span>
                  <span className="mono">{countOf(s.id)}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="wdg__main">
          <div className="wdg__bar">
            <h2 className="wdg__bar-title">{shelfName}</h2>
            <span className="mono wdg__bar-count">{W.shown(list.length)}</span>
            <div className="wseg" role="group" aria-label={W.style}>
              {[false, true].map((f) => (
                <button key={String(f)} type="button" aria-pressed={filled === f} onClick={() => setFilled(f)}>
                  {f ? W.styles.filled : W.styles.plain}
                </button>
              ))}
            </div>
          </div>

          <div className="wboardwrap">
            <ul className="wboard" role="list" aria-label={W.board}>
              {list.map((m, i) => {
                const Comp = COMPONENTS[m.id];
                const name = m.title[lang];
                return (
                  <li
                    key={m.id}
                    className="wcell"
                    data-size={m.size}
                    onClick={(e) => {
                      if (!(e.target as HTMLElement).closest("button, a")) open(m, e.currentTarget);
                    }}
                  >
                    <Comp index={i} filled={filled} lang={lang} />
                    <div className="wcell__act">
                      <button type="button" onClick={(e) => open(m, e.currentTarget)} aria-label={W.openOf(name)}>
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M9.5 2.5h4v4M13.5 2.5L8.5 7.5M6.5 3.5h-3a1 1 0 00-1 1v8a1 1 0 001 1h8a1 1 0 001-1v-3" />
                        </svg>
                        <span>{W.open}</span>
                      </button>
                      <button type="button" onClick={() => copyCode(m)} aria-label={W.copyOf(name)}>
                        <svg width="13" height="13" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                          <path d="M5.5 5.5V3.5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1h-2M2.5 6.5a1 1 0 011-1h6a1 1 0 011 1v6a1 1 0 01-1 1h-6a1 1 0 01-1-1z" />
                        </svg>
                        <span>{W.copy}</span>
                      </button>
                    </div>
                  </li>
                );
              })}
            </ul>
          </div>

          <ol className="fx__principles mono wdg__principles" role="list">
            {W.principles.map((p, i) => (
              <li key={i}>{p}</li>
            ))}
          </ol>
        </div>
      </div>

      {current && <Large key={current.id} meta={current} filled={filled} onClose={close} onCopy={() => copyCode(current)} onTokens={saveTokens} go={go} />}
    </section>
  );
}

// 크게 보기. 네이티브 dialog 라 초점 가두기와 Esc 를 브라우저가 한다
function Large({ meta, filled: startFilled, onClose, onCopy, onTokens, go }: { meta: WidgetMeta; filled: boolean; onClose: () => void; onCopy: () => void; onTokens: () => void; go: (href: string) => void }) {
  const { lang, t } = useLang();
  const W = t.widgetsPage;
  const ref = useRef<HTMLDialogElement>(null);
  const [state, setState] = useState<WidgetState>("default");
  const [filled, setFilled] = useState(startFilled);
  const Comp = COMPONENTS[meta.id];
  const shelf = SHELVES.find((s) => s.id === meta.shelf)?.title[lang] ?? "";
  const name = meta.title[lang];

  useEffect(() => {
    const d = ref.current;
    if (d && !d.open) d.showModal();
  }, []);

  return (
    <dialog
      ref={ref}
      className="wmodal"
      aria-labelledby="wmodal-title"
      onClose={onClose}
      onClick={(e) => {
        if (e.target === ref.current) ref.current?.close();
      }}
    >
      <div className="wmodal__bar mono">
        <span id="wmodal-title">
          {shelf} / {name}
        </span>
        <button type="button" className="iconbtn" onClick={() => ref.current?.close()} aria-label={W.close} title={W.close}>
          <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true">
            <path d="M3.5 3.5l9 9M12.5 3.5l-9 9" />
          </svg>
        </button>
      </div>
      <div className="wmodal__body">
        <div className="wmodal__stage" data-size={meta.size} style={{ "--wstage-w": meta.size === "small" ? "340px" : "560px" } as CSSProperties}>
          <Comp lang={lang} filled={filled} state={state} onRetry={() => setState("default")} />
        </div>
        <div className="wmodal__side">
          <div className="wmodal__group">
            <p className="wmodal__cap mono">{W.state}</p>
            <div className="wseg wseg--wrap" role="group" aria-label={W.state}>
              {STATES.map((s) => (
                <button key={s} type="button" aria-pressed={state === s} onClick={() => setState(s)}>
                  {W.states[s]}
                </button>
              ))}
            </div>
          </div>
          <div className="wmodal__group">
            <p className="wmodal__cap mono">{W.style}</p>
            <div className="wseg" role="group" aria-label={W.style}>
              {[false, true].map((f) => (
                <button key={String(f)} type="button" aria-pressed={filled === f} onClick={() => setFilled(f)}>
                  {f ? W.styles.filled : W.styles.plain}
                </button>
              ))}
            </div>
          </div>
          <div className="wmodal__group">
            <p className="wmodal__cap mono">{W.take}</p>
            <div className="wmodal__btns">
              <button type="button" className="btn btn--sm" onClick={onCopy}>
                {W.copy}
              </button>
              <button type="button" className="btn btn--sm" onClick={onTokens}>
                {W.tokensCss}
              </button>
            </div>
            <p className="wmodal__note">{W.takeNote}</p>
            <a
              className="wmodal__link mono"
              href="/#play"
              onClick={(e) => {
                ref.current?.close();
                internalClick(go)(e);
              }}
            >
              {W.dials} →
            </a>
          </div>
        </div>
      </div>
    </dialog>
  );
}
