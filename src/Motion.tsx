import type {ReactNode} from 'react';

export function Reveal({children, className = ''}: {children: ReactNode; className?: string}) {
  return <div className={`reveal is-visible ${className}`}>{children}</div>;
}
