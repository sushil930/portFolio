import React from "react";
import { STACK_COLUMNS } from "@/data/portfolio";

export function StackSection() {
  return (
    <section
      id="stack"
      aria-labelledby="stack-heading"
      className="mx-auto max-w-[1360px] px-5 pb-12 sm:px-8 lg:px-12 lg:pb-16"
    >
      <div
        aria-hidden="true"
        className="gazette-rule-enter ink-rule-embedded h-[2px] w-full bg-[#0D0D0D]"
      />

      <div className="ink-embedded pt-4">
        <div className="mb-4">
          <h2
            id="stack-heading"
            className="text-[1.125rem] font-semibold tracking-[0.04em] text-[#0D0D0D] uppercase"
          >
            02 — ARCHITECTURE STACK
          </h2>
        </div>

        <div className="grid grid-cols-1 border-y border-[#0D0D0D] sm:grid-cols-2 lg:grid-cols-4">
          {STACK_COLUMNS.map((column, colIdx) => {
            const borderClasses =
              colIdx === 0
                ? ""
                : colIdx === 1
                  ? "border-t sm:border-t-0 sm:border-l"
                  : colIdx === 2
                    ? "border-t lg:border-t-0 lg:border-l"
                    : "border-t sm:border-l lg:border-t-0";

            return (
              <div
                key={column.id}
                className={`flex flex-col border-[#0D0D0D] ${borderClasses}`}
              >
              <div className="border-b border-[#0D0D0D] bg-[#0D0D0D]/[0.075] px-4 py-2.5 text-[12px] font-semibold tracking-[0.08em] text-[#0D0D0D] uppercase">
                <span className="font-mono tabular-nums">{column.index}</span> /{" "}
                {column.title}
              </div>

              <ul className="flex-1 divide-y divide-[#0D0D0D]/25">
                {column.items.map((item) => (
                  <li
                    key={item.name}
                    className="px-4 py-2.5 transition-colors hover:bg-[#0D0D0D]/[0.045]"
                  >
                    <div className="text-[14px] font-medium text-[#0D0D0D]">
                      {item.name}
                    </div>
                    <div className="mt-0.5 text-[12px] leading-snug text-[#363634]">
                      {item.role}
                    </div>
                  </li>
                ))}
              </ul>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
