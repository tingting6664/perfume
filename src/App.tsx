import { useEffect, useRef, useState } from 'react';
import { CheckCircle2 } from 'lucide-react';
import {
  INITIAL_CART,
  INITIAL_MEMBER,
  INITIAL_ORDERS,
  findProductById,
  type CartItem,
  type MemberProfile,
  type OrderRecord,
  type Product,
  type ProductEdition,
} from './data/catalog';
import { BottomNav } from './components/BottomNav';
import { CartView } from './components/CartView';
import { CollectionsView } from './components/CollectionsView';
import { MemberView } from './components/MemberView';
import { ProductDetailView } from './components/ProductDetailView';
import { StorefrontView, type StoreFilter } from './components/StorefrontView';
import { TopBar, type AppScreen } from './components/TopBar';

const STORAGE_KEYS = {
  cart: 'penhaligons_cart_v1',
  wishlist: 'penhaligons_wishlist_v1',
  member: 'penhaligons_member_v1',
  orders: 'penhaligons_orders_v1',
};

function readStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [screen, setScreen] = useState<AppScreen>('home');
  const [previousScreen, setPreviousScreen] = useState<AppScreen>('home');
  const [selectedProductId, setSelectedProductId] = useState<string>('lord-george');

  const [storeFilter, setStoreFilter] = useState<StoreFilter>('all');
  const [searchOpen, setSearchOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const [cart, setCart] = useState<CartItem[]>(() =>
    readStorage<CartItem[]>(STORAGE_KEYS.cart, INITIAL_CART)
  );
  const [wishlistIds, setWishlistIds] = useState<string[]>(() =>
    readStorage<string[]>(STORAGE_KEYS.wishlist, [
      'lord-george',
      'duchess-rose',
      'halfeti',
    ])
  );
  const [member, setMember] = useState<MemberProfile>(() =>
    readStorage<MemberProfile>(STORAGE_KEYS.member, INITIAL_MEMBER)
  );
  const [orders, setOrders] = useState<OrderRecord[]>(() =>
    readStorage<OrderRecord[]>(STORAGE_KEYS.orders, INITIAL_ORDERS)
  );

  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const toastTimerRef = useRef<number | null>(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.cart, JSON.stringify(cart));
    } catch {
      // Ignore storage quota errors
    }
  }, [cart]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.wishlist, JSON.stringify(wishlistIds));
    } catch {
      // Ignore storage quota errors
    }
  }, [wishlistIds]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.member, JSON.stringify(member));
    } catch {
      // Ignore storage quota errors
    }
  }, [member]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.orders, JSON.stringify(orders));
    } catch {
      // Ignore storage quota errors
    }
  }, [orders]);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    if (toastTimerRef.current) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastMessage(null);
    }, 2400);
  };

  const navigateTo = (next: AppScreen) => {
    if (next !== screen) {
      if (screen !== 'product' && screen !== 'cart') {
        setPreviousScreen(screen);
      }
      setScreen(next);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const openProduct = (productId: string) => {
    if (screen !== 'product') {
      setPreviousScreen(screen);
    }
    setSelectedProductId(productId);
    setScreen('product');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const addProductToCart = (product: Product, edition?: ProductEdition) => {
    if (product.soldOut) return;
    const chosen = edition ?? product.editions[0];
    const subtitleSuffix =
      chosen.id === 'classic' ? product.volumeLabel : chosen.label;

    setCart((prev) => {
      const idx = prev.findIndex(
        (item) => item.productId === product.id && item.editionId === chosen.id
      );
      if (idx >= 0) {
        return prev.map((item, i) =>
          i === idx ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [
        ...prev,
        {
          productId: product.id,
          editionId: chosen.id,
          editionLabel: chosen.label,
          name: product.name,
          chineseSubtitle: `${product.chineseName} · ${subtitleSuffix}`,
          collectionTag: product.collectionTag.replace('THE ', ''),
          unitPrice: chosen.price,
          quantity: 1,
          image: product.image,
          svgMotif: product.svgMotif,
        },
      ];
    });

    showToast(`已將「${product.shortName}」加入購物袋`);
  };

  const updateCartQty = (productId: string, editionId: string, delta: number) => {
    setCart((prev) =>
      prev.map((item) =>
        item.productId === productId && item.editionId === editionId
          ? { ...item, quantity: Math.max(1, item.quantity + delta) }
          : item
      )
    );
  };

  const removeCartItem = (productId: string, editionId: string) => {
    setCart((prev) =>
      prev.filter(
        (item) => !(item.productId === productId && item.editionId === editionId)
      )
    );
    showToast('已移除商品');
  };

  const toggleWishlist = (productId: string) => {
    setWishlistIds((prev) => {
      const exists = prev.includes(productId);
      showToast(exists ? '已移除收藏' : '已加入我的收藏');
      return exists ? prev.filter((id) => id !== productId) : [...prev, productId];
    });
  };

  const handleSaveProfile = (
    updated: Pick<MemberProfile, 'email' | 'phone' | 'address'>
  ) => {
    setMember((prev) => ({
      ...prev,
      email: updated.email,
      phone: updated.phone,
      address: updated.address,
    }));
  };

  const handlePlaceOrder = () => {
    const subtotal = cart.reduce((sum, item) => sum + item.unitPrice * item.quantity, 0);
    const shipping = subtotal > 0 && subtotal < 250 ? 25 : 0;
    const total = subtotal + shipping;
    const firstItem = cart[0];
    const randomSuffix = Math.floor(1000 + Math.random() * 9000);
    const orderNumber = `#PH-2026${randomSuffix}`;

    const newOrder: OrderRecord = {
      orderNumber,
      date: new Date().toISOString().slice(0, 10),
      status: '倫敦備貨中',
      productId: firstItem?.productId ?? 'lord-george',
      title:
        cart.length > 1
          ? `${firstItem?.name} 等 ${cart.reduce((s, i) => s + i.quantity, 0)} 件商品`
          : `${firstItem?.name} · ${firstItem?.editionLabel}`,
      total,
      image: firstItem?.image,
      svgMotif: firstItem?.svgMotif,
    };

    setOrders((prev) => [newOrder, ...prev]);
    setMember((prev) => ({
      ...prev,
      points: prev.points + Math.round(total),
    }));
    setCart([]);
    showToast(`訂單 ${orderNumber} 已建立`);
    return orderNumber;
  };

  const bagCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const currentProduct = findProductById(selectedProductId) ?? findProductById('lord-george')!;
  const showBottomTabBar = screen === 'home' || screen === 'collections' || screen === 'member';

  return (
    <div
      className={`min-h-screen flex flex-col bg-light-surface text-light-on-surface ${
        showBottomTabBar ? 'pb-20 md:pb-8' : ''
      }`}
    >
      <TopBar
        screen={screen}
        bagCount={bagCount}
        searchOpen={searchOpen}
        onToggleSearch={() => setSearchOpen((prev) => !prev)}
        onNavigate={navigateTo}
        onBack={() => navigateTo(previousScreen)}
      />

      {screen === 'home' && (
        <StorefrontView
          filter={storeFilter}
          searchOpen={searchOpen}
          searchQuery={searchQuery}
          onSearchQueryChange={setSearchQuery}
          onSelectFilter={setStoreFilter}
          onOpenProduct={openProduct}
          onQuickAdd={(prod) => addProductToCart(prod)}
        />
      )}

      {screen === 'collections' && (
        <CollectionsView
          onOpenProduct={openProduct}
          onExploreStoreCategory={(filter, sectionId) => {
            setStoreFilter(filter);
            setScreen('home');
            setTimeout(() => {
              document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
            }, 80);
          }}
          onAddProduct={(prod) => addProductToCart(prod)}
        />
      )}

      {screen === 'product' && (
        <ProductDetailView
          key={currentProduct.id}
          product={currentProduct}
          isWishlisted={wishlistIds.includes(currentProduct.id)}
          onToggleWishlist={toggleWishlist}
          onAddToBag={addProductToCart}
        />
      )}

      {screen === 'cart' && (
        <CartView
          items={cart}
          member={member}
          onUpdateQty={updateCartQty}
          onRemoveItem={removeCartItem}
          onOpenProduct={openProduct}
          onBrowseStore={() => navigateTo('home')}
          onPlaceOrder={handlePlaceOrder}
          onViewOrders={() => navigateTo('member')}
        />
      )}

      {screen === 'member' && (
        <MemberView
          member={member}
          orders={orders}
          wishlistIds={wishlistIds}
          onSaveProfile={handleSaveProfile}
          onOpenProduct={openProduct}
          onToggleWishlist={toggleWishlist}
          onShowToast={showToast}
        />
      )}

      {showBottomTabBar && (
        <BottomNav screen={screen} bagCount={bagCount} onNavigate={navigateTo} />
      )}

      {/* Global Toast */}
      {toastMessage && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-20 md:bottom-6 left-4 right-4 md:left-auto md:right-6 md:w-96 z-50 px-4 py-2.5 rounded bg-light-inverse-surface text-light-inverse-on-surface border border-light-outline-variant flex items-center gap-2.5 shadow-lg"
        >
          <CheckCircle2
            className="w-4 h-4 text-light-inverse-primary shrink-0"
            aria-hidden="true"
          />
          <span className="font-body text-[13px]">{toastMessage}</span>
        </div>
      )}
    </div>
  );
}
