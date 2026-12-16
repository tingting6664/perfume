import { useState } from 'react';
import { Gift, Heart, ShoppingCart } from 'lucide-react';
import type { Product, ProductEdition } from '../data/catalog';
import { FragranceArtwork } from './FragranceArtwork';

interface ProductDetailViewProps {
  product: Product;
  isWishlisted: boolean;
  onToggleWishlist: (productId: string) => void;
  onAddToBag: (product: Product, edition: ProductEdition) => void;
}

export function ProductDetailView({
  product,
  isWishlisted,
  onToggleWishlist,
  onAddToBag,
}: ProductDetailViewProps) {
  const [selectedThumbIndex, setSelectedThumbIndex] = useState(0);
  const [selectedEditionId, setSelectedEditionId] = useState(
    product.editions[0]?.id ?? 'classic'
  );

  const selectedEdition =
    product.editions.find((e) => e.id === selectedEditionId) ?? product.editions[0];

  const badgeStyle =
    product.badge === 'NEW' || product.badge === 'LIMITED'
      ? 'bg-accent text-on-accent'
      : product.badge === 'SOLD OUT'
        ? 'bg-light-inverse-surface text-light-inverse-on-surface'
        : 'bg-light-primary text-light-on-primary';

  // Build 3-slot gallery: slot 0 uses product's primary artwork (photo or SVG), slots 1-2 use gallery images
  const gallerySlots: { type: 'primary' | 'image'; image?: string; label: string }[] = [
    { type: 'primary', image: product.image, label: '瓶身主圖' },
    ...product.galleryImages.slice(1, 3).map((img, i) => ({
      type: 'image' as const,
      image: img,
      label: i === 0 ? '系列陳列' : '情境氛圍',
    })),
  ];

  // Ensure 3 slots if product has fewer secondary gallery images
  while (gallerySlots.length < 3 && product.galleryImages[gallerySlots.length - 1]) {
    gallerySlots.push({
      type: 'image',
      image: product.galleryImages[gallerySlots.length - 1],
      label: '系列典藏',
    });
  }

  const activeSlot = gallerySlots[selectedThumbIndex] ?? gallerySlots[0];

  return (
    <div className="pb-24 md:pb-12">
      <main className="max-w-6xl mx-auto md:px-6 md:py-8 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-10">
        {/* Left Column: Square Product Image + Thumbnail Strip */}
        <div className="lg:col-span-6 flex flex-col gap-4">
          <div className="relative aspect-square bg-light-surface-container-low border-b md:border border-light-outline-variant md:rounded overflow-hidden">
            <FragranceArtwork
              image={activeSlot.type === 'primary' ? product.image : activeSlot.image}
              svgMotif={activeSlot.type === 'primary' ? product.svgMotif : undefined}
              alt={product.name}
              className="w-full h-full object-cover"
            />
            {product.badge && (
              <span
                className={`absolute top-3 left-3 px-2 py-0.5 rounded-sm font-label text-[11px] font-semibold uppercase tracking-wider ${badgeStyle}`}
              >
                {product.badge}
              </span>
            )}
          </div>

          <div className="px-4 md:px-0 grid grid-cols-3 gap-2 sm:gap-3">
            {gallerySlots.map((slot, idx) => {
              const active = selectedThumbIndex === idx;
              return (
                <button
                  key={`${slot.label}-${idx}`}
                  type="button"
                  onClick={() => setSelectedThumbIndex(idx)}
                  aria-label={slot.label}
                  className={`aspect-square rounded overflow-hidden bg-light-surface-container-low cursor-pointer transition-colors ${
                    active
                      ? 'border-2 border-light-primary'
                      : 'border border-light-outline-variant hover:border-light-primary/60'
                  }`}
                >
                  <FragranceArtwork
                    image={slot.type === 'primary' ? product.image : slot.image}
                    svgMotif={slot.type === 'primary' ? product.svgMotif : undefined}
                    alt={slot.label}
                    compact
                    className="w-full h-full object-cover"
                  />
                </button>
              );
            })}
          </div>
        </div>

        {/* Right Column: Title, Price, Editions, Olfactory Pyramid, Story & Desktop Purchase Module */}
        <div className="lg:col-span-6 flex flex-col gap-6 px-4 md:px-0">
          {/* Title & Price Block */}
          <section className="flex flex-col gap-1">
            <div className="flex items-center justify-between gap-2">
              <span className="font-label text-[11px] font-semibold text-accent uppercase tracking-wider">
                {product.collectionTag}
              </span>
              <span
                className={`font-label text-[11px] font-semibold ${
                  product.soldOut ? 'text-light-error' : 'text-light-primary'
                }`}
              >
                {product.soldOut ? '暫無庫存 · 倫敦補貨中' : '現貨 · 倫敦直送'}
              </span>
            </div>
            <h1 className="font-display text-[24px] md:text-[30px] font-semibold text-light-on-surface leading-tight">
              {product.name}
            </h1>
            <p className="font-body text-[13px] text-light-on-surface-variant">
              {product.subtitle}
            </p>
            <p className="font-body text-[13px] text-light-on-surface-variant mt-1 leading-relaxed">
              {product.story}
            </p>
            <p className="font-mono text-[24px] font-semibold text-light-on-surface tabular-nums mt-2">
              ${selectedEdition.price.toFixed(2)} USD
            </p>
          </section>

          {/* Edition Selector */}
          <section className="flex flex-col gap-2">
            <span className="font-label text-[13px] font-semibold text-light-on-surface">
              選擇規格
            </span>
            <div className="grid grid-cols-2 gap-2.5">
              {product.editions.map((ed) => {
                const active = selectedEdition.id === ed.id;
                return (
                  <button
                    key={ed.id}
                    type="button"
                    onClick={() => setSelectedEditionId(ed.id)}
                    className={`p-3 rounded text-left transition-colors cursor-pointer ${
                      active
                        ? 'border-2 border-light-primary bg-light-surface-container-low'
                        : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary/60'
                    }`}
                  >
                    <span className="block font-title text-[13px] font-semibold text-light-on-surface">
                      {ed.label}
                    </span>
                    <span
                      className={`font-mono text-[11px] font-semibold tabular-nums ${
                        active ? 'text-light-primary' : 'text-light-on-surface-variant'
                      }`}
                    >
                      ${ed.price.toFixed(2)} USD
                    </span>
                  </button>
                );
              })}
            </div>
          </section>

          {/* Desktop Action Row */}
          <div className="hidden md:flex items-center gap-3">
            <button
              type="button"
              onClick={() => onToggleWishlist(product.id)}
              aria-label={isWishlisted ? '移除收藏' : '收藏商品'}
              className={`w-12 h-11 rounded border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
                isWishlisted
                  ? 'border-accent bg-light-surface-container-low text-accent'
                  : 'border-light-outline-variant bg-light-surface-container-lowest text-light-primary hover:border-light-primary'
              }`}
            >
              <Heart
                className="w-5 h-5"
                fill={isWishlisted ? 'currentColor' : 'none'}
                aria-hidden="true"
              />
            </button>
            <button
              type="button"
              disabled={product.soldOut}
              onClick={() => onAddToBag(product, selectedEdition)}
              className={`flex-1 h-11 rounded font-label text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
                product.soldOut
                  ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
                  : 'bg-light-primary text-light-on-primary hover:bg-light-primary-container cursor-pointer'
              }`}
            >
              <ShoppingCart className="w-4 h-4" aria-hidden="true" />
              <span>
                {product.soldOut
                  ? `已售罄 · $${selectedEdition.price.toFixed(2)} USD`
                  : `加入購物袋 · $${selectedEdition.price.toFixed(2)} USD`}
              </span>
            </button>
          </div>

          {/* Olfactory Pyramid */}
          <section className="p-4 bg-light-surface-container-lowest border border-light-outline-variant rounded flex flex-col gap-2.5">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-1.5">
              香氛金字塔
            </h2>
            <div className="flex flex-col gap-1 font-body text-[13px]">
              <div className="flex justify-between gap-3 py-1.5 border-b border-light-surface-container">
                <span className="font-label text-[11px] font-semibold text-light-primary shrink-0">
                  前調 TOP
                </span>
                <span className="text-light-on-surface text-right">{product.notes.top}</span>
              </div>
              <div className="flex justify-between gap-3 py-1.5 border-b border-light-surface-container">
                <span className="font-label text-[11px] font-semibold text-light-primary shrink-0">
                  中調 HEART
                </span>
                <span className="text-light-on-surface text-right">{product.notes.heart}</span>
              </div>
              <div className="flex justify-between gap-3 py-1.5">
                <span className="font-label text-[11px] font-semibold text-light-primary shrink-0">
                  基調 BASE
                </span>
                <span className="text-light-on-surface text-right">{product.notes.base}</span>
              </div>
            </div>
          </section>

          {/* Story & Notice */}
          <section className="p-4 bg-light-surface-container-low border border-light-outline-variant rounded flex flex-col gap-1.5">
            <div className="flex items-center gap-1.5 text-accent">
              <Gift className="w-4 h-4" aria-hidden="true" />
              <span className="font-label text-[13px] font-semibold text-light-on-surface">
                官方限定禮遇
              </span>
            </div>
            <p className="font-body text-[13px] text-light-on-surface-variant leading-relaxed">
              購買正貨即贈 Mayfair 經典 2ml 針管體驗組與專屬緞帶禮袋，滿 $250.00 USD 享全球免運。
            </p>
          </section>
        </div>
      </main>

      {/* Fixed Mobile Bottom Action Dock */}
      <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-2 flex items-center gap-2">
        <button
          type="button"
          onClick={() => onToggleWishlist(product.id)}
          aria-label={isWishlisted ? '移除收藏' : '收藏商品'}
          className={`w-12 h-11 rounded border inline-flex items-center justify-center shrink-0 transition-colors cursor-pointer ${
            isWishlisted
              ? 'border-accent bg-light-surface-container-low text-accent'
              : 'border-light-outline-variant bg-light-surface-container-lowest text-light-primary'
          }`}
        >
          <Heart
            className="w-5 h-5"
            fill={isWishlisted ? 'currentColor' : 'none'}
            aria-hidden="true"
          />
        </button>

        <button
          type="button"
          disabled={product.soldOut}
          onClick={() => onAddToBag(product, selectedEdition)}
          className={`flex-1 h-11 rounded font-label text-[13px] font-semibold inline-flex items-center justify-center gap-2 transition-colors ${
            product.soldOut
              ? 'bg-light-surface-container-high text-light-on-surface-variant cursor-not-allowed'
              : 'bg-light-primary text-light-on-primary cursor-pointer'
          }`}
        >
          <ShoppingCart className="w-4 h-4" aria-hidden="true" />
          <span>
            {product.soldOut
              ? `已售罄 · $${selectedEdition.price.toFixed(2)} USD`
              : `加入購物袋 · $${selectedEdition.price.toFixed(2)} USD`}
          </span>
        </button>
      </div>
    </div>
  );
}
