import { ArrowLeft, Search, ShoppingBag } from 'lucide-react';

export type AppScreen = 'home' | 'collections' | 'product' | 'cart' | 'member';

interface TopBarProps {
  screen: AppScreen;
  bagCount: number;
  searchOpen?: boolean;
  onToggleSearch?: () => void;
  onNavigate: (screen: AppScreen) => void;
  onBack?: () => void;
}

export function TopBar({
  screen,
  bagCount,
  searchOpen = false,
  onToggleSearch,
  onNavigate,
  onBack,
}: TopBarProps) {
  const isContextual = screen === 'product' || screen === 'cart';

  if (isContextual) {
    const title = screen === 'cart' ? `購物袋 (${bagCount})` : '商品詳情';
    return (
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
        <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={onBack ?? (() => onNavigate('home'))}
            aria-label="返回上一頁"
            className="w-10 h-10 rounded border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:border-light-primary transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" aria-hidden="true" />
          </button>

          <span className="font-title text-[15px] font-semibold text-light-on-surface truncate">
            {title}
          </span>

          {screen === 'product' ? (
            <button
              type="button"
              onClick={() => onNavigate('cart')}
              aria-label="開啟購物袋"
              className="relative w-10 h-10 rounded border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface hover:border-light-primary transition-colors cursor-pointer"
            >
              <ShoppingBag className="w-4 h-4" aria-hidden="true" />
              <span className="absolute -top-1.5 -right-1.5 min-w-5 h-5 px-1 rounded-full bg-accent text-on-accent font-label text-[11px] font-semibold inline-flex items-center justify-center tabular-nums">
                {bagCount}
              </span>
            </button>
          ) : (
            <div className="w-10 h-10" aria-hidden="true" />
          )}
        </div>
      </header>
    );
  }

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-6xl mx-auto px-4 md:px-6 h-14 flex items-center justify-between gap-4 md:gap-8">
        <button
          type="button"
          onClick={() => onNavigate('home')}
          className="flex items-center gap-2 text-left cursor-pointer shrink-0"
        >
          <div className="w-8 h-8 rounded bg-light-primary text-light-on-primary flex items-center justify-center border border-light-primary shrink-0">
            <span className="font-headline text-[15px] font-semibold">P</span>
          </div>
          <div className="flex flex-col">
            <span className="font-headline text-[15px] font-semibold text-light-on-surface tracking-wide leading-none whitespace-nowrap">
              PENHALIGON&apos;S
            </span>
            <span className="font-mono text-[11px] font-semibold text-light-primary leading-tight whitespace-nowrap">
              GLOBAL · USD $
            </span>
          </div>
        </button>

        {/* Desktop navigation links */}
        <nav aria-label="主要導覽" className="hidden md:flex items-center gap-6">
          {(
            [
              { id: 'home', label: '首頁商店' },
              { id: 'collections', label: '香氛系列' },
              { id: 'cart', label: `購物袋 (${bagCount})` },
              { id: 'member', label: '會員中心' },
            ] as const
          ).map((item) => {
            const active = screen === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onNavigate(item.id)}
                className={`text-[13px] font-semibold whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer ${
                  active
                    ? 'text-light-primary border-light-primary'
                    : 'text-light-on-surface-variant border-transparent hover:text-light-primary'
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div className="flex items-center gap-1.5 shrink-0">
          {screen === 'home' && onToggleSearch && (
            <button
              type="button"
              onClick={onToggleSearch}
              aria-label="搜尋香水"
              aria-expanded={searchOpen}
              className={`inline-flex items-center justify-center w-10 h-10 rounded border transition-colors cursor-pointer ${
                searchOpen
                  ? 'bg-light-primary text-light-on-primary border-light-primary'
                  : 'bg-light-surface-container-lowest text-light-on-surface border-light-outline-variant hover:border-light-primary'
              }`}
            >
              <Search className="w-4 h-4" aria-hidden="true" />
            </button>
          )}

          <button
            type="button"
            onClick={() => onNavigate('cart')}
            aria-label="開啟購物袋"
            className="relative inline-flex items-center justify-center w-10 h-10 rounded bg-light-surface-container-lowest text-light-on-surface border border-light-outline-variant hover:border-light-primary transition-colors cursor-pointer"
          >
            <ShoppingBag className="w-4 h-4" aria-hidden="true" />
            <span
              role="status"
              className="absolute -top-1.5 -right-1.5 inline-flex items-center justify-center min-w-5 h-5 px-1 rounded-full bg-accent text-on-accent font-label text-[11px] font-semibold tabular-nums"
            >
              {bagCount}
            </span>
          </button>
        </div>
      </div>
    </header>
  );
}
