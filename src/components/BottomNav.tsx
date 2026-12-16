import { Grid2X2, Home, ShoppingBag, User } from 'lucide-react';
import type { AppScreen } from './TopBar';

interface BottomNavProps {
  screen: AppScreen;
  bagCount: number;
  onNavigate: (screen: AppScreen) => void;
}

export function BottomNav({ screen, bagCount, onNavigate }: BottomNavProps) {
  const items: { id: AppScreen; label: string; icon: typeof Home }[] = [
    { id: 'home', label: '首頁', icon: Home },
    { id: 'collections', label: '系列', icon: Grid2X2 },
    { id: 'cart', label: '購物袋', icon: ShoppingBag },
    { id: 'member', label: '會員', icon: User },
  ];

  return (
    <nav
      aria-label="App 底部導覽"
      className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant h-16 grid grid-cols-4"
    >
      {items.map((item) => {
        const active = screen === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => onNavigate(item.id)}
            className={`relative flex flex-col items-center justify-center gap-1 transition-colors cursor-pointer ${
              active
                ? 'text-light-primary'
                : 'text-light-on-surface-variant hover:text-light-primary'
            }`}
          >
            <span className="relative inline-flex">
              <Icon
                className="w-[18px] h-[18px]"
                strokeWidth={active ? 2.4 : 1.8}
                aria-hidden="true"
              />
              {item.id === 'cart' && bagCount > 0 && (
                <span className="absolute -top-1.5 -right-2.5 min-w-4 h-4 px-1 rounded-full bg-accent text-on-accent font-label text-[10px] font-semibold inline-flex items-center justify-center tabular-nums">
                  {bagCount}
                </span>
              )}
            </span>
            <span className="font-label text-[11px] font-semibold whitespace-nowrap">
              {item.label}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
