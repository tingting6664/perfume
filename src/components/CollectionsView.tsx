import { useState } from 'react';
import { ArrowRight, ShoppingCart, Sparkles } from 'lucide-react';
import {
  COLLECTIONS,
  DISCOVERY_PRODUCTS,
  type OlfactoryFamily,
  type Product,
} from '../data/catalog';
import { FragranceArtwork } from './FragranceArtwork';
import type { StoreFilter } from './StorefrontView';

type CollectionNoteFilter = 'all' | OlfactoryFamily;

interface CollectionsViewProps {
  onOpenProduct: (productId: string) => void;
  onExploreStoreCategory: (filter: StoreFilter, sectionId: string) => void;
  onAddProduct: (product: Product) => void;
}

export function CollectionsView({
  onOpenProduct,
  onExploreStoreCategory,
  onAddProduct,
}: CollectionsViewProps) {
  const [noteFilter, setNoteFilter] = useState<CollectionNoteFilter>('all');

  const noteTabs: { id: CollectionNoteFilter; label: string }[] = [
    { id: 'all', label: '全部系列 (4)' },
    { id: 'woody', label: '木質琥珀' },
    { id: 'floral', label: '花香玫瑰' },
    { id: 'spicy', label: '辛香東方' },
    { id: 'fresh', label: '清新柑苔' },
  ];

  const visibleCollections = COLLECTIONS.filter(
    (col) => noteFilter === 'all' || col.notes.includes(noteFilter)
  );

  return (
    <main className="max-w-6xl w-full mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col gap-6">
      {/* Page Intro */}
      <section aria-label="香氛系列總覽" className="flex flex-col gap-1.5">
        <span className="font-label text-[11px] font-semibold text-accent uppercase tracking-wider">
          MAYFAIR FRAGRANCE ARCHIVE
        </span>
        <h1 className="font-display text-[24px] md:text-[32px] font-semibold text-light-on-surface text-balance">
          探索 Penhaligon&apos;s 香氛系列
        </h1>
        <p className="font-body text-[13px] md:text-[14px] text-light-on-surface-variant max-w-2xl">
          從維多利亞莊園的獸首肖像到 1870 年倫敦碼頭的異國香料，依香調與故事挑選您的專屬系列。
        </p>
      </section>

      {/* Olfactory Family Filter Pills */}
      <div
        className="flex items-center gap-1.5 overflow-x-auto no-scrollbar pb-1"
        role="tablist"
        aria-label="香調屬性篩選"
      >
        {noteTabs.map((tab) => {
          const active = noteFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => setNoteFilter(tab.id)}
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

      {/* Collection Cards List */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
        {visibleCollections.map((col) => {
          const badgeClass =
            col.badgeVariant === 'accent'
              ? 'bg-accent text-on-accent'
              : col.badgeVariant === 'primary'
                ? 'bg-light-primary text-light-on-primary'
                : 'bg-light-inverse-surface text-light-inverse-on-surface';

          const isPrimaryCta = col.actionType === 'storefront-portraits';

          return (
            <article
              key={col.id}
              className="bg-light-surface-container-lowest border border-light-outline-variant rounded overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] bg-light-surface-container-low border-b border-light-outline-variant overflow-hidden">
                <FragranceArtwork
                  image={col.image}
                  alt={col.title}
                  className="w-full h-full object-cover"
                />
                <span
                  className={`absolute top-3 left-3 px-2 py-0.5 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${badgeClass}`}
                >
                  {col.badge}
                </span>
              </div>

              <div className="p-4 flex-1 flex flex-col justify-between gap-3">
                <div className="flex flex-col gap-2">
                  <div className="flex items-baseline justify-between gap-2">
                    <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
                      {col.title}
                    </h2>
                    <span className="font-mono text-[12px] font-semibold text-light-primary tabular-nums shrink-0">
                      {col.priceLabel}
                    </span>
                  </div>
                  <p className="font-body text-[13px] text-light-on-surface-variant leading-relaxed">
                    {col.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {col.chips.map((chip) => (
                      <button
                        key={chip.label}
                        type="button"
                        onClick={() => chip.productId && onOpenProduct(chip.productId)}
                        className="px-2.5 py-1 min-h-8 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-[11px] font-semibold text-light-on-surface hover:border-light-primary transition-colors cursor-pointer"
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>

                {col.actionType === 'add-discovery' ? (
                  <button
                    type="button"
                    onClick={() => {
                      const prod =
                        col.discoveryProductId &&
                        DISCOVERY_PRODUCTS[col.discoveryProductId];
                      if (prod) onAddProduct(prod);
                    }}
                    className="mt-1 inline-flex items-center justify-center gap-1.5 h-10 rounded bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:border-light-primary font-label text-[13px] font-semibold transition-colors cursor-pointer"
                  >
                    <span>{col.ctaLabel}</span>
                    <ShoppingCart className="w-4 h-4" aria-hidden="true" />
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() =>
                      onExploreStoreCategory(
                        col.actionType === 'storefront-portraits' ? 'portraits' : 'classic',
                        col.actionType === 'storefront-portraits'
                          ? 'portraits-section'
                          : 'classic-section'
                      )
                    }
                    className={`mt-1 inline-flex items-center justify-center gap-1.5 h-10 rounded font-label text-[13px] font-semibold transition-colors cursor-pointer ${
                      isPrimaryCta
                        ? 'bg-light-primary text-light-on-primary hover:bg-light-primary-container'
                        : 'bg-light-surface-container-lowest text-light-primary border border-light-outline-variant hover:border-light-primary'
                    }`}
                  >
                    <span>{col.ctaLabel}</span>
                    <ArrowRight className="w-4 h-4" aria-hidden="true" />
                  </button>
                )}
              </div>
            </article>
          );
        })}
      </div>

      {/* Discovery Set Quick Card */}
      <section
        aria-label="試香組推薦"
        className="bg-light-primary text-light-on-primary rounded-md p-4 md:p-6 border border-light-primary-container flex flex-col md:flex-row md:items-center md:justify-between gap-4"
      >
        <div className="flex flex-col gap-1.5 max-w-2xl">
          <div className="flex items-center gap-1.5">
            <Sparkles className="w-4 h-4 text-accent" aria-hidden="true" />
            <span className="font-label text-[11px] font-semibold text-light-inverse-primary uppercase tracking-wider">
              DISCOVERY SETS
            </span>
          </div>
          <h2 className="font-headline text-[18px] md:text-[22px] font-semibold text-light-on-primary">
            還沒決定本命香嗎？從 2ml 探索禮盒開始
          </h2>
          <p className="font-body text-[13px] text-light-on-primary/90">
            Portraits 獸首 10 入探索組（$55.00 USD），購買後即贈等值正貨折抵券。
          </p>
        </div>

        <button
          type="button"
          onClick={() => onAddProduct(DISCOVERY_PRODUCTS['portraits-discovery'])}
          className="h-11 px-5 rounded bg-accent text-on-accent font-label text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 shrink-0 hover:opacity-95 transition-opacity cursor-pointer whitespace-nowrap"
        >
          <span>加入探索禮盒 · $55.00 USD</span>
        </button>
      </section>
    </main>
  );
}
