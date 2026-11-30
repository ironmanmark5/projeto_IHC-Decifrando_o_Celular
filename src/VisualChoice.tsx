import type { ReactNode } from "react";

export default function VisualChoice({
  name,
  className,
  correct = false,
  onAnswer,
  children,
}: {
  name: string;
  className: string;
  correct?: boolean;
  onAnswer?: (correct: boolean) => void;
  children: ReactNode;
}) {
  return onAnswer ? (
    <button
      type="button"
      className={`${className} visual-choice`}
      aria-label={name}
      onClick={() => onAnswer(correct)}
    >
      {children}
    </button>
  ) : (
    <span className={className}>{children}</span>
  );
}
