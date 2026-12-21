import React, { useState, useEffect, useCallback } from 'react';
import { Navbar } from './components/Navbar';
import { Footer } from './components/Footer';
import { SearchModal } from './components/SearchModal';
import { WishlistDrawer } from './components/WishlistDrawer';
import { OrderConfirmationModal } from './components/OrderConfirmationModal';

import { HomeView } from './views/HomeView';
import { CatalogView, CatalogCollection } from './views/CatalogView';
import { ProductDetailView } from './views/ProductDetailView';
import { CartView } from './views/CartView';
import { CheckoutView } from './views/CheckoutView';
import { AboutView } from './views/AboutView';
import { FaqView } from './views/FaqView';
import { ContactsView } from './views/ContactsView';

import { PRODUCTS } from './data/products';
import { Product, Order } from './types';

type AppView = 'home' | 'catalog' | 'product' | 'cart' | 'checkout' | 'about' | 'faq' | 'contacts';

const VALID_VIEWS = new Set<AppView>([
  'home',
  'catalog',
  'product',
  'cart',
  'checkout',
  'about',
  'faq',
  'contacts',
]);

interface RouteState {
  view: AppView;
  filter?: CatalogCollection;
  category?: string;
  product: Product | null;
}

function parseRouteFromLocation(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const rawView = params.get('view') as AppView | null;
  const view: AppView = rawView && VALID_VIEWS.has(rawView) ? rawView : 'home';

  if (view === 'catalog') {
    const rawFilter = params.get('filter');
    const filter: CatalogCollection | undefined =
      rawFilter === 'new' || rawFilter === 'sale' ? rawFilter : undefined;
    const category = params.get('category') || undefined;
    return { view, filter, category, product: null };
  }

  if (view === 'product') {
    const productSlug = params.get('product');
    const found = productSlug
      ? PRODUCTS.find((p) => p.slug === productSlug || p.id === productSlug) || null
      : null;
    if (found) {
      return { view: 'product', product: found };
    }
    return { view: 'catalog', product: null };
  }

  return { view, product: null };
}

function buildUrlFromRoute(route: RouteState): string {
  const params = new URLSearchParams();

  if (route.view !== 'home') {
    params.set('view', route.view);
  }

  if (route.view === 'catalog') {
    if (route.filter === 'new' || route.filter === 'sale') {
      params.set('filter', route.filter);
    }
    if (route.category && route.category !== 'all') {
      params.set('category', route.category);
    }
  }

  if (route.view === 'product' && route.product) {
    params.set('product', route.product.slug);
  }

  const query = params.toString();
  return query ? `${window.location.pathname}?${query}` : window.location.pathname;
}

export function App() {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());
  const [isSearchOpen, setIsSearchOpen] = useState<boolean>(false);
  const [isWishlistOpen, setIsWishlistOpen] = useState<boolean>(false);
  const [confirmedOrder, setConfirmedOrder] = useState<Order | null>(null);

  const commitRoute = useCallback((nextRoute: RouteState, replace = false) => {
    setRoute(nextRoute);
    const nextUrl = buildUrlFromRoute(nextRoute);
    const currentUrl = `${window.location.pathname}${window.location.search}`;
    if (nextUrl !== currentUrl) {
      if (replace) {
        window.history.replaceState(null, '', nextUrl);
      } else {
        window.history.pushState(null, '', nextUrl);
      }
    }
  }, []);

  // Sync with browser back/forward navigation
  useEffect(() => {
    const handlePopState = () => {
      setRoute(parseRouteFromLocation());
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  // Scroll to top on view / collection / product change
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [route.view, route.filter, route.category, route.product]);

  const handleNavigate = (view: string, params?: Record<string, any>) => {
    const nextView: AppView = VALID_VIEWS.has(view as AppView) ? (view as AppView) : 'home';
    const nextFilter: CatalogCollection | undefined =
      nextView === 'catalog' && (params?.filter === 'new' || params?.filter === 'sale')
        ? params.filter
        : undefined;
    const nextCategory =
      nextView === 'catalog' && typeof params?.category === 'string' && params.category !== 'all'
        ? params.category
        : undefined;

    commitRoute({
      view: nextView,
      filter: nextFilter,
      category: nextCategory,
      product: null,
    });
  };

  const handleSelectProduct = (product: Product) => {
    commitRoute({
      view: 'product',
      product,
    });
  };

  const handleSearchAll = (_query: string) => {
    commitRoute({
      view: 'catalog',
      product: null,
    });
  };

  const handleOrderCompleted = (order: Order) => {
    setConfirmedOrder(order);
  };

  const catalogCollection: CatalogCollection =
    route.filter === 'new' || route.filter === 'sale' ? route.filter : 'all';

  return (
    <div className="min-h-screen bg-[#0F0F10] text-white font-['Manrope',sans-serif] flex flex-col justify-between selection:bg-[#2A2A2D]">
      {/* Sticky Top Navigation */}
      <Navbar
        currentView={route.view}
        currentFilter={route.view === 'catalog' ? route.filter : undefined}
        onNavigate={handleNavigate}
        onOpenSearch={() => setIsSearchOpen(true)}
        onOpenWishlist={() => setIsWishlistOpen(true)}
      />

      {/* Main View Router Container */}
      <main className="flex-1">
        {route.view === 'home' && (
          <HomeView onNavigate={handleNavigate} onSelectProduct={handleSelectProduct} />
        )}

        {route.view === 'catalog' && (
          <CatalogView
            collection={catalogCollection}
            initialCategory={route.category}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route.view === 'product' && route.product && (
          <ProductDetailView
            product={route.product}
            onNavigate={handleNavigate}
            onSelectProduct={handleSelectProduct}
          />
        )}

        {route.view === 'cart' && <CartView onNavigate={handleNavigate} />}

        {route.view === 'checkout' && (
          <CheckoutView
            onNavigate={handleNavigate}
            onOrderCompleted={handleOrderCompleted}
          />
        )}

        {route.view === 'about' && <AboutView onNavigate={handleNavigate} />}

        {route.view === 'faq' && <FaqView onNavigate={handleNavigate} />}

        {route.view === 'contacts' && <ContactsView />}
      </main>

      {/* Search Modal Overlay */}
      <SearchModal
        isOpen={isSearchOpen}
        onClose={() => setIsSearchOpen(false)}
        onSelectProduct={handleSelectProduct}
        onSearchAll={handleSearchAll}
      />

      {/* Wishlist Drawer Overlay */}
      <WishlistDrawer
        isOpen={isWishlistOpen}
        onClose={() => setIsWishlistOpen(false)}
        onSelectProduct={handleSelectProduct}
      />

      {/* Order Confirmation Modal with PDF Export */}
      <OrderConfirmationModal
        order={confirmedOrder}
        onClose={() => setConfirmedOrder(null)}
        onNavigateHome={() => handleNavigate('home')}
      />

      {/* Footer */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}

export default App;
