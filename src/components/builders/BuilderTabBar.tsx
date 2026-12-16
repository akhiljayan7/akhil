"use client";

import { useRef } from "react";

export interface BuilderTabOption<T extends string> {
  id: T;
  label: string;
}

interface BuilderTabBarProps<T extends string> {
  ariaLabel: string;
  tabs: Array<BuilderTabOption<T>>;
  activeId: T;
  onSelect: (id: T) => void;
}

export function BuilderTabBar<T extends string>({
  ariaLabel,
  tabs,
  activeId,
  onSelect,
}: BuilderTabBarProps<T>) {
  const listRef = useRef<HTMLDivElement>(null);

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    const idx = tabs.findIndex((t) => t.id === activeId);
    if (idx === -1) return;

    let nextIdx = idx;
    if (e.key === "ArrowRight") nextIdx = (idx + 1) % tabs.length;
    else if (e.key === "ArrowLeft") nextIdx = (idx - 1 + tabs.length) % tabs.length;
    else if (e.key === "Home") nextIdx = 0;
    else if (e.key === "End") nextIdx = tabs.length - 1;
    else return;

    e.preventDefault();
    const target = tabs[nextIdx];
    if (!target) return;
    onSelect(target.id);

    const btn = listRef.current?.querySelectorAll<HTMLButtonElement>('[role="tab"]')[nextIdx];
    btn?.focus();
    btn?.scrollIntoView({ block: "nearest", inline: "nearest" });
  };

  return (
    <div
      ref={listRef}
      role="tablist"
      aria-label={ariaLabel}
      onKeyDown={handleKeyDown}
      className="builder-tablist no-print"
    >
      {tabs.map((tab) => {
        const selected = tab.id === activeId;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            id={`tab-${tab.id}`}
            aria-selected={selected}
            tabIndex={selected ? 0 : -1}
            onClick={(e) => {
              onSelect(tab.id);
              e.currentTarget.scrollIntoView({ block: "nearest", inline: "nearest" });
            }}
            className="builder-tab"
          >
            {tab.label}
          </button>
        );
      })}
    </div>
  );
}
