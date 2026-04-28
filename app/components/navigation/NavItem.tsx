'use client';

interface NavItemProps {
  label: string;
  active?: boolean;
  onClick?: () => void;
}

export default function NavItem({ label, active = false, onClick }: NavItemProps) {
  return (
    <button
      className={`nav-item${active ? ' active' : ''}`}
      onClick={onClick}
      aria-current={active ? 'page' : undefined}
    >
      {label}
    </button>
  );
}
