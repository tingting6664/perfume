import { ArrowRight, ShoppingCart, X } from 'lucide-react';
import { IMAGES, PRODUCTS, type Product } from '../data/catalog';
import { FragranceArtwork } from './FragranceArtwork';

export type StoreFilter = 'all' | 'portraits' | 'classic' | 'best';

interface StorefrontViewProps {
  filter: StoreFilter;
  searchOpen: boolean;
  searchQuery: string;
  onSearchQueryChange: (q: string) => void;
  onSelectFilter: (filter: StoreFilter) => void;
  onOpenProduct: (productId: string) => void;
  onQuickAdd: (product: Product) => void;
}

function ProductCard({
  product,
  onOpenProduct,
  onQuickAdd,
}: {
  product: Product;
  onOpenProduct: (id: string) => void;
  onQuickAdd: (product: Product) => void;
}) {
  const badgeStyle =
    product.badge === 'NEW' || product.badge === 'LIMITED'
      ? 'bg-accent text-on-accent'
      : product.badge === 'SOLD OUT'
        ? 'bg-light-inverse-surface text-light-inverse-on-surface'
        : 'bg-light-primary text-light-on-primary';

  return (
    <article className="group flex flex-col h-full bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden hover:border-light-primary transition-colors">
      <button
        type="button"
        onClick={() => onOpenProduct(product.id)}
        className="relative aspect-square bg-light-surface-container-low border-b border-light-outline-variant block w-full overflow-hidden text-left cursor-pointer"
      >
        <FragranceArtwork
          image={product.image}
          svgMotif={product.svgMotif}
          alt={product.name}
          className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
        />
        {product.badge && (
          <span
            className={`absolute top-2 left-2 px-1.5 py-0.5 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${badgeStyle}`}
          >
            {product.badge}
          </span>
        )}
      </button>

      <div className="p-2.5 sm:p-3 flex flex-col flex-1 justify-between gap-2">
        <button
          type="button"
          onClick={() => onOpenProduct(product.id)}
          className="flex flex-col gap-0.5 text-left cursor-pointer"
        >
          <h3 className="font-title text-[13px] sm:text-[14px] font-semibold text-light-on-surface leading-snug">
            {product.shortName}
          </h3>
          <p className="font-body text-[11px] sm:text-[12px] text-light-on-surface-variant">
            {product.chineseName}
          </p>
        </button>

        <div className="flex items-center justify-between pt-1.5 border-t border-light-surface-container">
          <span
            className={`font-mono text-[13px] font-semibold tabular-nums ${
              product.soldOut ? 'text-light-on-surface-variant' : 'text-light-on-surface'
            }`}
          >
            ${product.price}
          </span>

          <button
            type="button"
            disabled={product.soldOut}
            onClick={() => onQuickAdd(product)}
            aria-label={product.soldOut ? `${product.shortName} 已售罄` : `將 ${product.shortName} 加入購物袋`}
            className={`w-9 h-9 rounded inline-flex items-center justify-center transition-colors ${
              product.soldOut
                ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                : 'bg-light-surface-container-low text-light-primary hover:bg-light-primary hover:text-light-on-primary cursor-pointer'
            }`}
          >
            <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      </div>
    </article>
  );
}

export function StorefrontView({
  filter,
  searchOpen,
  searchQuery,
  onSearchQueryChange,
  onSelectFilter,
  onOpenProduct,
  onQuickAdd,
}: StorefrontViewProps) {
  const normalizedQuery = searchQuery.trim().toLowerCase();

  const matchesProduct = (p: Product) => {
    const matchesFilter =
      filter === 'all' ||
      (filter === 'best' && p.isBest) ||
      p.category === filter;

    if (!matchesFilter) return false;
    if (!normalizedQuery) return true;

    const haystack = [
      p.name,
      p.shortName,
      p.chineseName,
      p.collectionTag,
      p.notes.top,
      p.notes.heart,
      p.notes.base,
    ]
      .join(' ')
      .toLowerCase();

    return haystack.includes(normalizedQuery);
  };

  const portraitProducts = PRODUCTS.filter((p) => p.category === 'portraits' && matchesProduct(p));
  const classicProducts = PRODUCTS.filter((p) => p.category === 'classic' && matchesProduct(p));

  const scrollToSection = (id: string, targetFilter: StoreFilter) => {
    onSelectFilter(targetFilter);
    setTimeout(() => {
      document.getElementById(id)?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 50);
  };

  const filterTabs: { id: StoreFilter; label: string }[] = [
    { id: 'all', label: '全部 (8)' },
    { id: 'portraits', label: '獸首系列 (4)' },
    { id: 'classic', label: '經典貿易 (4)' },
    { id: 'best', label: '暢銷 BEST' },
  ];

  return (
    <div className="flex flex-col">
      {/* Expandable Search Bar */}
      {searchOpen && (
        <div className="bg-light-surface-container-lowest border-b border-light-outline-variant">
          <div className="max-w-6xl mx-auto px-4 md:px-6 py-2.5 flex items-center gap-2">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQueryChange(e.target.value)}
              placeholder="搜尋香水名稱或香調（如：玫瑰、沉香、Lord George）..."
              aria-label="搜尋香水商品"
              autoFocus
              className="flex-1 px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface placeholder:text-light-on-surface-variant focus:outline-none focus:border-light-primary focus:ring-1 focus:ring-light-primary"
            />
            {searchQuery && (
              <button
                type="button"
                onClick={() => onSearchQueryChange('')}
                aria-label="清除搜尋"
                className="w-10 h-10 rounded border border-light-outline-variant inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </div>
      )}

      {/* Notice Strip */}
      <div className="bg-light-primary text-light-on-primary">
        <div className="max-w-6xl mx-auto px-4 md:px-6 py-1.5 flex items-center gap-2">
          <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-accent text-on-accent font-label text-[11px] font-semibold uppercase shrink-0">
            NOTICE
          </span>
          <p className="font-body text-[12px] sm:text-[13px] text-light-on-primary truncate">
            獸首系列滿 $250 USD 免運，贈 2ml 針管體驗組
          </p>
        </div>
      </div>

      <main className="max-w-6xl w-full mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col gap-6">
        {/* Hero Card */}
        <section
          aria-label="主打活動"
          className="relative rounded-md overflow-hidden border border-light-outline-variant bg-light-primary min-h-[220px] md:min-h-[340px] flex items-end"
        >
          <FragranceArtwork
            image={IMAGES.heroPortraits}
            alt="Penhaligon's Portraits 獸首肖像系列"
            className="absolute inset-0 w-full h-full object-cover object-center"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-light-primary via-light-primary/75 to-transparent" />
          <div className="relative z-10 p-4 md:p-8 flex flex-col items-start gap-2 max-w-xl">
            <span className="inline-flex items-center px-2 py-0.5 rounded-sm bg-accent text-on-accent font-label text-[11px] font-semibold uppercase tracking-wider">
              PORTRAITS
            </span>
            <h1 className="font-display text-[30px] md:text-[42px] leading-[1.18] font-semibold text-light-on-primary text-balance">
              英國貴族莊園的香氛秘辛
            </h1>
            <button
              type="button"
              onClick={() => scrollToSection('portraits-section', 'portraits')}
              className="mt-1 inline-flex items-center gap-1.5 px-4 py-2 min-h-10 rounded bg-light-surface-container-lowest text-light-primary font-label text-[13px] font-semibold hover:bg-light-surface-container-low transition-colors cursor-pointer whitespace-nowrap"
            >
              <span>探索獸首系列</span>
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </section>

        {/* Horizontal Collection Story Cards */}
        <section aria-label="精選系列分區" className="flex flex-col gap-2">
          <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
            精選系列分區
          </h2>
          <div className="grid grid-cols-2 gap-2 md:gap-4">
            <button
              type="button"
              onClick={() => scrollToSection('portraits-section', 'portraits')}
              className="group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[16/9] bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant w-full">
                <FragranceArtwork
                  image={IMAGES.storyPortraits}
                  alt="Portraits 獸首系列"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div className="p-2.5 md:p-3.5">
                <span className="font-label text-[11px] font-semibold text-accent uppercase tracking-wider">
                  PORTRAITS
                </span>
                <p className="font-title text-[13px] md:text-[15px] font-semibold text-light-on-surface">
                  獸首肖像系列
                </p>
              </div>
            </button>

            <button
              type="button"
              onClick={() => scrollToSection('classic-section', 'classic')}
              className="group flex flex-col text-left bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden hover:border-light-primary transition-colors cursor-pointer"
            >
              <div className="aspect-[16/9] bg-light-surface-container-low overflow-hidden border-b border-light-outline-variant w-full">
                <FragranceArtwork
                  image={IMAGES.storyClassic}
                  alt="經典與貿易系列"
                  className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-200"
                />
              </div>
              <div className="p-2.5 md:p-3.5">
                <span className="font-label text-[11px] font-semibold text-light-primary uppercase tracking-wider">
                  CLASSIC
                </span>
                <p className="font-title text-[13px] md:text-[15px] font-semibold text-light-on-surface">
                  經典與貿易系列
                </p>
              </div>
            </button>
          </div>
        </section>

        {/* Scrollable Filter Tabs */}
        <div
          className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
          role="tablist"
          aria-label="商品分類"
        >
          {filterTabs.map((tab) => {
            const active = filter === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => onSelectFilter(tab.id)}
                className={`shrink-0 px-3.5 py-1.5 min-h-10 rounded border font-label text-[12px] font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                  active
                    ? 'bg-light-primary text-light-on-primary border-light-primary'
                    : 'bg-light-surface-container-lowest text-light-on-surface-variant border-light-outline-variant hover:border-light-primary'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {portraitProducts.length === 0 && classicProducts.length === 0 && (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 text-center flex flex-col items-center gap-3">
            <p className="font-title text-[15px] font-semibold text-light-on-surface">
              找不到符合「{searchQuery}」的香氛作品
            </p>
            <p className="font-body text-[13px] text-light-on-surface-variant">
              試著清除關鍵字或切換篩選分類以瀏覽完整館藏。
            </p>
            <button
              type="button"
              onClick={() => {
                onSearchQueryChange('');
                onSelectFilter('all');
              }}
              className="px-4 py-2 min-h-10 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold cursor-pointer"
            >
              顯示全部香氛
            </button>
          </div>
        )}

        {/* Portraits Section */}
        {portraitProducts.length > 0 && (
          <section id="portraits-section" className="flex flex-col gap-3 scroll-mt-16">
            <div className="flex items-baseline justify-between">
              <h2 className="font-headline text-[18px] md:text-[22px] font-semibold text-light-on-surface">
                Portraits 獸首肖像
              </h2>
              <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                75ml EDP
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 items-stretch">
              {portraitProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={onOpenProduct}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
          </section>
        )}

        {/* Classic & Trade Routes Section */}
        {classicProducts.length > 0 && (
          <section id="classic-section" className="flex flex-col gap-3 scroll-mt-16">
            <div className="flex items-baseline justify-between">
              <h2 className="font-headline text-[18px] md:text-[22px] font-semibold text-light-on-surface">
                經典英倫與貿易路線
              </h2>
              <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                100ml
              </span>
            </div>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-2 sm:gap-4 items-stretch">
              {classicProducts.map((product) => (
                <ProductCard
                  key={product.id}
                  product={product}
                  onOpenProduct={onOpenProduct}
                  onQuickAdd={onQuickAdd}
                />
              ))}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}
