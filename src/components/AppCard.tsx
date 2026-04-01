import type { PropsWithChildren, ReactNode } from 'react';

export function AppCard({ title, subtitle, action, children, className = '' }: PropsWithChildren<{ title?: string; subtitle?: string; action?: ReactNode; className?: string }>) {
  return (
    <section className={`surface p-4 ${className}`}>
      {(title || subtitle || action) && (
        <div className="mb-3 flex items-start justify-between gap-3">
          <div>
            {subtitle ? <div className="label-sm mb-1">{subtitle}</div> : null}
            {title ? <h3 className="text-base font-semibold text-slate-900">{title}</h3> : null}
          </div>
          {action}
        </div>
      )}
      {children}
    </section>
  );
}
