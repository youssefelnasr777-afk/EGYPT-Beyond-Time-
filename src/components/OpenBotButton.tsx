'use client';
import { Icon } from './Icon';

export function OpenBotButton({ label, className = 'btn btn-gold' }: { label: string; className?: string }) {
  return (
    <button type="button" className={className} onClick={() => window.dispatchEvent(new Event('egybot:open'))}>
      <Icon name="chat" size={18} />
      {label}
    </button>
  );
}
