"use client";

import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { useSearchParams } from "next/navigation";
import CurtainLink from "./CurtainLink";
import { credentialSlug } from "@/data/credentials";

// Short tab labels keep the /credentials filter bar scannable on a single row.
const SHORT_CATEGORY_LABELS = {
  "Certifications & Training": "Certifications",
  "Hackathons & Competitions": "Hackathons",
  "Participations & Events": "Events",
};

// Recognitions lead the unfiltered /credentials view; other items keep their data order.
const LEADING_CATEGORY = "Hackathons & Competitions";

function leadWithRecognitions(items) {
  return [
    ...items.filter((c) => c.category === LEADING_CATEGORY),
    ...items.filter((c) => c.category !== LEADING_CATEGORY),
  ];
}

// One-line trophy sketch tucked behind recognition items on /credentials (decorative).
function TrophySketch({ className = "credential-trophy" }) {
  return (
    <svg className={className} viewBox="0 0 120 120" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      <path d="M2 110C16 104 28 116 44 112C60 109 78 115 92 111C98 110 102 104 98 102C94 100 92 106 86 108C84 108.5 82 108 80 108L43 108C42 105 42 101 44 98L55 98C56 92 53 86 55 81C57 78 57 75 56 71C46 66 37 52 36 31C38 22 82 22 84 30C82 37 38 37 36 31C27 23 13 26 14 38C15 50 26 58 40 60C43 60 44 56 41 55C38 54 37 58 40 60C45 64 50 66 57 71C60 72 62 72 64 71C74 66 83 54 84 32C93 23 107 26 106 38C105 50 94 58 80 60C77 60 76 56 79 55C82 54 83 58 80 60C75 64 70 66 64 72C63 76 63 78 65 81C67 86 64 92 65 98L79 98C81 101 81 105 80 108C88 110 100 105 108 106C112 107 115 104 118 102" />
    </svg>
  );
}

function groupByCategory(items) {
  const groups = [];
  for (const item of items) {
    let group = groups.find((g) => g.category === item.category);
    if (!group) {
      group = { category: item.category, items: [] };
      groups.push(group);
    }
    group.items.push(item);
  }
  return groups;
}

function CredentialRow({ credential, onHighlight }) {
  return (
    <CurtainLink
      href={`/credentials?item=${credentialSlug(credential)}&from=home`}
      className={credential.recognition ? "credential-row credential-row--recognition" : "credential-row"}
      onMouseEnter={onHighlight}
      onFocus={onHighlight}
    >
      {credential.logo && (
        <span className="credential-watermark-clip" aria-hidden="true">
          <img src={credential.logo} alt="" className="credential-watermark" />
        </span>
      )}

      <span className="credential-year">{credential.date}</span>

      <span className="credential-info">
        <span className="credential-issuer eyebrow">
          {credential.logo && (
            <img src={credential.logo} alt="" aria-hidden="true" className="credential-mobile-logo" />
          )}
          <span>{credential.issuer}</span>
        </span>
        <span className="credential-title">{credential.title}</span>
      </span>

      <span className="credential-view">
        view <span className="credential-view-arrow" aria-hidden="true">→</span>
      </span>
    </CurtainLink>
  );
}

function CredentialRowGroup({ items }) {
  const listRef = useRef(null);
  const rowRef = useRef(null);
  const [highlight, setHighlight] = useState(null);
  const measure = () => {
    if (!rowRef.current || !listRef.current) return;
    const bounds = rowRef.current.getBoundingClientRect();
    setHighlight({ top: bounds.top - listRef.current.getBoundingClientRect().top, height: bounds.height });
  };
  useEffect(() => {
    const observer = new ResizeObserver(measure);
    observer.observe(listRef.current);
    return () => observer.disconnect();
  }, []);
  const clear = () => { rowRef.current = null; setHighlight(null); };
  return (
    <div
      ref={listRef}
      className="credential-group-rows"
      style={{ "--highlight-y": `${highlight?.top || 0}px`, "--highlight-height": `${highlight?.height || 0}px`, "--highlight-opacity": highlight ? 1 : 0 }}
      onMouseLeave={clear}
      onBlur={(event) => { if (!event.currentTarget.contains(event.relatedTarget)) clear(); }}
    >
      {items.map((credential) => (
        <CredentialRow
          key={`${credential.issuer}-${credential.title}`}
          credential={credential}
          onHighlight={(event) => { rowRef.current = event.currentTarget; measure(); }}
        />
      ))}
    </div>
  );
}

function renderCardTitle(title, isRecognition) {
  if (!isRecognition) return title;
  const parts = title.split(/(\d+(?:st|nd|rd|th)\s+Runner-Up)/i);
  if (parts.length === 1) return title;
  return parts.map((part, index) =>
    index % 2 === 1 ? (
      <span key={index} className="credential-placement-highlight">{part}</span>
    ) : (
      part
    )
  );
}

function CredentialCard({ credential, onSelect }) {
  const cardClass = credential.recognition ? "credential-card credential-card--recognition" : "credential-card";
  return (
    <button type="button" className={cardClass} onClick={() => onSelect(credential)}>
      {credential.recognition && <TrophySketch className="credential-card-trophy" />}

      <div className="credential-card-top">
        {credential.logo ? (
          <img src={credential.logo} alt="" aria-hidden="true" className="credential-card-logo" />
        ) : (
          <span />
        )}
        <span className="credential-card-year">{credential.date}</span>
      </div>

      <span className="credential-issuer eyebrow">{credential.issuer}</span>
      <h2 className="credential-card-title">{renderCardTitle(credential.title, credential.recognition)}</h2>

      <span className="credential-card-view">
        view <span className="credential-card-arrow" aria-hidden="true">→</span>
      </span>
    </button>
  );
}

const MORPH_DURATION = 650;
const MORPH_EASING = "cubic-bezier(.22, .68, .2, 1)";

function animateFlip(element, fromRect) {
  if (!element || !fromRect) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const toRect = element.getBoundingClientRect();
  if (!toRect.width || !toRect.height || !fromRect.width || !fromRect.height) return;

  const dx = fromRect.left - toRect.left;
  const dy = fromRect.top - toRect.top;
  const sx = fromRect.width / toRect.width;
  const sy = fromRect.height / toRect.height;

  element.style.position = "relative";
  element.style.zIndex = "30";
  element.style.willChange = "transform";
  element.style.transition = "none";
  element.style.transformOrigin = "top left";
  element.style.transform = `translate3d(${dx}px, ${dy}px, 0) scale(${sx}, ${sy})`;
  // Force reflow so the inverted start state commits before transitioning.
  element.getBoundingClientRect();

  element.style.transition = `transform ${MORPH_DURATION}ms ${MORPH_EASING}`;
  element.style.transform = "translate3d(0, 0, 0) scale(1, 1)";

  const cleanup = () => {
    element.style.position = "";
    element.style.zIndex = "";
    element.style.willChange = "";
    element.style.transition = "";
    element.style.transform = "";
    element.style.transformOrigin = "";
  };
  element.addEventListener("transitionend", cleanup, { once: true });
}

function captureBlurSnapshot(overlay, hideImageSelector) {
  const content = document.getElementById("route-content");
  if (!content || !overlay || !content.animate) return;
  if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

  overlay.replaceChildren();
  const snapshot = content.cloneNode(true);
  snapshot.removeAttribute("id");
  snapshot.querySelectorAll("[id]").forEach((node) => node.removeAttribute("id"));
  snapshot.querySelectorAll("dialog, .credential-blur-snapshot").forEach((node) => node.remove());
  if (hideImageSelector) {
    snapshot.querySelectorAll(hideImageSelector).forEach((node) => {
      node.style.visibility = "hidden";
    });
  }
  snapshot.style.transform = `translateY(${-window.scrollY}px)`;
  snapshot.style.pointerEvents = "none";
  overlay.append(snapshot);

  const anim = snapshot.animate(
    [{ opacity: 1, filter: "blur(0px)" }, { opacity: 0, filter: "blur(6px)" }],
    { duration: MORPH_DURATION, easing: MORPH_EASING, fill: "forwards" }
  );
  anim.finished.then(() => {
    if (overlay.firstElementChild === snapshot) overlay.replaceChildren();
  }).catch(() => {});
}

function CredentialDetailPreview({ credential, ref, imageRef, morphFromRef }) {
  const [imageFailed, setImageFailed] = useState(false);
  const certificate = credential.image?.startsWith("/assets/certificates/");
  const image = certificate ? credential.image : credential.logo;

  useLayoutEffect(() => {
    if (!morphFromRef?.current) return;
    const fromRect = morphFromRef.current;
    morphFromRef.current = null;
    animateFlip(imageRef.current, fromRect);
  }, [imageRef, morphFromRef]);

  return (
    <aside ref={ref} className="credential-detail-preview" aria-label="Credential preview">
      {image && !imageFailed && (
        <div ref={imageRef} className={`credential-detail-image${certificate ? "" : " credential-detail-image--icon"}`}>
          <img
            src={image}
            alt={certificate ? (credential.imageAlt ?? `${credential.title} certificate`) : `${credential.issuer} icon`}
            decoding="async"
            onError={() => setImageFailed(true)}
          />
        </div>
      )}
    </aside>
  );
}

function CredentialReader({ active, onBack, morphFromRef, imageRef }) {
  const [imageFailed, setImageFailed] = useState(false);
  const certificate = active.image?.startsWith("/assets/certificates/");
  const image = certificate ? active.image : active.logo;
  const hasVerify = active.verifyUrl && active.verifyUrl !== "#";
  const hasFeature = active.feature?.href && active.feature.href !== "#";
  const hasActions = Boolean(hasVerify || hasFeature || active.related);

  useLayoutEffect(() => {
    if (!morphFromRef.current) return;
    const fromRect = morphFromRef.current;
    morphFromRef.current = null;
    animateFlip(imageRef.current, fromRect);
  }, [active, imageRef, morphFromRef]);

  useEffect(() => {
    const onKeyDown = (event) => {
      if (event.key === "Escape") onBack();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onBack]);

  return (
    <div className="credential-reader">
      <aside className="credential-reader-rail" aria-hidden="true">
        <span className="credential-reader-item-title">{active.title}</span>
      </aside>

      <article className="credential-reader-article" key={`${active.issuer}-${active.title}`}>
        <div className="credential-reader-header">
          <h1>{active.title}</h1>
          <p className="credential-reader-issuer">{active.issuer}</p>
          <p className="credential-reader-date">{active.fullDate ?? active.date}</p>
        </div>

        {active.description && <p className="credential-reader-desc">{active.description}</p>}

        {image && !imageFailed && (
          certificate ? (
            <a
              ref={imageRef}
              href={image}
              target="_blank"
              rel="noreferrer"
              className="credential-reader-image credential-reader-image--link"
              aria-label={`Open ${active.imageAlt ?? `${active.title} certificate`} at full size (opens in a new tab)`}
            >
              <img
                src={image}
                alt={active.imageAlt ?? `${active.title} certificate`}
                decoding="async"
                onError={() => setImageFailed(true)}
              />
            </a>
          ) : (
            <div ref={imageRef} className="credential-reader-image credential-reader-image--icon">
              <img
                src={image}
                alt={`${active.issuer} icon`}
                decoding="async"
                onError={() => setImageFailed(true)}
              />
            </div>
          )
        )}

        {active.skills?.length > 0 && (
          <div className="credential-reader-skills-wrap">
            <p className="credential-modal-label" id="credential-reader-skills">Skills</p>
            <ul className="credential-modal-skills" aria-labelledby="credential-reader-skills">
              {active.skills.map((skill) => (
                <li key={skill}>{skill}</li>
              ))}
            </ul>
          </div>
        )}

        {hasActions && (
          <div className="credential-reader-actions">
            {active.related && (
              <CurtainLink href={active.related.href} className="credential-modal-related">
                <span className="credential-action-label">
                  {active.related.label} <span className="credential-modal-arrow" aria-hidden="true">→</span>
                </span>
              </CurtainLink>
            )}
            {hasVerify && (
              <a href={active.verifyUrl} target="_blank" rel="noreferrer" className="credential-modal-verify">
                <span className="credential-action-label">
                  Verify credential <span className="credential-modal-arrow" aria-hidden="true">↗</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {hasFeature && (
              <a href={active.feature.href} target="_blank" rel="noreferrer" className="credential-modal-verify">
                <span className="credential-action-label">
                  {active.feature.label} <span className="credential-modal-arrow" aria-hidden="true">↗</span>
                </span>
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
          </div>
        )}
      </article>
    </div>
  );
}

export default function CredentialsList({ items, limitPerCategory, variant = "rows", children }) {
  if (variant === "explorer") {
    return <CredentialsExplorer items={items} />;
  }

  const groups = groupByCategory(items);
  return (
    <div className="credentials-main">
      <div className="credentials-list">
        {groups.map((group) => (
          <div className="credentials-group" key={group.category}>
            <div className="credentials-group-heading">
              <h3 className="credentials-group-title">{group.category}</h3>
              <span className="rule" aria-hidden="true" />
            </div>
            <CredentialRowGroup
              items={limitPerCategory ? group.items.slice(0, limitPerCategory) : group.items}
            />
          </div>
        ))}
      </div>

      {children}
    </div>
  );
}

function CredentialsExplorer({ items }) {
  const searchParams = useSearchParams();
  const initialSlug = searchParams.get("item");
  const initialFromHome = searchParams.get("from") === "home";
  const initialMatch = initialSlug ? items.find((c) => credentialSlug(c) === initialSlug) ?? null : null;

  const groups = groupByCategory(items);
  const [filter, setFilter] = useState("all");
  const [view, setView] = useState("list");
  const [previewCredential, setPreviewCredential] = useState(initialMatch);
  const [readerCredential, setReaderCredential] = useState(initialMatch);
  const [fromHome, setFromHome] = useState(Boolean(initialMatch && initialFromHome));
  const [highlight, setHighlight] = useState(null);
  const explorerListRef = useRef(null);
  const highlightedRowRef = useRef(null);
  const previewImageRef = useRef(null);
  const readerImageRef = useRef(null);
  const morphFromRef = useRef(null);
  const blurOverlayRef = useRef(null);
  const pushedHistoryRef = useRef(false);
  const [returningFromReader, setReturningFromReader] = useState(false);

  const exitReader = () => {
    captureBlurSnapshot(blurOverlayRef.current, ".credential-reader-image");
    const readerEl = readerImageRef.current;
    if (readerEl) {
      morphFromRef.current = readerEl.getBoundingClientRect();
    }
    setFromHome(false);
    setReturningFromReader(true);
    setReaderCredential(null);
  };

  const openReader = (credential) => {
    captureBlurSnapshot(blurOverlayRef.current, ".credential-detail-image");
    const previewEl = previewImageRef.current;
    if (previewEl) {
      morphFromRef.current = previewEl.getBoundingClientRect();
    }
    const slug = credentialSlug(credential);
    if (!pushedHistoryRef.current) {
      window.history.pushState({ credentialReader: slug }, "", `/credentials?item=${slug}`);
      pushedHistoryRef.current = true;
    } else {
      window.history.replaceState({ credentialReader: slug }, "", `/credentials?item=${slug}`);
    }
    setFromHome(false);
    setReturningFromReader(false);
    setPreviewCredential(credential);
    setReaderCredential(credential);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const closeReader = () => {
    if (pushedHistoryRef.current) {
      pushedHistoryRef.current = false;
      exitReader();
      window.history.back();
      return;
    }
    if (window.location.search) {
      window.history.replaceState(null, "", "/credentials");
    }
    exitReader();
  };

  useEffect(() => {
    const onPopState = () => {
      const slug = new URLSearchParams(window.location.search).get("item");
      if (!slug) {
        if (!pushedHistoryRef.current && !readerCredential) return;
        pushedHistoryRef.current = false;
        exitReader();
      }
    };
    window.addEventListener("popstate", onPopState);
    return () => window.removeEventListener("popstate", onPopState);
  }, [readerCredential]);

  const measureHighlight = () => {
    const list = explorerListRef.current;
    const row = highlightedRowRef.current;
    if (!list || !row || !list.contains(row)) return;
    const bounds = row.getBoundingClientRect();
    setHighlight({ top: bounds.top - list.getBoundingClientRect().top, height: bounds.height });
  };

  const previewRow = (credential, event) => {
    if (window.matchMedia("(max-width: 900px)").matches) return;
    setPreviewCredential(credential);
    if (!window.matchMedia("(hover: hover)").matches) return;
    highlightedRowRef.current = event.currentTarget;
    measureHighlight();
  };

  useEffect(() => {
    const list = explorerListRef.current;
    if (!list) return;
    const observer = new ResizeObserver(measureHighlight);
    observer.observe(list);
    return () => observer.disconnect();
  }, [view]);

  // The sticky preview can be taller than a short filtered list, so its height sets the page height.
  // If hovering a row shrank the page while scrolled to the bottom, the browser would scroll, move a
  // different row under the pointer, and swap the preview back: a shaking loop. Keep the explorer at
  // least as tall as the tallest preview shown for this filter/view so hovering never shrinks the page.
  const explorerRef = useRef(null);
  const previewRef = useRef(null);
  const tallestPreviewRef = useRef(0);

  useEffect(() => {
    const explorer = explorerRef.current;
    const reset = () => {
      tallestPreviewRef.current = previewRef.current?.offsetHeight ?? 0;
      if (explorer) explorer.style.minHeight = tallestPreviewRef.current ? `${tallestPreviewRef.current}px` : "";
    };
    reset();
    window.addEventListener("resize", reset);
    return () => {
      window.removeEventListener("resize", reset);
      if (explorer) explorer.style.minHeight = "";
    };
  }, [filter, view]);

  useEffect(() => {
    const explorer = explorerRef.current;
    const preview = previewRef.current;
    if (!explorer || !preview) return;
    const observer = new ResizeObserver(() => {
      const height = preview.offsetHeight;
      if (height <= tallestPreviewRef.current) return;
      tallestPreviewRef.current = height;
      explorer.style.minHeight = `${height}px`;
    });
    observer.observe(preview);
    return () => observer.disconnect();
  }, [previewCredential, filter, view]);

  const visible = filter === "all" ? leadWithRecognitions(items) : items.filter((c) => c.category === filter);
  const selected = visible.includes(previewCredential) ? previewCredential : visible[0];
  const chips = [{ value: "all", label: "All", count: items.length }].concat(
    groups.map((g) => ({
      value: g.category,
      label: SHORT_CATEGORY_LABELS[g.category] ?? g.category,
      count: g.items.length,
    }))
  );

  const isReading = Boolean(readerCredential && visible.includes(readerCredential));

  if (isReading) {
    return (
      <>
        <div ref={blurOverlayRef} className="credential-blur-snapshot" aria-hidden="true" />
        <div className="project-detail-bar case-links credential-blur-in">
          {fromHome ? (
            <CurtainLink href="/#credentials">← Back</CurtainLink>
          ) : (
            <button type="button" className="credential-reader-back-link" onClick={closeReader}>
              ← Back
            </button>
          )}
        </div>
        <main id="main-content" tabIndex={-1}>
          <CredentialReader
            active={readerCredential}
            onBack={closeReader}
            morphFromRef={morphFromRef}
            imageRef={readerImageRef}
          />
        </main>
      </>
    );
  }

  return (
    <>
      <div ref={blurOverlayRef} className="credential-blur-snapshot" aria-hidden="true" />
      <div className={returningFromReader ? "project-detail-bar case-links credential-blur-in" : "project-detail-bar case-links"}>
        <CurtainLink href="/#credentials">← Back</CurtainLink>
      </div>
      <main id="main-content" tabIndex={-1}>
        <div className={returningFromReader ? "project-detail-header credential-blur-in" : "project-detail-header"}>
          <h1>Credentials</h1>
          <p className="project-detail-desc">Certifications, training, and recognition I&apos;ve earned.</p>
        </div>
        <div className={returningFromReader ? "credentials-page-list credentials-page-list--returning" : "credentials-page-list"}>
          <div className="credentials-toolbar">
            <div className="credentials-filter" role="group" aria-label="Filter credentials by category">
              {chips.map((chip) => (
                <button
                  key={chip.value}
                  type="button"
                  className="credentials-chip"
                  aria-pressed={filter === chip.value}
                  onClick={() => { setFilter(chip.value); setReaderCredential(null); setHighlight(null); highlightedRowRef.current = null; }}
                >
                  {chip.label} <span className="credentials-chip-count">{chip.count}</span>
                </button>
              ))}
            </div>
            <div className="credentials-view-toggle" role="group" aria-label="Credential display">
              {[{ value: "list", label: "List" }, { value: "cards", label: "Cards" }].map((option) => (
                <button
                  key={option.value}
                  type="button"
                  aria-pressed={view === option.value}
                  onClick={() => { setView(option.value); setReaderCredential(null); setHighlight(null); highlightedRowRef.current = null; }}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          {view === "list" ? (
            <div
              key="explorer"
              ref={explorerRef}
              className="credentials-explorer"
              onMouseLeave={() => { setHighlight(null); highlightedRowRef.current = null; }}
              onBlur={(event) => {
                if (!event.currentTarget.contains(event.relatedTarget)) {
                  setHighlight(null);
                  highlightedRowRef.current = null;
                }
              }}
            >
              <ul
                ref={explorerListRef}
                className="credentials-explorer-list"
                aria-label="Credentials"
                style={{ "--highlight-y": `${highlight?.top || 0}px`, "--highlight-height": `${highlight?.height || 0}px`, "--highlight-opacity": highlight ? 1 : 0 }}
              >
                {visible.map((credential) => (
                  <li key={`${credential.issuer}-${credential.title}`} className={credential.recognition ? "credential-explorer-item--recognition" : undefined}>
                    {credential.recognition && <TrophySketch />}
                    <button
                      type="button"
                      className={credential.recognition ? "credential-explorer-row credential-explorer-row--recognition" : "credential-explorer-row"}
                      onMouseEnter={(event) => previewRow(credential, event)}
                      onFocus={(event) => previewRow(credential, event)}
                      onClick={() => openReader(credential)}
                    >
                      <span className="credential-explorer-copy">
                        <span className="credential-explorer-title">{credential.title}</span>
                        <span className="credential-explorer-issuer">{credential.issuer}</span>
                      </span>
                      <span className="credential-explorer-date">{credential.date}</span>
                    </button>
                  </li>
                ))}
              </ul>
              {selected && (
                <CredentialDetailPreview
                  ref={previewRef}
                  imageRef={previewImageRef}
                  morphFromRef={morphFromRef}
                  key={`${selected.issuer}-${selected.title}`}
                  credential={selected}
                />
              )}
            </div>
          ) : (
            <div key="grid" className="credentials-grid">
              {visible.map((credential, i) => (
                <CredentialCard
                  credential={credential}
                  key={`${credential.title}-${i}`}
                  onSelect={openReader}
                />
              ))}
            </div>
          )}
        </div>
      </main>
    </>
  );
}
