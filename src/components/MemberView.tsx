import { useState, type FormEvent } from 'react';
import {
  ChevronRight,
  Copy,
  Edit2,
  Headphones,
  Heart,
  Ticket,
  X,
} from 'lucide-react';
import {
  MEMBER_VOUCHERS,
  PRODUCTS,
  type MemberProfile,
  type OrderRecord,
} from '../data/catalog';
import { FragranceArtwork } from './FragranceArtwork';

interface MemberViewProps {
  member: MemberProfile;
  orders: OrderRecord[];
  wishlistIds: string[];
  onSaveProfile: (updated: Pick<MemberProfile, 'email' | 'phone' | 'address'>) => void;
  onOpenProduct: (productId: string) => void;
  onToggleWishlist: (productId: string) => void;
  onShowToast: (message: string) => void;
}

type UtilityModal = 'wishlist' | 'vouchers' | 'support' | null;

export function MemberView({
  member,
  orders,
  wishlistIds,
  onSaveProfile,
  onOpenProduct,
  onToggleWishlist,
  onShowToast,
}: MemberViewProps) {
  const [editing, setEditing] = useState(false);
  const [email, setEmail] = useState(member.email);
  const [phone, setPhone] = useState(member.phone);
  const [address, setAddress] = useState(member.address);
  const [activeModal, setActiveModal] = useState<UtilityModal>(null);

  const wishlistedProducts = PRODUCTS.filter((p) => wishlistIds.includes(p.id));

  const handleToggleEdit = () => {
    if (!editing) {
      setEmail(member.email);
      setPhone(member.phone);
      setAddress(member.address);
    }
    setEditing((prev) => !prev);
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    onSaveProfile({
      email: email.trim() || member.email,
      phone: phone.trim() || member.phone,
      address: address.trim() || member.address,
    });
    setEditing(false);
    onShowToast('已儲存會員資料');
  };

  return (
    <main className="max-w-6xl w-full mx-auto px-4 md:px-6 py-4 md:py-6 flex flex-col gap-6">
      {/* Top Grid on Desktop: Identity + Profile */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        {/* Member Identity & Tier Card */}
        <section
          aria-label="會員基本資料與等級"
          className="lg:col-span-5 bg-light-primary text-light-on-primary rounded-md p-4 md:p-5 border border-light-primary-container flex flex-col gap-4"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-light-surface-container-lowest text-light-primary flex items-center justify-center border-2 border-accent shrink-0">
              <span className="font-headline text-[24px] font-semibold">{member.initial}</span>
            </div>
            <div className="flex-1 flex flex-col gap-1 min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h1 className="font-headline text-[18px] font-semibold text-light-on-primary">
                  {member.name}
                </h1>
                <span className="inline-flex items-center px-1.5 py-0.5 rounded-sm bg-accent text-on-accent font-label text-[11px] font-semibold uppercase">
                  {member.tier}
                </span>
              </div>
              <span className="font-mono text-[11px] font-semibold text-light-inverse-primary tabular-nums">
                MEMBER ID: {member.memberId}
              </span>
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3 pt-3 border-t border-light-primary-container">
            <div className="flex flex-col">
              <span className="font-label text-[11px] font-semibold text-light-on-primary-container">
                可用禮遇點數
              </span>
              <span className="font-mono text-[18px] font-semibold text-light-on-primary tabular-nums">
                {member.points.toLocaleString()} PTS
              </span>
            </div>
            <div className="flex flex-col">
              <span className="font-label text-[11px] font-semibold text-light-on-primary-container">
                專屬優惠券
              </span>
              <span className="font-mono text-[18px] font-semibold text-light-on-primary tabular-nums">
                {member.couponsCount} 張可使用
              </span>
            </div>
          </div>
        </section>

        {/* Personal Profile Information */}
        <section
          aria-label="個人會員資料"
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 md:p-5 flex flex-col gap-4"
        >
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
              會員資料
            </h2>
            <button
              type="button"
              onClick={handleToggleEdit}
              className="inline-flex items-center gap-1 min-h-9 px-2 font-label text-[12px] font-semibold text-light-primary hover:underline cursor-pointer"
            >
              <Edit2 className="w-3.5 h-3.5" aria-hidden="true" />
              <span>{editing ? '取消編輯' : '編輯資料'}</span>
            </button>
          </div>

          {!editing ? (
            <div className="flex flex-col gap-2 font-body text-[13px]">
              <div className="flex flex-col gap-0.5 py-1.5 border-b border-light-surface-container">
                <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                  電子郵件
                </span>
                <span className="text-light-on-surface">{member.email}</span>
              </div>
              <div className="flex flex-col gap-0.5 py-1.5 border-b border-light-surface-container">
                <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                  聯絡手機
                </span>
                <span className="font-mono text-light-on-surface tabular-nums">
                  {member.phone}
                </span>
              </div>
              <div className="flex flex-col gap-0.5 py-1.5 border-b border-light-surface-container">
                <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                  預設國際配送地址
                </span>
                <span className="text-light-on-surface">{member.address}</span>
              </div>
              <div className="flex flex-col gap-1 py-1.5">
                <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
                  香調偏好檔案
                </span>
                <div className="flex flex-wrap gap-1.5 pt-0.5">
                  {member.preferences.map((pref) => (
                    <span
                      key={pref}
                      className="px-2.5 py-1 rounded bg-light-surface-container-low border border-light-outline-variant font-label text-[11px] font-semibold text-light-primary"
                    >
                      {pref}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="flex flex-col gap-3">
              <div className="flex flex-col gap-1">
                <label
                  htmlFor="input-email"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  電子郵件
                </label>
                <input
                  id="input-email"
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="input-phone"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  聯絡手機
                </label>
                <input
                  id="input-phone"
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-mono text-[13px] text-light-on-surface"
                />
              </div>

              <div className="flex flex-col gap-1">
                <label
                  htmlFor="input-address"
                  className="font-label text-[11px] font-semibold text-light-on-surface-variant"
                >
                  預設配送地址
                </label>
                <input
                  id="input-address"
                  type="text"
                  required
                  value={address}
                  onChange={(e) => setAddress(e.target.value)}
                  className="px-3 py-2 min-h-10 rounded bg-light-surface-container-low border border-light-outline-variant font-body text-[13px] text-light-on-surface"
                />
              </div>

              <button
                type="submit"
                className="mt-1 h-10 rounded bg-light-primary text-light-on-primary font-label text-[13px] font-semibold cursor-pointer"
              >
                儲存會員資料
              </button>
            </form>
          )}
        </section>
      </div>

      {/* Bottom Grid: Recent Orders + Quick Utility Links */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 lg:gap-6 items-start">
        {/* Recent Orders */}
        <section
          aria-label="近期訂單紀錄"
          className="lg:col-span-7 bg-light-surface-container-lowest border border-light-outline-variant rounded p-4 md:p-5 flex flex-col gap-3"
        >
          <div className="flex items-center justify-between border-b border-light-outline-variant pb-2">
            <h2 className="font-headline text-[18px] font-semibold text-light-on-surface">
              近期訂單
            </h2>
            <span className="font-label text-[11px] font-semibold text-light-on-surface-variant">
              {orders.length} 筆進行中
            </span>
          </div>

          <div className="flex flex-col divide-y divide-light-surface-container">
            {orders.map((order) => (
              <button
                key={order.orderNumber}
                type="button"
                onClick={() => onOpenProduct(order.productId)}
                className="flex items-center gap-4 py-2.5 text-left hover:bg-light-surface-container-low/60 rounded px-1 transition-colors cursor-pointer"
              >
                <div className="w-16 h-16 rounded bg-light-surface-container-low border border-light-outline-variant overflow-hidden shrink-0">
                  <FragranceArtwork
                    image={order.image}
                    svgMotif={order.svgMotif}
                    alt={order.title}
                    compact
                    className="w-full h-full object-cover"
                  />
                </div>
                <div className="flex-1 flex flex-col gap-1 min-w-0">
                  <div className="flex items-center justify-between gap-2">
                    <span className="font-mono text-[11px] font-semibold text-light-on-surface-variant tabular-nums">
                      {order.orderNumber}
                    </span>
                    <span className="px-1.5 py-0.5 rounded-sm bg-light-secondary-container text-light-on-secondary-container font-label text-[11px] font-semibold shrink-0">
                      {order.status}
                    </span>
                  </div>
                  <span className="font-title text-[13px] font-semibold text-light-on-surface truncate">
                    {order.title}
                  </span>
                  <span className="font-mono text-[13px] font-semibold text-light-primary tabular-nums">
                    ${order.total.toFixed(2)} USD
                  </span>
                </div>
              </button>
            ))}
          </div>
        </section>

        {/* Quick Utility Links */}
        <section
          aria-label="會員服務選單"
          className="lg:col-span-5 bg-light-surface-container-lowest border border-light-outline-variant rounded divide-y divide-light-surface-container"
        >
          <button
            type="button"
            onClick={() => setActiveModal('wishlist')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Heart className="w-4 h-4 text-light-primary" aria-hidden="true" />
              <span className="font-body text-[14px] text-light-on-surface">我的收藏清單</span>
            </div>
            <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant tabular-nums">
              {wishlistedProducts.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('vouchers')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Ticket className="w-4 h-4 text-accent" aria-hidden="true" />
              <span className="font-body text-[14px] text-light-on-surface">
                專屬禮遇與生日禮券
              </span>
            </div>
            <span className="font-mono text-[12px] font-semibold text-light-on-surface-variant tabular-nums">
              {MEMBER_VOUCHERS.length}
            </span>
          </button>

          <button
            type="button"
            onClick={() => setActiveModal('support')}
            className="w-full px-4 py-3.5 flex items-center justify-between text-left hover:bg-light-surface-container-low transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2.5">
              <Headphones className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
              <span className="font-body text-[14px] text-light-on-surface">客服與配送說明</span>
            </div>
            <ChevronRight className="w-4 h-4 text-light-on-surface-variant" aria-hidden="true" />
          </button>
        </section>
      </div>

      {/* Utility Drawers / Modals */}
      {activeModal && (
        <div
          className="fixed inset-0 z-50 bg-black/50 flex items-end sm:items-center justify-center p-0 sm:p-4"
          role="dialog"
          aria-modal="true"
        >
          <div className="w-full sm:max-w-md bg-light-surface-container-lowest border border-light-outline-variant rounded-t-lg sm:rounded-md p-5 flex flex-col gap-4 max-h-[85vh] overflow-y-auto">
            <div className="flex items-center justify-between border-b border-light-outline-variant pb-2.5">
              <h3 className="font-headline text-[18px] font-semibold text-light-on-surface">
                {activeModal === 'wishlist'
                  ? `我的收藏清單 (${wishlistedProducts.length})`
                  : activeModal === 'vouchers'
                    ? '專屬禮遇與生日禮券'
                    : 'Mayfair 線上禮賓部與配送說明'}
              </h3>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="關閉視窗"
                className="w-9 h-9 rounded inline-flex items-center justify-center text-light-on-surface-variant hover:text-light-on-surface cursor-pointer"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>

            {activeModal === 'wishlist' && (
              <div className="flex flex-col gap-2.5">
                {wishlistedProducts.length === 0 ? (
                  <p className="font-body text-[13px] text-light-on-surface-variant py-4 text-center">
                    尚未收藏任何香氛，點擊商品頁愛心即可加入收藏。
                  </p>
                ) : (
                  wishlistedProducts.map((p) => (
                    <div
                      key={p.id}
                      className="flex items-center gap-3 p-2.5 rounded border border-light-outline-variant bg-light-surface-container-low"
                    >
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal(null);
                          onOpenProduct(p.id);
                        }}
                        className="w-14 h-14 rounded overflow-hidden border border-light-outline-variant shrink-0 cursor-pointer"
                      >
                        <FragranceArtwork
                          image={p.image}
                          svgMotif={p.svgMotif}
                          alt={p.name}
                          compact
                          className="w-full h-full object-cover"
                        />
                      </button>
                      <button
                        type="button"
                        onClick={() => {
                          setActiveModal(null);
                          onOpenProduct(p.id);
                        }}
                        className="flex-1 text-left min-w-0 cursor-pointer"
                      >
                        <p className="font-title text-[13px] font-semibold text-light-on-surface truncate">
                          {p.name}
                        </p>
                        <p className="font-body text-[11px] text-light-on-surface-variant">
                          {p.chineseName} · ${p.price} USD
                        </p>
                      </button>
                      <button
                        type="button"
                        onClick={() => onToggleWishlist(p.id)}
                        aria-label={`移除收藏 ${p.name}`}
                        className="w-8 h-8 rounded inline-flex items-center justify-center text-accent hover:bg-light-surface-container cursor-pointer"
                      >
                        <Heart className="w-4 h-4" fill="currentColor" aria-hidden="true" />
                      </button>
                    </div>
                  ))
                )}
              </div>
            )}

            {activeModal === 'vouchers' && (
              <div className="flex flex-col gap-3">
                {MEMBER_VOUCHERS.map((voucher) => (
                  <div
                    key={voucher.code}
                    className="p-3.5 rounded border border-light-outline-variant bg-light-surface-container-low flex flex-col gap-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="font-mono text-[12px] font-semibold text-accent">
                        {voucher.code}
                      </span>
                      <button
                        type="button"
                        onClick={() => {
                          navigator.clipboard?.writeText(voucher.code).catch(() => {});
                          onShowToast(`已複製禮遇代碼 ${voucher.code}`);
                        }}
                        className="inline-flex items-center gap-1 px-2 py-1 rounded bg-light-surface-container-lowest border border-light-outline-variant font-label text-[11px] font-semibold text-light-primary cursor-pointer"
                      >
                        <Copy className="w-3 h-3" aria-hidden="true" />
                        <span>複製代碼</span>
                      </button>
                    </div>
                    <p className="font-title text-[13px] font-semibold text-light-on-surface">
                      {voucher.title}
                    </p>
                    <p className="font-body text-[12px] text-light-on-surface-variant">
                      {voucher.desc}
                    </p>
                    <span className="font-label text-[11px] text-light-on-surface-variant">
                      {voucher.expiry}
                    </span>
                  </div>
                ))}
              </div>
            )}

            {activeModal === 'support' && (
              <div className="flex flex-col gap-3 font-body text-[13px] text-light-on-surface-variant leading-relaxed">
                <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
                  <p className="font-title font-semibold text-light-on-surface mb-1">
                    全球空運與免運門檻
                  </p>
                  <p>
                    全館單筆消費滿 $250.00 USD 即享倫敦旗艦倉免費國際空運直郵（約 5–7 個工作日送達），隨單均附 Penhaligon&apos;s 經典緞帶禮袋與 Mayfair 2ml 體驗針管。
                  </p>
                </div>
                <div className="p-3 rounded bg-light-surface-container-low border border-light-outline-variant">
                  <p className="font-title font-semibold text-light-on-surface mb-1">
                    Mayfair 線上禮賓專線
                  </p>
                  <p>
                    專屬信箱：concierge@penhaligons-mayfair.example
                    <br />
                    服務時間：週一至週五 10:00–19:00（GMT+8）
                  </p>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
