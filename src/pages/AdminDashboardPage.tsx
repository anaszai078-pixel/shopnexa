import React, { useMemo, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  ArrowLeft,
  BarChart3,
  Box,
  Check,
  Download,
  Edit3,
  Layers,
  LayoutDashboard,
  Package,
  Plus,
  RotateCcw,
  Search,
  ShoppingCart,
  SlidersHorizontal,
  Trash2,
  Users,
  X,
} from 'lucide-react';
import { useStore } from '../context/StoreContext';
import { FONT_PRESETS, PALETTE_PRESETS } from '../data/templateDefaults';
import type { FontPresetId, OrderStatus, PalettePresetId, Product } from '../types/store';
import { ProductVisual } from '../components/ProductVisual';

type AdminTab = 'overview' | 'products' | 'orders' | 'customers' | 'inventory' | 'customize';

const REVENUE_SERIES_MONTHLY = [
  { label: 'Jul', revenue: 18400, orders: 22 },
  { label: 'Aug', revenue: 21900, orders: 27 },
  { label: 'Sep', revenue: 19600, orders: 24 },
  { label: 'Oct', revenue: 26800, orders: 33 },
  { label: 'Nov', revenue: 34200, orders: 41 },
  { label: 'Dec', revenue: 39450, orders: 48 },
];

const REVENUE_SERIES_WEEKLY = [
  { label: 'Mon', revenue: 4200, orders: 5 },
  { label: 'Tue', revenue: 5100, orders: 6 },
  { label: 'Wed', revenue: 4750, orders: 6 },
  { label: 'Thu', revenue: 6900, orders: 8 },
  { label: 'Fri', revenue: 8400, orders: 10 },
  { label: 'Sat', revenue: 10100, orders: 13 },
];

export const AdminDashboardPage: React.FC = () => {
  const {
    config,
    updateConfig,
    resetConfig,
    products,
    categories,
    addProduct,
    updateProduct,
    deleteProduct,
    adjustStock,
    orders,
    updateOrderStatus,
    customers,
    formatPrice,
  } = useStore();

  const [activeTab, setActiveTab] = useState<AdminTab>('overview');
  const [chartRange, setChartRange] = useState<'monthly' | 'weekly'>('monthly');
  const [productSearch, setProductSearch] = useState('');
  const [orderFilter, setOrderFilter] = useState<string>('All');
  const [customerSearch, setCustomerSearch] = useState('');
  const [copiedConfig, setCopiedConfig] = useState(false);

  // Add / Edit Product Modal State
  const [productModalOpen, setProductModalOpen] = useState(false);
  const [editingProductId, setEditingProductId] = useState<string | null>(null);
  const [formName, setFormName] = useState('');
  const [formBrand, setFormBrand] = useState('ShopNexa Atelier');
  const [formCategory, setFormCategory] = useState(categories[0]?.name ?? 'Timepieces');
  const [formPrice, setFormPrice] = useState('450');
  const [formComparePrice, setFormComparePrice] = useState('');
  const [formStock, setFormStock] = useState('15');
  const [formImageUrl, setFormImageUrl] = useState('');
  const [formDesc, setFormDesc] = useState('');
  const [formBestSeller, setFormBestSeller] = useState(false);
  const [formNewArrival, setFormNewArrival] = useState(true);

  const totalRevenue = useMemo(
    () => orders.reduce((acc, o) => (o.status !== 'Cancelled' ? acc + o.total : acc), 0),
    [orders],
  );
  const avgOrderValue = useMemo(
    () => (orders.length > 0 ? Math.round(totalRevenue / orders.length) : 0),
    [totalRevenue, orders],
  );
  const totalUnitsInStock = useMemo(
    () => products.reduce((acc, p) => acc + p.stock, 0),
    [products],
  );
  const lowStockProducts = useMemo(() => products.filter((p) => p.stock <= 8), [products]);

  const activeSeries = chartRange === 'monthly' ? REVENUE_SERIES_MONTHLY : REVENUE_SERIES_WEEKLY;
  const maxSeriesRevenue = Math.max(...activeSeries.map((d) => d.revenue), 1);

  const openAddProductModal = () => {
    setEditingProductId(null);
    setFormName('');
    setFormBrand(`${config.brandName} Atelier`);
    setFormCategory(categories[0]?.name ?? 'Timepieces');
    setFormPrice('450');
    setFormComparePrice('');
    setFormStock('15');
    setFormImageUrl('/src/assets/images/product_ceramic_vessel_1796751284582.jpg');
    setFormDesc('Crafted in small batches using archival materials and refined hardware.');
    setFormBestSeller(false);
    setFormNewArrival(true);
    setProductModalOpen(true);
  };

  const openEditProductModal = (prod: Product) => {
    setEditingProductId(prod.id);
    setFormName(prod.name);
    setFormBrand(prod.brand);
    setFormCategory(prod.category);
    setFormPrice(String(prod.price));
    setFormComparePrice(prod.compareAtPrice ? String(prod.compareAtPrice) : '');
    setFormStock(String(prod.stock));
    setFormImageUrl(prod.imageUrl ?? '');
    setFormDesc(prod.description);
    setFormBestSeller(prod.isBestSeller);
    setFormNewArrival(prod.isNewArrival);
    setProductModalOpen(true);
  };

  const handleSaveProduct = (e: React.FormEvent) => {
    e.preventDefault();
    const numericPrice = Math.max(1, Number(formPrice) || 100);
    const numericCompare = Number(formComparePrice) > numericPrice ? Number(formComparePrice) : undefined;
    const numericStock = Math.max(0, Number(formStock) || 0);
    const slug = formName
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '');

    if (editingProductId) {
      updateProduct(editingProductId, {
        name: formName,
        brand: formBrand,
        category: formCategory,
        price: numericPrice,
        compareAtPrice: numericCompare,
        stock: numericStock,
        imageUrl: formImageUrl.trim() || undefined,
        description: formDesc,
        isBestSeller: formBestSeller,
        isNewArrival: formNewArrival,
      });
    } else {
      addProduct({
        slug: slug || `piece-${Date.now()}`,
        name: formName,
        brand: formBrand,
        category: formCategory,
        price: numericPrice,
        compareAtPrice: numericCompare,
        description: formDesc,
        craftsmanship: 'Hand-finished in limited atelier runs with numbered certificate.',
        imageUrl: formImageUrl.trim() || undefined,
        svgArtworkId: formImageUrl.trim() ? undefined : 'lamp',
        colors: [
          { name: 'Obsidian / Gold', hex: '#181818' },
          { name: 'Warm Sand', hex: '#D8CFBF' },
        ],
        sizes: ['Standard'],
        stock: numericStock,
        sku: `SN-${Math.floor(1000 + Math.random() * 8999)}`,
        isBestSeller: formBestSeller,
        isNewArrival: formNewArrival,
        rating: 5.0,
        reviewCount: 1,
      });
    }
    setProductModalOpen(false);
  };

  const filteredProducts = products.filter(
    (p) =>
      p.name.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.sku.toLowerCase().includes(productSearch.toLowerCase()) ||
      p.category.toLowerCase().includes(productSearch.toLowerCase()),
  );

  const filteredOrders =
    orderFilter === 'All' ? orders : orders.filter((o) => o.status === orderFilter);

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.email.toLowerCase().includes(customerSearch.toLowerCase()) ||
      c.city.toLowerCase().includes(customerSearch.toLowerCase()),
  );

  const navItems: { id: AdminTab; label: string; icon: React.ReactNode }[] = [
    { id: 'overview', label: 'Sales Overview', icon: <LayoutDashboard className="w-4 h-4" /> },
    { id: 'products', label: 'Products', icon: <Package className="w-4 h-4" /> },
    { id: 'orders', label: 'Orders', icon: <ShoppingCart className="w-4 h-4" /> },
    { id: 'customers', label: 'Customers', icon: <Users className="w-4 h-4" /> },
    { id: 'inventory', label: 'Inventory', icon: <Layers className="w-4 h-4" /> },
    { id: 'customize', label: 'Template Settings', icon: <SlidersHorizontal className="w-4 h-4" /> },
  ];

  const handleCopyJson = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(JSON.stringify(config, null, 2));
      setCopiedConfig(true);
      setTimeout(() => setCopiedConfig(false), 2400);
    }
  };

  return (
    <div className="min-h-screen flex flex-col lg:flex-row bg-[var(--sn-bg)] text-[var(--sn-text)]">
      {/* Sidebar */}
      <aside className="lg:w-64 shrink-0 bg-[var(--sn-surface-ink)] text-white flex flex-col justify-between border-b lg:border-b-0 lg:border-r border-white/10">
        <div>
          <div className="px-6 py-5 border-b border-white/10 flex items-center justify-between">
            <div className="flex items-center gap-2.5">
              <span className="w-7 h-7 flex items-center justify-center border border-white/30 font-display text-sm">
                {config.logoMonogram}
              </span>
              <span className="font-display text-xl font-semibold tracking-tight">
                {config.brandName}
              </span>
            </div>
            <span className="text-[10px] uppercase tracking-widest text-[var(--sn-accent)]">
              Admin
            </span>
          </div>

          <nav className="p-3 flex lg:flex-col gap-1 overflow-x-auto" aria-label="Admin sections">
            {navItems.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setActiveTab(item.id)}
                  className={`flex items-center gap-3 px-3.5 py-2.5 text-xs tracking-wide transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[var(--sn-accent)] text-white font-medium'
                      : 'text-white/75 hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.icon}
                  <span>{item.label}</span>
                </button>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-white/10 hidden lg:block">
          <Link
            to="/"
            className="flex items-center gap-2 px-3 py-2.5 text-xs uppercase tracking-widest text-white/80 hover:text-[var(--sn-accent)] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Return to Storefront</span>
          </Link>
        </div>
      </aside>

      {/* Main Content Workspace */}
      <div className="flex-1 min-w-0 flex flex-col">
        {/* Top Breadcrumb Bar */}
        <header className="h-16 px-6 lg:px-8 bg-[var(--sn-surface)] border-b border-[var(--sn-border)] flex items-center justify-between gap-4">
          <div className="flex items-center gap-2 text-xs text-[var(--sn-text-muted)]">
            <span>Merchant Console</span>
            <span aria-hidden="true">/</span>
            <span className="text-[var(--sn-text)] font-medium">
              {navItems.find((n) => n.id === activeTab)?.label}
            </span>
          </div>

          <div className="flex items-center gap-3">
            <Link
              to="/"
              className="lg:hidden px-3 py-2 border border-[var(--sn-border)] text-xs uppercase tracking-wider"
            >
              Storefront
            </Link>
            <button
              type="button"
              onClick={openAddProductModal}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-wider font-medium hover:bg-[var(--sn-accent)] transition-colors cursor-pointer whitespace-nowrap"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add Product</span>
            </button>
          </div>
        </header>

        <div className="p-6 lg:p-8 space-y-8 max-w-6xl w-full">
          {/* TAB 1: OVERVIEW & REVENUE ANALYTICS */}
          {activeTab === 'overview' && (
            <>
              {/* 4 KPI Strip */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Total Revenue
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {formatPrice(totalRevenue + 148200)}
                  </p>
                  <p className="text-xs text-emerald-700 mt-1 font-tabular">+18.4% vs prior 30d</p>
                </div>

                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Total Orders
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {orders.length + 190}
                  </p>
                  <p className="text-xs text-[var(--sn-text-muted)] mt-1 font-tabular">
                    {orders.filter((o) => o.status === 'Processing').length} awaiting dispatch
                  </p>
                </div>

                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Total Products
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {products.length}
                  </p>
                  <p className="text-xs text-[var(--sn-text-muted)] mt-1 font-tabular">
                    {totalUnitsInStock} units across {categories.length} categories
                  </p>
                </div>

                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Avg. Order Value
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {formatPrice(avgOrderValue)}
                  </p>
                  <p className="text-xs text-[var(--sn-accent)] mt-1">
                    {customers.length} active client profiles
                  </p>
                </div>
              </div>

              {/* Revenue Analytics Chart */}
              <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 space-y-6">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                  <div className="flex items-center gap-2.5">
                    <BarChart3 className="w-5 h-5 text-[var(--sn-accent)]" />
                    <div>
                      <h2 className="font-display text-2xl font-medium">Revenue Analytics</h2>
                      <p className="text-xs text-[var(--sn-text-muted)]">
                        Gross atelier volume and order velocity
                      </p>
                    </div>
                  </div>

                  <div className="inline-flex border border-[var(--sn-border)] bg-[var(--sn-bg)] p-1">
                    <button
                      type="button"
                      onClick={() => setChartRange('monthly')}
                      className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        chartRange === 'monthly'
                          ? 'bg-[var(--sn-surface-ink)] text-white'
                          : 'text-[var(--sn-text-muted)]'
                      }`}
                    >
                      6 Months
                    </button>
                    <button
                      type="button"
                      onClick={() => setChartRange('weekly')}
                      className={`px-3 py-1.5 text-xs font-medium cursor-pointer ${
                        chartRange === 'weekly'
                          ? 'bg-[var(--sn-surface-ink)] text-white'
                          : 'text-[var(--sn-text-muted)]'
                      }`}
                    >
                      This Week
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-6 gap-4 items-end h-56 pt-6 border-t border-[var(--sn-border)]">
                  {activeSeries.map((point) => {
                    const heightPct = Math.max(12, Math.round((point.revenue / maxSeriesRevenue) * 100));
                    return (
                      <div key={point.label} className="flex flex-col items-center h-full justify-end gap-2 group">
                        <span className="text-[11px] font-mono-tabular text-[var(--sn-text-muted)] group-hover:text-[var(--sn-text)]">
                          {formatPrice(point.revenue)}
                        </span>
                        <div className="w-full max-w-[54px] flex-1 flex items-end">
                          <div
                            className="w-full bg-[var(--sn-surface-ink)] group-hover:bg-[var(--sn-accent)] transition-colors"
                            style={{ height: `${heightPct}%` }}
                            title={`${point.label}: ${formatPrice(point.revenue)} (${point.orders} orders)`}
                          />
                        </div>
                        <span className="text-xs font-medium text-[var(--sn-text)]">{point.label}</span>
                      </div>
                    );
                  })}
                </div>
              </section>

              {/* Recent Orders + Low Stock Alerts */}
              <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
                <div className="lg:col-span-7 border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--sn-border)]">
                    <h2 className="font-display text-2xl font-medium">Recent Orders</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('orders')}
                      className="text-xs uppercase tracking-widest text-[var(--sn-accent)] cursor-pointer"
                    >
                      Manage All
                    </button>
                  </div>
                  <div className="divide-y divide-[var(--sn-border)]">
                    {orders.slice(0, 4).map((o) => (
                      <div key={o.id} className="py-3.5 flex items-center justify-between gap-4 text-sm">
                        <div>
                          <p className="font-medium">
                            <span className="font-mono-tabular text-xs mr-2 text-[var(--sn-text-muted)]">
                              #{o.id}
                            </span>
                            {o.customerName}
                          </p>
                          <p className="text-xs text-[var(--sn-text-muted)]">
                            {o.items.length} {o.items.length === 1 ? 'item' : 'items'} · {o.paymentMethod}
                          </p>
                        </div>
                        <div className="text-right">
                          <p className="font-semibold font-tabular">{formatPrice(o.total)}</p>
                          <p className="text-xs text-[var(--sn-accent)]">{o.status}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                <div className="lg:col-span-5 border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6">
                  <div className="flex items-center justify-between pb-4 border-b border-[var(--sn-border)]">
                    <h2 className="font-display text-2xl font-medium">Low Inventory</h2>
                    <button
                      type="button"
                      onClick={() => setActiveTab('inventory')}
                      className="text-xs uppercase tracking-widest text-[var(--sn-accent)] cursor-pointer"
                    >
                      Restock
                    </button>
                  </div>
                  <div className="divide-y divide-[var(--sn-border)]">
                    {lowStockProducts.length === 0 ? (
                      <p className="py-6 text-sm text-[var(--sn-text-muted)]">
                        All catalog pieces have healthy stock levels.
                      </p>
                    ) : (
                      lowStockProducts.map((p) => (
                        <div key={p.id} className="py-3.5 flex items-center justify-between gap-3 text-sm">
                          <div className="min-w-0">
                            <p className="font-medium truncate">{p.name}</p>
                            <p className="text-xs font-mono-tabular text-[var(--sn-text-muted)]">
                              {p.sku}
                            </p>
                          </div>
                          <span className="text-xs font-tabular font-semibold text-amber-700 shrink-0">
                            {p.stock} left
                          </span>
                        </div>
                      ))
                    )}
                  </div>
                </div>
              </div>
            </>
          )}

          {/* TAB 2: PRODUCT MANAGEMENT */}
          {activeTab === 'products' && (
            <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)]">
              <div className="p-5 border-b border-[var(--sn-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-medium">Product Catalog ({products.length})</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)]" />
                  <input
                    type="search"
                    value={productSearch}
                    onChange={(e) => setProductSearch(e.target.value)}
                    placeholder="Search SKU, name, category..."
                    className="w-full pl-9 pr-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-xs"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--sn-border)] bg-[var(--sn-bg)] text-[11px] uppercase tracking-wider text-[var(--sn-text-muted)]">
                      <th className="py-3 px-4 font-medium">Piece</th>
                      <th className="py-3 px-4 font-medium">SKU</th>
                      <th className="py-3 px-4 font-medium">Category</th>
                      <th className="py-3 px-4 font-medium text-right">Price</th>
                      <th className="py-3 px-4 font-medium text-right">Stock</th>
                      <th className="py-3 px-4 font-medium text-right">Actions</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--sn-border)]">
                    {filteredProducts.map((prod) => (
                      <tr key={prod.id} className="hover:bg-[var(--sn-bg)]/60">
                        <td className="py-3 px-4">
                          <div className="flex items-center gap-3">
                            <div className="w-12 h-10 bg-[var(--sn-surface-beige)] border border-[var(--sn-border)] shrink-0 overflow-hidden">
                              <ProductVisual
                                imageUrl={prod.imageUrl}
                                svgArtworkId={prod.svgArtworkId}
                                alt={prod.name}
                              />
                            </div>
                            <div>
                              <p className="font-medium text-[var(--sn-text)]">{prod.name}</p>
                              <p className="text-[11px] text-[var(--sn-text-muted)]">
                                {prod.isBestSeller ? 'Best Seller' : 'Standard'}
                                {prod.isNewArrival ? ' · New Arrival' : ''}
                              </p>
                            </div>
                          </div>
                        </td>
                        <td className="py-3 px-4 font-mono-tabular text-xs text-[var(--sn-text-muted)]">
                          {prod.sku}
                        </td>
                        <td className="py-3 px-4 text-xs">{prod.category}</td>
                        <td className="py-3 px-4 text-right font-tabular font-medium">
                          {formatPrice(prod.price)}
                        </td>
                        <td className="py-3 px-4 text-right font-tabular">
                          <span className={prod.stock <= 8 ? 'text-amber-700 font-semibold' : ''}>
                            {prod.stock}
                          </span>
                        </td>
                        <td className="py-3 px-4 text-right">
                          <div className="inline-flex items-center gap-1">
                            <button
                              type="button"
                              onClick={() => openEditProductModal(prod)}
                              aria-label={`Edit ${prod.name}`}
                              className="p-2 text-[var(--sn-text-muted)] hover:text-[var(--sn-text)] cursor-pointer"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(prod.id)}
                              aria-label={`Delete ${prod.name}`}
                              className="p-2 text-[var(--sn-text-muted)] hover:text-red-700 cursor-pointer"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 3: ORDER MANAGEMENT */}
          {activeTab === 'orders' && (
            <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)]">
              <div className="p-5 border-b border-[var(--sn-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-medium">Order Fulfillment ({orders.length})</h2>
                <div className="flex flex-wrap gap-1.5">
                  {(['All', 'Processing', 'Shipped', 'Delivered', 'Cancelled'] as const).map(
                    (status) => (
                      <button
                        key={status}
                        type="button"
                        onClick={() => setOrderFilter(status)}
                        className={`px-3 py-1.5 text-xs border cursor-pointer ${
                          orderFilter === status
                            ? 'bg-[var(--sn-surface-ink)] text-white border-[var(--sn-surface-ink)]'
                            : 'bg-[var(--sn-bg)] border-[var(--sn-border)]'
                        }`}
                      >
                        {status}
                      </button>
                    ),
                  )}
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--sn-border)] bg-[var(--sn-bg)] text-[11px] uppercase tracking-wider text-[var(--sn-text-muted)]">
                      <th className="py-3 px-4 font-medium">Order ID</th>
                      <th className="py-3 px-4 font-medium">Client</th>
                      <th className="py-3 px-4 font-medium">Destination</th>
                      <th className="py-3 px-4 font-medium">Payment</th>
                      <th className="py-3 px-4 font-medium text-right">Total</th>
                      <th className="py-3 px-4 font-medium text-right">Status</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--sn-border)]">
                    {filteredOrders.map((order) => (
                      <tr key={order.id} className="hover:bg-[var(--sn-bg)]/60">
                        <td className="py-3.5 px-4 font-mono-tabular text-xs font-medium">
                          #{order.id}
                        </td>
                        <td className="py-3.5 px-4">
                          <p className="font-medium">{order.customerName}</p>
                          <p className="text-xs text-[var(--sn-text-muted)]">{order.customerEmail}</p>
                        </td>
                        <td className="py-3.5 px-4 text-xs text-[var(--sn-text-muted)]">
                          {order.city}, {order.postalCode}
                        </td>
                        <td className="py-3.5 px-4 text-xs">{order.paymentMethod}</td>
                        <td className="py-3.5 px-4 text-right font-tabular font-semibold">
                          {formatPrice(order.total)}
                        </td>
                        <td className="py-3.5 px-4 text-right">
                          <select
                            value={order.status}
                            onChange={(e) =>
                              updateOrderStatus(order.id, e.target.value as OrderStatus)
                            }
                            aria-label={`Order ${order.id} status`}
                            className="px-2.5 py-1.5 text-xs border border-[var(--sn-border)] bg-[var(--sn-bg)] cursor-pointer"
                          >
                            <option value="Processing">Processing</option>
                            <option value="Shipped">Shipped</option>
                            <option value="Delivered">Delivered</option>
                            <option value="Cancelled">Cancelled</option>
                          </select>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 4: CUSTOMER MANAGEMENT */}
          {activeTab === 'customers' && (
            <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)]">
              <div className="p-5 border-b border-[var(--sn-border)] flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <h2 className="font-display text-2xl font-medium">Client Directory ({customers.length})</h2>
                <div className="relative w-full sm:w-72">
                  <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-[var(--sn-text-muted)]" />
                  <input
                    type="search"
                    value={customerSearch}
                    onChange={(e) => setCustomerSearch(e.target.value)}
                    placeholder="Search client name, email, city..."
                    className="w-full pl-9 pr-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-xs"
                  />
                </div>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse text-sm">
                  <thead>
                    <tr className="border-b border-[var(--sn-border)] bg-[var(--sn-bg)] text-[11px] uppercase tracking-wider text-[var(--sn-text-muted)]">
                      <th className="py-3 px-4 font-medium">Client</th>
                      <th className="py-3 px-4 font-medium">Location</th>
                      <th className="py-3 px-4 font-medium">Tier</th>
                      <th className="py-3 px-4 font-medium text-right">Orders</th>
                      <th className="py-3 px-4 font-medium text-right">Lifetime Spend</th>
                      <th className="py-3 px-4 font-medium text-right">Last Order</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--sn-border)]">
                    {filteredCustomers.map((c) => (
                      <tr key={c.id} className="hover:bg-[var(--sn-bg)]/60">
                        <td className="py-3.5 px-4">
                          <p className="font-medium">{c.name}</p>
                          <p className="text-xs text-[var(--sn-text-muted)]">{c.email}</p>
                        </td>
                        <td className="py-3.5 px-4 text-xs">{c.city}</td>
                        <td className="py-3.5 px-4 text-xs text-[var(--sn-accent)] font-medium">
                          {c.tier}
                        </td>
                        <td className="py-3.5 px-4 text-right font-tabular">{c.ordersCount}</td>
                        <td className="py-3.5 px-4 text-right font-tabular font-semibold">
                          {formatPrice(c.totalSpent)}
                        </td>
                        <td className="py-3.5 px-4 text-right font-mono-tabular text-xs text-[var(--sn-text-muted)]">
                          {c.lastOrderDate}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* TAB 5: INVENTORY OVERVIEW */}
          {activeTab === 'inventory' && (
            <section className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Total Units On Hand
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {totalUnitsInStock}
                  </p>
                </div>
                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Low Stock Alerts (≤ 8)
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular text-amber-700 mt-2">
                    {lowStockProducts.length}
                  </p>
                </div>
                <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-5">
                  <p className="text-xs uppercase tracking-wider text-[var(--sn-text-muted)]">
                    Estimated Stock Value
                  </p>
                  <p className="font-display text-3xl font-semibold font-tabular mt-2">
                    {formatPrice(products.reduce((s, p) => s + p.price * p.stock, 0))}
                  </p>
                </div>
              </div>

              <div className="border border-[var(--sn-border)] bg-[var(--sn-surface)]">
                <div className="p-5 border-b border-[var(--sn-border)] flex items-center gap-2.5">
                  <Box className="w-4 h-4 text-[var(--sn-accent)]" />
                  <h2 className="font-display text-2xl font-medium">Stock Replenishment Ledger</h2>
                </div>
                <div className="divide-y divide-[var(--sn-border)]">
                  {products.map((prod) => (
                    <div
                      key={prod.id}
                      className="p-4 sm:px-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4"
                    >
                      <div className="min-w-0">
                        <p className="font-medium text-sm">{prod.name}</p>
                        <p className="text-xs text-[var(--sn-text-muted)]">
                          <span className="font-mono-tabular">{prod.sku}</span> · {prod.category}
                        </p>
                      </div>

                      <div className="flex items-center gap-4 shrink-0">
                        <span
                          className={`text-xs font-tabular font-semibold ${
                            prod.stock === 0
                              ? 'text-red-700'
                              : prod.stock <= 8
                              ? 'text-amber-700'
                              : 'text-emerald-700'
                          }`}
                        >
                          {prod.stock} units
                        </span>

                        <div className="inline-flex items-center gap-1.5">
                          <button
                            type="button"
                            onClick={() => adjustStock(prod.id, 5)}
                            className="px-3 py-1.5 border border-[var(--sn-border)] text-xs font-medium hover:border-[var(--sn-text)] cursor-pointer"
                          >
                            +5
                          </button>
                          <button
                            type="button"
                            onClick={() => adjustStock(prod.id, 10)}
                            className="px-3 py-1.5 bg-[var(--sn-surface-ink)] text-white text-xs font-medium hover:bg-[var(--sn-accent)] cursor-pointer"
                          >
                            +10 Restock
                          </button>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </section>
          )}

          {/* TAB 6: COMMERCIAL TEMPLATE CUSTOMIZER */}
          {activeTab === 'customize' && (
            <section className="border border-[var(--sn-border)] bg-[var(--sn-surface)] p-6 sm:p-8 space-y-8">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 pb-5 border-b border-[var(--sn-border)]">
                <div>
                  <h2 className="font-display text-3xl font-medium">Commercial Template Settings</h2>
                  <p className="text-sm text-[var(--sn-text-muted)] mt-1">
                    Rebrand every storefront text, palette, typography pairing, and contact detail for
                    your client deployment.
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={resetConfig}
                    className="inline-flex items-center gap-1.5 px-4 py-2 border border-[var(--sn-border)] text-xs uppercase tracking-wider cursor-pointer"
                  >
                    <RotateCcw className="w-3.5 h-3.5" />
                    <span>Reset</span>
                  </button>
                  <button
                    type="button"
                    onClick={handleCopyJson}
                    className="inline-flex items-center gap-1.5 px-4 py-2 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-wider hover:bg-[var(--sn-accent)] cursor-pointer"
                  >
                    {copiedConfig ? <Check className="w-3.5 h-3.5" /> : <Download className="w-3.5 h-3.5" />}
                    <span>{copiedConfig ? 'JSON Copied' : 'Export Config JSON'}</span>
                  </button>
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 text-sm">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Store Brand Name
                  </label>
                  <input
                    type="text"
                    value={config.brandName}
                    onChange={(e) => updateConfig({ brandName: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Logo Monogram (2–3 Letters)
                  </label>
                  <input
                    type="text"
                    maxLength={3}
                    value={config.logoMonogram}
                    onChange={(e) => updateConfig({ logoMonogram: e.target.value.toUpperCase() })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Color Palette Preset
                  </label>
                  <select
                    value={config.palettePreset}
                    onChange={(e) => {
                      const key = e.target.value as PalettePresetId;
                      updateConfig({
                        palettePreset: key,
                        customAccentHex: PALETTE_PRESETS[key].accent,
                      });
                    }}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  >
                    {(Object.keys(PALETTE_PRESETS) as PalettePresetId[]).map((k) => (
                      <option key={k} value={k}>
                        {PALETTE_PRESETS[k].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Typography Pairing
                  </label>
                  <select
                    value={config.fontPreset}
                    onChange={(e) => updateConfig({ fontPreset: e.target.value as FontPresetId })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  >
                    {(Object.keys(FONT_PRESETS) as FontPresetId[]).map((k) => (
                      <option key={k} value={k}>
                        {FONT_PRESETS[k].label}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Hero Headline
                  </label>
                  <input
                    type="text"
                    value={config.heroHeadline}
                    onChange={(e) => updateConfig({ heroHeadline: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Promo Code
                  </label>
                  <input
                    type="text"
                    value={config.promoCode}
                    onChange={(e) => updateConfig({ promoCode: e.target.value.toUpperCase() })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)] uppercase"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Contact Email
                  </label>
                  <input
                    type="email"
                    value={config.contactEmail}
                    onChange={(e) => updateConfig({ contactEmail: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1.5">
                    Flagship Address
                  </label>
                  <input
                    type="text"
                    value={config.contactAddress}
                    onChange={(e) => updateConfig({ contactAddress: e.target.value })}
                    className="w-full px-3.5 py-2.5 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  />
                </div>
              </div>
            </section>
          )}
        </div>
      </div>

      {/* Add / Edit Product Modal */}
      {productModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-xs"
          role="dialog"
          aria-modal="true"
          aria-label={editingProductId ? 'Edit Product' : 'Add New Product'}
        >
          <div className="w-full max-w-lg bg-[var(--sn-surface)] border border-[var(--sn-border)] p-6 sm:p-7 space-y-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between pb-3 border-b border-[var(--sn-border)]">
              <h3 className="font-display text-2xl font-medium">
                {editingProductId ? 'Edit Catalog Piece' : 'Add New Piece'}
              </h3>
              <button
                type="button"
                onClick={() => setProductModalOpen(false)}
                aria-label="Close modal"
                className="w-9 h-9 flex items-center justify-center border border-[var(--sn-border)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSaveProduct} className="space-y-4 text-sm">
              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                  Product Name
                </label>
                <input
                  type="text"
                  required
                  value={formName}
                  onChange={(e) => setFormName(e.target.value)}
                  className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                />
              </div>

              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                    Category
                  </label>
                  <select
                    value={formCategory}
                    onChange={(e) => setFormCategory(e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  >
                    {categories.map((c) => (
                      <option key={c.id} value={c.name}>
                        {c.name}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                    Brand Line
                  </label>
                  <input
                    type="text"
                    value={formBrand}
                    onChange={(e) => setFormBrand(e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)]"
                  />
                </div>
              </div>

              <div className="grid grid-cols-3 gap-3">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                    Price
                  </label>
                  <input
                    type="number"
                    min={1}
                    required
                    value={formPrice}
                    onChange={(e) => setFormPrice(e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] font-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                    Compare At
                  </label>
                  <input
                    type="number"
                    min={0}
                    value={formComparePrice}
                    onChange={(e) => setFormComparePrice(e.target.value)}
                    placeholder="Optional"
                    className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] font-tabular"
                  />
                </div>
                <div>
                  <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                    Stock
                  </label>
                  <input
                    type="number"
                    min={0}
                    required
                    value={formStock}
                    onChange={(e) => setFormStock(e.target.value)}
                    className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] font-tabular"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                  Image Path or Custom URL
                </label>
                <input
                  type="text"
                  value={formImageUrl}
                  onChange={(e) => setFormImageUrl(e.target.value)}
                  placeholder="/src/assets/images/..."
                  className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] text-xs"
                />
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-[var(--sn-text-muted)] mb-1">
                  Description
                </label>
                <textarea
                  rows={3}
                  required
                  value={formDesc}
                  onChange={(e) => setFormDesc(e.target.value)}
                  className="w-full px-3 py-2 border border-[var(--sn-border)] bg-[var(--sn-bg)] resize-none"
                />
              </div>

              <div className="flex items-center gap-6 text-xs">
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formBestSeller}
                    onChange={(e) => setFormBestSeller(e.target.checked)}
                  />
                  <span>Mark as Best Seller</span>
                </label>
                <label className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={formNewArrival}
                    onChange={(e) => setFormNewArrival(e.target.checked)}
                  />
                  <span>Mark as New Arrival</span>
                </label>
              </div>

              <div className="pt-2 flex justify-end gap-3">
                <button
                  type="button"
                  onClick={() => setProductModalOpen(false)}
                  className="px-5 py-2.5 border border-[var(--sn-border)] text-xs uppercase tracking-wider cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-6 py-2.5 bg-[var(--sn-surface-ink)] text-white text-xs uppercase tracking-wider hover:bg-[var(--sn-accent)] cursor-pointer"
                >
                  {editingProductId ? 'Save Changes' : 'Create Product'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
