import type { ReactNode } from "react";
import { buttonClass } from "@/components/ui/button";

type FormSentProps = {
  title: string;
  children: ReactNode;
  /** Opens the same message in the visitor's own mail app. */
  mailHref: string;
  onEdit: () => void;
};

/** Shown after a form passes its checks. It says plainly that nothing was sent. */
export function FormSent({ title, children, mailHref, onEdit }: FormSentProps) {
  return (
    <div role="status" className="border-t border-forest pt-7">
      <h3 className="display-card">{title}</h3>
      <div className="measure mt-3">{children}</div>
      <div className="mt-7 flex flex-wrap items-center gap-x-7 gap-y-3">
        <a href={mailHref} className={buttonClass({})}>
          Open it in your mail app
        </a>
        <button type="button" onClick={onEdit} className="link-line py-1.5 font-medium">
          Change something
        </button>
      </div>
    </div>
  );
}
