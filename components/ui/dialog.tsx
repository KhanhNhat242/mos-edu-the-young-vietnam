"use client";

import { Modal } from "antd";
import { useRef, useState, type ReactNode } from "react";
import { Icon } from "./icon";

type DialogProps = {
  open: boolean;
  onClose: () => void;
  title: string;
  eyebrow?: string;
  width?: string;
  footer?: ReactNode;
  children: ReactNode;
};

/** Khung popup chung: đầu màu xanh, thân cuộn, chân cố định. */
export function Dialog({ open, onClose, title, eyebrow, width = "38rem", footer, children }: DialogProps) {
  return (
    <Modal
      open={open}
      onCancel={onClose}
      centered
      destroyOnHidden
      width={`min(${width}, calc(100vw - 2rem))`}
      closeIcon={<span className="grid size-9 place-items-center rounded-full bg-white text-ink"><Icon name="close" className="size-4" /></span>}
      footer={footer ? <div className="border-t border-line px-5 py-4 text-left sm:px-7">{footer}</div> : null}
      title={
        <div className="rounded-t-[1.25rem] bg-linear-to-r from-brand to-bright py-5 pl-5 pr-16 text-white sm:pl-7">
          {eyebrow && <p className="text-sm font-normal text-mist">{eyebrow}</p>}
          <p className="text-xl font-bold leading-snug">{title}</p>
        </div>
      }
      styles={{
        container: { padding: 0, overflow: "hidden" },
        header: { margin: 0, padding: 0, background: "transparent" },
        footer: { margin: 0 },
        close: { top: "1.15rem", insetInlineEnd: "1rem", width: "auto", height: "auto" },
      }}
    >
      {children}
    </Modal>
  );
}

export const DialogBody = ({ children }: { children: ReactNode }) => (
  <div className="max-h-[min(66vh,40rem)] overflow-y-auto px-5 py-6 text-base sm:px-7">{children}</div>
);

type TabbedSection = { label: string; content: ReactNode };

/** POP-01: các tab nằm trên cùng một trang cuộn, bấm tab thì nhảy tới phần đó. */
export function TabbedDialog({ sections, ...dialog }: Omit<DialogProps, "children"> & { sections: TabbedSection[] }) {
  const scroller = useRef<HTMLDivElement>(null);
  const parts = useRef<(HTMLElement | null)[]>([]);
  const [active, setActive] = useState(0);

  const jump = (index: number) => {
    const part = parts.current[index];
    if (part) scroller.current?.scrollTo({ top: part.offsetTop, behavior: "smooth" });
    setActive(index);
  };

  const onScroll = () => {
    const box = scroller.current;
    if (!box) return;
    const atEnd = box.scrollTop + box.clientHeight >= box.scrollHeight - 4;
    const current = parts.current.findLastIndex((part) => part && part.offsetTop <= box.scrollTop + 48);
    setActive(atEnd ? sections.length - 1 : Math.max(current, 0));
  };

  return (
    <Dialog {...dialog} width="46rem">
      <div className="flex gap-6 overflow-x-auto border-b border-line px-5 sm:px-7">
        {sections.map((section, index) => (
          <button
            key={section.label}
            type="button"
            onClick={() => jump(index)}
            aria-current={active === index}
            className={`min-h-12 whitespace-nowrap border-b-[3px] text-base font-semibold transition-colors ${active === index ? "border-bright text-bright" : "border-transparent text-muted hover:text-ink"}`}
          >
            {section.label}
          </button>
        ))}
      </div>
      <div ref={scroller} onScroll={onScroll} tabIndex={0} role="group" aria-label={dialog.title} className="relative max-h-[min(54vh,34rem)] overflow-y-auto px-5 pb-6 text-base sm:px-7">
        {sections.map((section, index) => (
          <section key={section.label} ref={(node) => { parts.current[index] = node; }} className="pt-6">
            <h3 className="mb-4 text-lg">{index + 1}. {section.label}</h3>
            {section.content}
          </section>
        ))}
      </div>
    </Dialog>
  );
}
