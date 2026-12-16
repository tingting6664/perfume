import { useState, type FormEvent } from 'react';
import {
  ArrowRight,
  BadgeCheck,
  CheckCircle2,
  Gift,
  Minus,
  Plus,
  ShoppingBag,
  X,
} from 'lucide-react';
import type { CartItem, MemberProfile } from '../data/catalog';
import { FragranceArtwork } from './FragranceArtwork';

interface CartViewProps {
  items: CartItem[];
  member: MemberProfile;
  onUpdateQty: (productId: string, editionId: string, delta: number) => void;
  onRemoveItem: (productId: string, editionId: string) => void;
  onOpenProduct: (productId: string) => void;
  onBrowseStore: () => void;
  onPlaceOrder: (shipping: { recipient: string; phone: string; address: string; note: string }) => string;
  onViewOrders: () => void;
}

export function CartView({
  items,
  member,
  onUpdateQty,
  onRemoveItem,
  onOpenProduct,
  onBrowseStore,
  onPlaceOrder,
  onViewOrders,
}: CartViewProps) {
  const [checkoutOpen, setCheckoutOpen] = useState(false);
  const [recipient, setRecipient] = useState(member.name);
  const [phone, setPhone] = useState(member.phone);
  const [address, setAddress] = useState(member.address);
  const [giftNote, setGiftNote] = useState('');
  const [completedOrderNo, setCompletedOrderNo] = useState<string | null>(null);

  const subtotal = items.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
  const qualifiesFreeShipping = subtotal >= 250;
  const shipping = subtotal > 0 && !qualifiesFreeShipping ? 25 : 0;
  const total = subtotal + shipping;
  const remainingForFreeShipping = Math.max(0, 250 - subtotal);

  const handleConfirmOrder = (e: FormEvent) => {
    e.preventDefault();
    const orderNo = onPlaceOrder({
      recipient: recipient.trim() || member.name,
      phone: phone.trim() || member.phone,
      address: address.trim() || member.address,
      note: giftNote.trim(),
    });
    setCheckoutOpen(false);
    setCompletedOrderNo(orderNo);
  };

  if (completedOrderNo) {
    return (
      <main className="max-w-2xl mx-auto px-4 md:px-6 py-10">
        <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-6 md:p-8 flex flex-col items-center text-center gap-4">
          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-primary flex items-center justify-center">
            <CheckCircle2 className="w-6 h-6" aria-hidden="true" />
          </div>
          <span className="font-label text-[11px] font-semibold text-accent uppercase tracking-wider">
            ORDER CONFIRMED
          </span>
          <h1 className="font-display text-[24px] font-semibold text-light-on-surface">
            感謝您的訂購，倫敦旗艦倉備貨中
          </h1>
          <p className="font-body text-[13px] text-light-on-surface-variant max-w-md leading-relaxed">
            訂單編號{' '}
            <span className="font-mono font-semibold text-light-primary">{completedOrderNo}</span>{' '}
            已成立並寄送電子收據至 {member.email}，專屬禮遇點數已同步累計至您的會員帳戶。
          </p>
          <div className="flex flex-col sm:flex-row gap-2.5 w-full pt-2">
            <button
              type="button"
              onClick={onViewOrders}
              className="flex-1 h-11 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold cursor-pointer"
            >
              前往會員中心查看訂單
            </button>
            <button
              type="button"
              onClick={onBrowseStore}
              className="flex-1 h-11 rounded border border-light-outline-variant bg-light-surface-container-lowest text-light-on-surface font-label text-[13px] font-semibold hover:border-light-primary cursor-pointer"
            >
              繼續探索香氛
            </button>
          </div>
        </div>
      </main>
    );
  }

  return (
    <div className="pb-28 md:pb-12">
      <main className="max-w-6xl w-full mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col gap-4 md:gap-6">
        {/* Free Shipping Banner */}
        <div className="rounded bg-light-surface-container-low border border-light-outline-variant p-2.5 sm:p-3 flex items-center gap-2">
          <BadgeCheck className="w-4 h-4 text-light-primary shrink-0" aria-hidden="true" />
          <p className="font-body text-[12px] text-light-on-surface">
            {items.length === 0
              ? '單筆消費滿 $250.00 USD 享全球免運與專屬緞帶禮盒包裝'
              : qualifiesFreeShipping
                ? '已達 $250.00 USD 全球免運門檻，享免費緞帶禮盒包裝'
                : `再消費 $${remainingForFreeShipping.toFixed(2)} USD 即達 $250.00 USD 全球免運門檻`}
          </p>
        </div>

        {items.length === 0 ? (
          <div className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-8 text-center flex flex-col items-center gap-3">
            <div className="w-12 h-12 rounded-full bg-light-surface-container-low text-light-on-surface-variant flex items-center justify-center">
              <ShoppingBag className="w-5 h-5" aria-hidden="true" />
            </div>
            <h1 className="font-headline text-[18px] font-semibold text-light-on-surface">
              您的購物袋目前為空
            </h1>
            <p className="font-body text-[13px] text-light-on-surface-variant">
              探索 Portraits 獸首肖像或經典英倫系列，尋覓專屬英倫香氛。
            </p>
            <button
              type="button"
              onClick={onBrowseStore}
              className="mt-1 px-5 h-10 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold cursor-pointer"
            >
              回到商店探索
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-8 items-start">
            {/* Cart Items & Complimentary Gift */}
            <div className="lg:col-span-7 flex flex-col gap-3">
              {items.map((item) => {
                const lineTotal = item.unitPrice * item.quantity;
                return (
                  <article
                    key={`${item.productId}-${item.editionId}`}
                    className="bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 flex gap-4"
                  >
                    <button
                      type="button"
                      onClick={() => onOpenProduct(item.productId)}
                      className="w-20 h-20 rounded bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0 cursor-pointer"
                    >
                      <FragranceArtwork
                        image={item.image}
                        svgMotif={item.svgMotif}
                        alt={item.name}
                        compact
                        className="w-full h-full object-cover"
                      />
                    </button>

                    <div className="flex-1 flex flex-col justify-between gap-2 min-w-0">
                      <div className="flex items-start justify-between gap-2">
                        <div className="min-w-0">
                          <span className="font-label text-[11px] font-semibold text-accent uppercase">
                            {item.collectionTag}
                          </span>
                          <button
                            type="button"
                            onClick={() => onOpenProduct(item.productId)}
                            className="block text-left cursor-pointer"
                          >
                            <h2 className="font-title text-[13px] sm:text-[14px] font-semibold text-light-on-surface truncate">
                              {item.name}
                            </h2>
                          </button>
                          <p className="font-body text-[11px] text-light-on-surface-variant">
                            {item.chineseSubtitle}
                          </p>
                        </div>

                        <button
                          type="button"
                          onClick={() => onRemoveItem(item.productId, item.editionId)}
                          aria-label={`移除 ${item.name}`}
                          className="w-8 h-8 -mr-1 -mt-1 inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer shrink-0"
                        >
                          <X className="w-4 h-4" aria-hidden="true" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-1">
                        <span className="font-mono text-[13px] font-semibold text-light-on-surface tabular-nums">
                          ${lineTotal.toFixed(2)} USD
                        </span>

                        <div className="inline-flex items-center border border-light-outline-variant rounded bg-light-surface-container-lowest">
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.editionId, -1)}
                            disabled={item.quantity <= 1}
                            aria-label="減少數量"
                            className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface disabled:opacity-40 cursor-pointer disabled:cursor-not-allowed"
                          >
                            <Minus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                          <span className="w-7 text-center font-mono text-[12px] font-semibold text-light-on-surface tabular-nums">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => onUpdateQty(item.productId, item.editionId, 1)}
                            aria-label="增加數量"
                            className="w-8 h-8 inline-flex items-center justify-center text-light-on-surface cursor-pointer"
                          >
                            <Plus className="w-3.5 h-3.5" aria-hidden="true" />
                          </button>
                        </div>
                      </div>
                    </div>
                  </article>
                );
              })}

              {/* Complimentary Gift */}
              {qualifiesFreeShipping && (
                <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3 flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5">
                    <Gift className="w-4 h-4 text-accent shrink-0" aria-hidden="true" />
                    <div className="flex flex-col">
                      <span className="font-title text-[13px] font-semibold text-light-on-surface">
                        滿額贈禮：Mayfair 2ml 針管組
                      </span>
                      <span className="font-body text-[11px] text-light-on-surface-variant">
                        隨 Portraits 正貨自動附贈 × 1
                      </span>
                    </div>
                  </div>
                  <span className="font-mono text-[11px] font-semibold text-light-primary tabular-nums shrink-0">
                    $0.00
                  </span>
                </div>
              )}
            </div>

            {/* Order Summary */}
            <section className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 md:p-5 flex flex-col gap-3">
              <h2 className="font-headline text-[18px] font-semibold text-light-on-surface border-b border-light-outline-variant pb-2">
                結帳明細
              </h2>
              <div className="flex justify-between font-body text-[13px]">
                <span className="text-light-on-surface-variant">商品小計</span>
                <span className="font-mono text-light-on-surface tabular-nums">
                  ${subtotal.toFixed(2)} USD
                </span>
              </div>
              <div className="flex justify-between font-body text-[13px]">
                <span className="text-light-on-surface-variant">國際空運運費</span>
                <span className="font-mono text-light-primary tabular-nums">
                  ${shipping.toFixed(2)} USD
                </span>
              </div>
              <div className="flex justify-between items-baseline border-t border-light-outline-variant pt-3">
                <span className="font-title text-[15px] font-semibold text-light-on-surface">
                  應付總金額
                </span>
                <span className="font-mono text-[18px] font-semibold text-light-on-surface tabular-nums">
                  ${total.toFixed(2)} USD
                </span>
              </div>

              <button
                type="button"
                onClick={() => setCheckoutOpen(true)}
                className="hidden md:inline-flex mt-2 w-full h-11 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold items-center justify-center gap-1.5 hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                <span>前往結帳</span>
                <ArrowRight className="w-4 h-4" aria-hidden="true" />
              </button>
            </section>
          </div>
        )}
      </main>

      {/* Fixed Mobile Checkout Dock */}
      {items.length > 0 && (
        <div className="md:hidden fixed bottom-0 inset-x-0 z-40 bg-light-surface-container-lowest border-t border-light-outline-variant px-4 py-2 flex items-center justify-between gap-4">
          <div className="flex flex-col">
            <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
              應付總計
            </span>
            <span className="font-mono text-[18px] font-semibold text-light-on-surface tabular-nums">
              ${total.toFixed(2)} USD
            </span>
          </div>
          <button
            type="button"
            onClick={() => setCheckoutOpen(true)}
            className="flex-1 h-11 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold inline-flex items-center justify-center gap-1.5 cursor-pointer"
          >
            <span>前往結帳</span>
            <ArrowRight className="w-4 h-4" aria-hidden="true" />
          </button>
        </div>
      )}

      {/* Checkout Verification Modal */}
      {checkoutOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-dialog-title"
        >
          <div className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-lg sm:rounded-md p-5 flex flex-col gap-4 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
              <h2
                id="checkout-dialog-title"
                className="font-headline text-[18px] font-semibold text-light-on-surface"
              >
                確認國際配送與結帳資訊
              </h2>
              <button
                type="button"
                onClick={() => setCheckoutOpen(false)}
                aria-label="關閉結帳視窗"
                className="w-9 h-9 rounded inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            <form onSubmit={handleConfirmOrder} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="checkout-recipient"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  收件人姓名
                </label>
                <input
                  id="checkout-recipient"
                  type="text"
                  required
                  value={recipient}
                  onChange={(e) => setRecipient(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="checkout-phone"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  聯絡手機
                </label>
                <input
                  id="checkout-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-[13px] text-light-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="checkout-address"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  國際配送地址
                </label>
                <input
                  id="checkout-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="checkout-note"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  禮卡署名 / 配送備註（選填）
                </label>
                <input
                  id="checkout-note"
                  type="text"
                  value={giftNote}
                  onChange={(e) => setGiftNote(e.target.value)}
                  placeholder="例：附 Mayfair 燙金祝賀卡"
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface"
                />
              </div>

              <div className="bg-light-surface-container-low border border-light-outline-variant rounded p-3 flex items-center justify-between">
                <span className="font-title text-[13px] font-semibold text-light-on-surface">
                  本次結帳總計
                </span>
                <span className="font-mono text-[16px] font-semibold text-light-primary tabular-nums">
                  ${total.toFixed(2)} USD
                </span>
              </div>

              <button
                type="submit"
                className="h-11 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold hover:bg-light-primary-container transition-colors cursor-pointer"
              >
                確認下單並完成結帳
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}
