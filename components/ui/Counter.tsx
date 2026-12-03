"use client";

type CounterProps = {
  to: number;
  duration?: number;
  suffix?: string;
  className?: string;
};

export function Counter({ to, suffix = "", className }: CounterProps) {
  return <span className={className}>{to}{suffix}</span>;
}
