'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  ShoppingCart, 
  Package, 
  Users, 
  BarChart3, 
  Search, 
  Plus, 
  Minus, 
  Trash2, 
  Bell, 
  Settings, 
  LogOut, 
  CheckCircle2, 
  QrCode, 
  Info, 
  CreditCard, 
  XCircle,
  LayoutDashboard,
  Warehouse,
  Save,
  ChevronDown
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

// --- Types ---
type View = 'pos' | 'products' | 'inventory' | 'customers' | 'reports';
type Language = 'pt' | 'en';

const translations = {
  pt: {
    dashboard: 'Dashboard',
    activeSale: 'Venda Ativa',
    products: 'Produtos',
    inventory: 'Estoque',
    customers: 'Clientes',
    reports: 'Relatórios',
    searchPlaceholder: 'Escanear código ou digitar nome/SKU...',
    newSale: 'Nova Venda',
    currentTransaction: 'Transação Atual',
    productDetails: 'Detalhes do Produto',
    qty: 'Qtd',
    price: 'Preço',
    total: 'Total',
    action: 'Ação',
    orderSummary: 'Resumo do Pedido',
    subtotal: 'Subtotal',
    tax: 'Imposto',
    discount: 'Desconto',
    finishSale: 'FINALIZAR VENDA (F10)',
    notes: 'Notas',
    customer: 'Cliente',
    cancelSale: 'Cancelar Venda',
    productRegistration: 'Cadastro de Produtos',
    productRegDesc: 'Insira as informações abaixo para adicionar um novo item ao seu inventário.',
    basicInfo: 'Informações Básicas',
    productName: 'Nome do Produto',
    sku: 'SKU / Código',
    category: 'Categoria',
    selectCategory: 'Selecione uma categoria',
    pricing: 'Precificação',
    costPrice: 'Preço de Custo',
    salePrice: 'Preço de Venda',
    stock: 'Estoque',
    currentQty: 'Quantidade Atual',
    minStock: 'Estoque Mínimo',
    additionalDetails: 'Detalhes Adicionais',
    fullDescription: 'Descrição Completa',
    descriptionPlaceholder: 'Descreva as especificações técnicas, garantias ou notas especiais...',
    cancel: 'Cancelar',
    saveProduct: 'Salvar Produto',
    online: 'Online',
    lastSync: 'Última Sincronização: 1 minuto atrás',
    server: 'Servidor: Cluster Local A',
    dailyVolume: 'Volume Diário',
    cashier: 'Caixa',
    comingSoon: 'Este módulo estará disponível em breve',
    backToPos: 'Voltar para o PDV',
    dailyGoal: 'Meta Diária',
    applyDiscount: 'Aplicar Desconto',
    discountValue: 'Valor do Desconto',
    saleFinished: 'Venda Finalizada!',
    saleFinishedDesc: 'A transação foi concluída com sucesso.',
    close: 'Fechar',
    confirm: 'Confirmar',
    enterDiscount: 'Digite o valor do desconto'
  },
  en: {
    dashboard: 'Dashboard',
    activeSale: 'Active Sale',
    products: 'Products',
    inventory: 'Inventory',
    customers: 'Customers',
    reports: 'Reports',
    searchPlaceholder: 'Scan barcode or type product name/SKU...',
    newSale: 'New Sale',
    currentTransaction: 'Current Transaction',
    productDetails: 'Product Details',
    qty: 'Qty',
    price: 'Price',
    total: 'Total',
    action: 'Action',
    orderSummary: 'Order Summary',
    subtotal: 'Subtotal',
    tax: 'Tax',
    discount: 'Discount',
    finishSale: 'FINISH SALE (F10)',
    notes: 'Notes',
    customer: 'Customer',
    cancelSale: 'Cancel Sale',
    productRegistration: 'Product Registration',
    productRegDesc: 'Enter the information below to add a new item to your inventory.',
    basicInfo: 'Basic Information',
    productName: 'Product Name',
    sku: 'SKU / Code',
    category: 'Category',
    selectCategory: 'Select a category',
    pricing: 'Pricing',
    costPrice: 'Cost Price',
    salePrice: 'Sale Price',
    stock: 'Stock',
    currentQty: 'Current Quantity',
    minStock: 'Minimum Stock',
    additionalDetails: 'Additional Details',
    fullDescription: 'Full Description',
    descriptionPlaceholder: 'Describe technical specifications, warranties or special notes...',
    cancel: 'Cancel',
    saveProduct: 'Save Product',
    online: 'Online',
    lastSync: 'Last Sync: 1 minute ago',
    server: 'Server: Local Cluster A',
    dailyVolume: 'Daily Volume',
    cashier: 'Cashier',
    comingSoon: 'This module is coming soon',
    backToPos: 'Back to POS',
    dailyGoal: 'Daily Goal',
    applyDiscount: 'Apply Discount',
    discountValue: 'Discount Value',
    saleFinished: 'Sale Finished!',
    saleFinishedDesc: 'The transaction was completed successfully.',
    close: 'Close',
    confirm: 'Confirm',
    enterDiscount: 'Enter discount value'
  }
};

interface Product {
  id: string;
  name: string;
  sku: string;
  price: number;
  category: string;
  stock: number;
  minStock: number;
  description: string;
}

interface CartItem {
  id: string;
  name: string;
  sku: string;
  price: number;
  quantity: number;
}

// --- Components ---

const SidebarItem = ({ 
  icon: Icon, 
  label, 
  active, 
  onClick 
}: { 
  icon: any; 
  label: string; 
  active?: boolean; 
  onClick: () => void;
}) => (
  <button
    onClick={onClick}
    className={cn(
      "flex items-center gap-3 w-full px-4 py-3 rounded-xl transition-all duration-200",
      active 
        ? "bg-blue-600 text-white shadow-lg shadow-blue-600/20" 
        : "text-slate-400 hover:bg-slate-800/50 hover:text-slate-200"
    )}
  >
    <Icon size={20} />
    <span className="font-medium text-sm hidden md:block">{label}</span>
  </button>
);

const POSView = ({ t, products }: { t: any; products: Product[] }) => {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [discount, setDiscount] = useState(0);
  const [isDiscountModalOpen, setIsDiscountModalOpen] = useState(false);
  const [isSuccessModalOpen, setIsSuccessModalOpen] = useState(false);
  const [tempDiscount, setTempDiscount] = useState('');

  const filteredProducts = searchTerm.trim() === '' 
    ? [] 
    : products.filter(p => 
        p.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
        p.sku.toLowerCase().includes(searchTerm.toLowerCase())
      );

  const addToCart = (product: Product) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => 
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
    setSearchTerm('');
  };

  const subtotal = cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  const tax = subtotal * 0.08;
  const total = Math.max(0, subtotal + tax - discount);

  const updateQuantity = (id: string, delta: number) => {
    setCart(prev => prev.map(item => 
      item.id === id ? { ...item, quantity: Math.max(1, item.quantity + delta) } : item
    ));
  };

  const removeItem = (id: string) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const handleApplyDiscount = () => {
    const val = parseFloat(tempDiscount);
    if (!isNaN(val)) {
      setDiscount(val);
    }
    setIsDiscountModalOpen(false);
  };

  const handleFinishSale = () => {
    if (cart.length === 0) return;
    setIsSuccessModalOpen(true);
    setCart([]);
    setDiscount(0);
  };

  return (
    <div className="flex flex-1 gap-4 overflow-hidden p-4 relative">
      {/* Main POS Area */}
      <div className="flex flex-[2] flex-col gap-4 overflow-hidden">
        {/* Search Bar */}
        <div className="flex flex-col gap-2 bg-slate-900/40 backdrop-blur-md border border-slate-800 p-4 rounded-2xl shadow-sm relative z-20">
          <div className="flex items-center gap-4">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500" size={20} />
              <input 
                type="text" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={t.searchPlaceholder} 
                className="w-full bg-slate-800/50 border-none rounded-xl py-3 pl-12 pr-4 text-slate-200 placeholder:text-slate-500 focus:ring-2 focus:ring-blue-600 transition-all"
              />
            </div>
            <button className="p-3 rounded-xl bg-blue-600/10 text-blue-500 hover:bg-blue-600 hover:text-white transition-all">
              <QrCode size={24} />
            </button>
            <button className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-bold transition-all shadow-lg shadow-blue-600/20">
              <Plus size={20} />
              <span>{t.newSale}</span>
            </button>
          </div>

          {/* Search Results Dropdown */}
          <AnimatePresence>
            {filteredProducts.length > 0 && (
              <motion.div 
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="absolute top-full left-0 right-0 mt-2 bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl overflow-hidden max-h-64 overflow-y-auto z-30"
              >
                {filteredProducts.map(product => (
                  <button
                    key={product.id}
                    onClick={() => addToCart(product)}
                    className="w-full flex items-center justify-between px-6 py-4 hover:bg-slate-800 transition-colors text-left border-b border-slate-800 last:border-none"
                  >
                    <div>
                      <div className="font-bold text-slate-200">{product.name}</div>
                      <div className="text-xs text-slate-500">SKU: {product.sku}</div>
                    </div>
                    <div className="text-blue-500 font-black">${product.price.toFixed(2)}</div>
                  </button>
                ))}
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Cart Table */}
        <div className="flex-1 bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden flex flex-col">
          <div className="px-6 py-4 border-b border-slate-800 bg-slate-800/30">
            <h3 className="font-bold text-lg text-slate-200">{t.currentTransaction}</h3>
          </div>
          <div className="flex-1 overflow-y-auto">
            <table className="w-full text-left">
              <thead className="sticky top-0 bg-slate-900/90 backdrop-blur-md text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-800">
                <tr>
                  <th className="px-6 py-4">{t.productDetails}</th>
                  <th className="px-6 py-4 text-center">{t.qty}</th>
                  <th className="px-6 py-4 text-right">{t.price}</th>
                  <th className="px-6 py-4 text-right">{t.total}</th>
                  <th className="px-6 py-4 text-center">{t.action}</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-800">
                {cart.map((item) => (
                  <tr key={item.id} className="hover:bg-slate-800/30 transition-colors group">
                    <td className="px-6 py-4">
                      <div className="font-bold text-slate-200">{item.name}</div>
                      <div className="text-xs text-slate-500">SKU: {item.sku}</div>
                    </td>
                    <td className="px-6 py-4">
                      <div className="flex items-center justify-center gap-3">
                        <button 
                          onClick={() => updateQuantity(item.id, -1)}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:bg-red-500 hover:text-white transition-all"
                        >
                          <Minus size={14} />
                        </button>
                        <span className="text-base font-bold text-slate-200 w-6 text-center">{item.quantity}</span>
                        <button 
                          onClick={() => updateQuantity(item.id, 1)}
                          className="p-1.5 rounded-lg bg-slate-800 text-slate-400 hover:bg-green-500 hover:text-white transition-all"
                        >
                          <Plus size={14} />
                        </button>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right font-medium text-slate-300">${item.price.toFixed(2)}</td>
                    <td className="px-6 py-4 text-right font-bold text-slate-100">${(item.price * item.quantity).toFixed(2)}</td>
                    <td className="px-6 py-4 text-center">
                      <button 
                        onClick={() => removeItem(item.id)}
                        className="text-slate-600 hover:text-red-500 transition-colors"
                      >
                        <Trash2 size={18} />
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Summary & Actions Area */}
      <div className="flex flex-1 flex-col gap-4">
        {/* Order Summary */}
        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-sm">
          <h3 className="text-xs font-bold uppercase tracking-widest text-slate-500 mb-6">{t.orderSummary}</h3>
          <div className="space-y-4">
            <div className="flex justify-between text-slate-300">
              <span>{t.subtotal}</span>
              <span className="font-medium">${subtotal.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-slate-300">
              <span>{t.tax} (8%)</span>
              <span className="font-medium">${tax.toFixed(2)}</span>
            </div>
            <div className="flex justify-between text-red-400">
              <span>{t.discount}</span>
              <span className="font-medium">-${discount.toFixed(2)}</span>
            </div>
            <div className="my-4 border-t border-dashed border-slate-800"></div>
            <div className="flex items-end justify-between">
              <span className="text-sm font-bold text-slate-400 uppercase">{t.total}</span>
              <span className="text-4xl font-black text-blue-500">${total.toFixed(2)}</span>
            </div>
          </div>
        </div>

        {/* Quick Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button 
            onClick={() => {
              setTempDiscount(discount.toString());
              setIsDiscountModalOpen(true);
            }}
            className="flex flex-col items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-2xl py-5 text-slate-300 font-bold transition-all active:scale-95"
          >
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <Minus size={20} className="rotate-45" />
            </div>
            <span className="text-xs">{t.discount}</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-2xl py-5 text-slate-300 font-bold transition-all active:scale-95">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <Info size={20} />
            </div>
            <span className="text-xs">{t.notes}</span>
          </button>
          <button className="flex flex-col items-center justify-center gap-2 bg-slate-800/50 hover:bg-slate-800 border border-slate-700/50 rounded-2xl py-5 text-slate-300 font-bold transition-all active:scale-95">
            <div className="p-2 rounded-lg bg-blue-500/10 text-blue-500">
              <Users size={20} />
            </div>
            <span className="text-xs">{t.customer}</span>
          </button>
          <button 
            onClick={() => {
              setCart([]);
              setDiscount(0);
            }}
            className="flex flex-col items-center justify-center gap-2 bg-red-500/10 hover:bg-red-500 border border-red-500/20 rounded-2xl py-5 text-red-500 hover:text-white font-bold transition-all active:scale-95"
          >
            <div className="p-2 rounded-lg bg-red-500/10 group-hover:bg-white/20">
              <XCircle size={20} />
            </div>
            <span className="text-xs">{t.cancelSale}</span>
          </button>
        </div>

        {/* Checkout Button */}
        <button 
          onClick={handleFinishSale}
          disabled={cart.length === 0}
          className="flex-1 flex flex-col items-center justify-center gap-3 bg-blue-600 hover:bg-blue-700 text-white rounded-2xl shadow-xl shadow-blue-600/20 transition-all active:scale-[0.98] group disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <CheckCircle2 size={48} className="group-hover:scale-110 transition-transform" />
          <span className="text-2xl font-black tracking-tight">{t.finishSale}</span>
        </button>
      </div>

      {/* Modals */}
      <AnimatePresence>
        {isDiscountModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsDiscountModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative bg-slate-900 border border-slate-800 p-8 rounded-3xl shadow-2xl w-full max-w-md"
            >
              <h3 className="text-2xl font-black text-white mb-2">{t.applyDiscount}</h3>
              <p className="text-slate-400 mb-6">{t.enterDiscount}</p>
              
              <div className="relative mb-8">
                <div className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</div>
                <input 
                  autoFocus
                  type="number" 
                  value={tempDiscount}
                  onChange={(e) => setTempDiscount(e.target.value)}
                  onKeyDown={(e) => e.key === 'Enter' && handleApplyDiscount()}
                  className="w-full bg-slate-800 border-none rounded-2xl py-4 pl-10 pr-4 text-2xl font-black text-white focus:ring-2 focus:ring-blue-600 transition-all"
                  placeholder="0.00"
                />
              </div>

              <div className="flex gap-3">
                <button 
                  onClick={() => setIsDiscountModalOpen(false)}
                  className="flex-1 py-4 rounded-2xl bg-slate-800 text-slate-300 font-bold hover:bg-slate-700 transition-all"
                >
                  {t.cancel}
                </button>
                <button 
                  onClick={handleApplyDiscount}
                  className="flex-1 py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
                >
                  {t.confirm}
                </button>
              </div>
            </motion.div>
          </div>
        )}

        {isSuccessModalOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsSuccessModalOpen(false)}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm"
            />
            <motion.div 
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              className="relative bg-slate-900 border border-slate-800 p-10 rounded-3xl shadow-2xl w-full max-w-sm text-center"
            >
              <div className="size-20 bg-green-500/20 text-green-500 rounded-full flex items-center justify-center mx-auto mb-6">
                <CheckCircle2 size={48} />
              </div>
              <h3 className="text-3xl font-black text-white mb-2">{t.saleFinished}</h3>
              <p className="text-slate-400 mb-8">{t.saleFinishedDesc}</p>
              
              <button 
                onClick={() => setIsSuccessModalOpen(false)}
                className="w-full py-4 rounded-2xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-600/20"
              >
                {t.close}
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </div>
  );
};

const ProductListView = ({ 
  t, 
  products, 
  onDelete, 
  onEdit 
}: { 
  t: any; 
  products: Product[]; 
  onDelete: (id: string) => void;
  onEdit: (product: Product) => void;
}) => {
  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-3xl font-black tracking-tight text-white">{t.products}</h1>
            <p className="text-slate-400 mt-1">Gerencie seu catálogo de produtos.</p>
          </div>
        </div>

        <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 rounded-2xl overflow-hidden">
          <table className="w-full text-left">
            <thead className="bg-slate-800/50 text-xs font-bold uppercase tracking-wider text-slate-500 border-b border-slate-800">
              <tr>
                <th className="px-6 py-4">Produto</th>
                <th className="px-6 py-4">SKU</th>
                <th className="px-6 py-4">Categoria</th>
                <th className="px-6 py-4 text-right">Preço</th>
                <th className="px-6 py-4 text-center">Estoque</th>
                <th className="px-6 py-4 text-center">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-800">
              {products.map((product) => (
                <tr key={product.id} className="hover:bg-slate-800/30 transition-colors">
                  <td className="px-6 py-4 font-bold text-slate-200">{product.name}</td>
                  <td className="px-6 py-4 text-slate-400">{product.sku}</td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 rounded-md bg-blue-500/10 text-blue-500 text-[10px] font-bold uppercase">
                      {product.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right font-bold text-slate-200">${product.price.toFixed(2)}</td>
                  <td className="px-6 py-4 text-center">
                    <span className={cn(
                      "font-bold",
                      product.stock <= product.minStock ? "text-red-500" : "text-green-500"
                    )}>
                      {product.stock}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-2">
                      <button 
                        onClick={() => onEdit(product)}
                        className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-blue-600 hover:text-white transition-all"
                      >
                        <Settings size={16} />
                      </button>
                      <button 
                        onClick={() => onDelete(product.id)}
                        className="p-2 rounded-lg bg-slate-800 text-slate-400 hover:bg-red-600 hover:text-white transition-all"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

const ProductFormView = ({ 
  t, 
  onSave, 
  initialData 
}: { 
  t: any; 
  onSave: (product: Omit<Product, 'id'>) => void;
  initialData?: Product | null;
}) => {
  const [formData, setFormData] = useState({
    name: initialData?.name || '',
    sku: initialData?.sku || '',
    category: initialData?.category || '',
    costPrice: '',
    salePrice: initialData?.price.toString() || '',
    currentQty: initialData?.stock.toString() || '',
    minStock: initialData?.minStock.toString() || '',
    description: initialData?.description || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSave({
      name: formData.name,
      sku: formData.sku,
      category: formData.category,
      price: parseFloat(formData.salePrice) || 0,
      stock: parseInt(formData.currentQty) || 0,
      minStock: parseInt(formData.minStock) || 0,
      description: formData.description
    });
  };

  return (
    <div className="flex-1 overflow-y-auto p-8">
      <div className="max-w-4xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-black tracking-tight text-white">{t.productRegistration}</h1>
          <p className="text-slate-400 mt-1">{t.productRegDesc}</p>
        </div>

        <form className="space-y-6" onSubmit={handleSubmit}>
          {/* Basic Info Section */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-500">
                <Info size={18} />
              </div>
              {t.basicInfo}
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400">{t.productName}</label>
                <input 
                  type="text" 
                  required
                  value={formData.name}
                  onChange={(e) => setFormData({...formData, name: e.target.value})}
                  placeholder="Ex: Teclado Mecânico RGB"
                  className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2">
                <label className="text-sm font-semibold text-slate-400">{t.sku}</label>
                <input 
                  type="text" 
                  required
                  value={formData.sku}
                  onChange={(e) => setFormData({...formData, sku: e.target.value})}
                  placeholder="TEC-001-BL"
                  className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                />
              </div>
              <div className="space-y-2 md:col-span-2">
                <label className="text-sm font-semibold text-slate-400">{t.category}</label>
                <div className="relative">
                  <select 
                    required
                    value={formData.category}
                    onChange={(e) => setFormData({...formData, category: e.target.value})}
                    className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white appearance-none focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  >
                    <option value="">{t.selectCategory}</option>
                    <option value="perifericos">Periféricos</option>
                    <option value="hardware">Hardware</option>
                    <option value="escritorio">Escritório</option>
                    <option value="outros">Outros</option>
                  </select>
                  <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-500 pointer-events-none" size={18} />
                </div>
              </div>
            </div>
          </div>

          {/* Pricing & Inventory */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-slate-200 flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-500">
                  <CreditCard size={18} />
                </div>
                {t.pricing}
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400">{t.costPrice} (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    value={formData.costPrice}
                    onChange={(e) => setFormData({...formData, costPrice: e.target.value})}
                    placeholder="0,00"
                    className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400">{t.salePrice} (R$)</label>
                  <input 
                    type="number" 
                    step="0.01"
                    required
                    value={formData.salePrice}
                    onChange={(e) => setFormData({...formData, salePrice: e.target.value})}
                    placeholder="0,00"
                    className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>

            <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-sm">
              <h3 className="text-lg font-bold mb-6 text-slate-200 flex items-center gap-2">
                <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-500">
                  <Warehouse size={18} />
                </div>
                {t.stock}
              </h3>
              <div className="space-y-4">
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400">{t.currentQty}</label>
                  <input 
                    type="number" 
                    required
                    value={formData.currentQty}
                    onChange={(e) => setFormData({...formData, currentQty: e.target.value})}
                    placeholder="0"
                    className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-slate-400">{t.minStock}</label>
                  <input 
                    type="number" 
                    value={formData.minStock}
                    onChange={(e) => setFormData({...formData, minStock: e.target.value})}
                    placeholder="5"
                    className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all"
                  />
                </div>
              </div>
            </div>
          </div>

          {/* Description */}
          <div className="bg-slate-900/40 backdrop-blur-md border border-slate-800 p-6 rounded-2xl shadow-sm">
            <h3 className="text-lg font-bold mb-6 text-slate-200 flex items-center gap-2">
              <div className="p-1.5 rounded-lg bg-blue-600/20 text-blue-500">
                <Plus size={18} />
              </div>
              {t.additionalDetails}
            </h3>
            <div className="space-y-2">
              <label className="text-sm font-semibold text-slate-400">{t.fullDescription}</label>
              <textarea 
                rows={4}
                value={formData.description}
                onChange={(e) => setFormData({...formData, description: e.target.value})}
                placeholder={t.descriptionPlaceholder}
                className="w-full bg-slate-800/50 border-slate-700 rounded-xl px-4 py-3 text-white placeholder:text-slate-600 focus:ring-2 focus:ring-blue-600 focus:border-transparent transition-all resize-none"
              />
            </div>
          </div>

          {/* Actions */}
          <div className="flex items-center justify-end gap-4 pt-4">
            <button 
              type="button" 
              onClick={() => setFormData({
                name: '', sku: '', category: '', costPrice: '', salePrice: '', currentQty: '', minStock: '', description: ''
              })}
              className="px-8 py-3 rounded-full border border-slate-700 text-slate-400 font-bold hover:bg-slate-800 transition-all"
            >
              {t.cancel}
            </button>
            <button type="submit" className="px-10 py-3 rounded-full bg-blue-600 text-white font-bold shadow-xl shadow-blue-600/20 hover:scale-[1.02] active:scale-95 transition-all flex items-center gap-2">
              <Save size={18} />
              {t.saveProduct}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default function ERPApp() {
  const [currentView, setCurrentView] = useState<View>('pos');
  const [language, setLanguage] = useState<Language>('pt');
  const [editingProduct, setEditingProduct] = useState<Product | null>(null);
  const [products, setProducts] = useState<Product[]>([
    { id: '1', name: 'Premium Blend Coffee Beans', sku: '88201-B', price: 18.50, category: 'perifericos', stock: 50, minStock: 10, description: 'High quality beans' },
    { id: '2', name: 'Organic Almond Milk 1L', sku: '33490-M', price: 5.25, category: 'hardware', stock: 30, minStock: 5, description: 'Fresh almond milk' },
    { id: '3', name: 'Eco-friendly Paper Filters', sku: '12098-F', price: 4.00, category: 'escritorio', stock: 100, minStock: 20, description: 'Biodegradable filters' },
  ]);

  const handleSaveProduct = (newProduct: Omit<Product, 'id'>) => {
    if (editingProduct) {
      setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...newProduct, id: p.id } : p));
      setEditingProduct(null);
    } else {
      const productWithId = {
        ...newProduct,
        id: Math.random().toString(36).substr(2, 9)
      };
      setProducts(prev => [...prev, productWithId]);
    }
    setCurrentView('products'); // Go back to product list
  };

  const handleDeleteProduct = (id: string) => {
    setProducts(prev => prev.filter(p => p.id !== id));
  };

  const handleEditProduct = (product: Product) => {
    setEditingProduct(product);
    setCurrentView('inventory'); // Use inventory view as the "Edit/Add" form view for now
  };

  const t = translations[language];

  return (
    <div className="flex h-screen w-full bg-[#0a0a1a] text-slate-200 overflow-hidden font-sans">
      {/* Sidebar */}
      <aside className="w-20 md:w-64 border-r border-slate-800 flex flex-col bg-slate-900/50 backdrop-blur-xl">
        <div className="p-6 flex items-center gap-3">
          <div className="size-10 bg-blue-600 rounded-xl flex items-center justify-center text-white shadow-lg shadow-blue-600/20">
            <Warehouse size={24} />
          </div>
          <h2 className="text-xl font-black tracking-tighter text-white uppercase hidden md:block">ERP POS PRO</h2>
        </div>

        <nav className="flex-1 px-4 space-y-2 mt-4">
          <SidebarItem 
            icon={LayoutDashboard} 
            label={t.dashboard} 
            active={currentView === 'reports'} 
            onClick={() => setCurrentView('reports')} 
          />
          <SidebarItem 
            icon={ShoppingCart} 
            label={t.activeSale} 
            active={currentView === 'pos'} 
            onClick={() => setCurrentView('pos')} 
          />
          <SidebarItem 
            icon={Package} 
            label={t.products} 
            active={currentView === 'products'} 
            onClick={() => setCurrentView('products')} 
          />
          <SidebarItem 
            icon={Plus} 
            label={t.newSale} 
            active={currentView === 'inventory'} 
            onClick={() => {
              setEditingProduct(null);
              setCurrentView('inventory');
            }} 
          />
          <SidebarItem 
            icon={Users} 
            label={t.customers} 
            active={currentView === 'customers'} 
            onClick={() => setCurrentView('customers')} 
          />
          <SidebarItem 
            icon={BarChart3} 
            label={t.reports} 
            active={currentView === 'reports'} 
            onClick={() => setCurrentView('reports')} 
          />
        </nav>

        <div className="p-4 mt-auto">
          <div className="bg-slate-800/30 rounded-2xl p-4 hidden md:block">
            <div className="flex justify-between text-[10px] font-bold text-slate-500 uppercase mb-2">
              <span>{t.dailyGoal}</span>
              <span>75%</span>
            </div>
            <div className="h-1.5 w-full bg-slate-800 rounded-full overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: '75%' }}
                className="h-full bg-blue-600"
              />
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t border-slate-800 flex items-center gap-3 px-2">
            <div className="size-10 rounded-full border-2 border-blue-600/30 overflow-hidden relative">
              <Image 
                src="https://picsum.photos/seed/cashier/100/100" 
                alt="User" 
                fill
                className="object-cover"
                referrerPolicy="no-referrer"
              />
            </div>
            <div className="flex flex-col hidden md:block">
              <span className="text-xs font-bold text-white">Alex Johnson</span>
              <span className="text-[10px] text-slate-500">{t.cashier} #04</span>
            </div>
          </div>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col overflow-hidden relative">
        {/* Header */}
        <header className="h-16 border-b border-slate-800 flex items-center justify-between px-8 bg-slate-900/30 backdrop-blur-md">
          <div className="flex items-center gap-4">
            <div className="flex items-center gap-2 bg-green-500/10 px-3 py-1 rounded-full border border-green-500/20">
              <div className="size-2 bg-green-500 rounded-full animate-pulse" />
              <span className="text-[10px] font-bold text-green-500 uppercase tracking-widest">{t.online}</span>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Language Selector */}
            <div className="flex items-center bg-slate-800/50 rounded-xl p-1 border border-slate-700/50 mr-2">
              <button 
                onClick={() => setLanguage('pt')}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                  language === 'pt' ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                PT-BR
              </button>
              <button 
                onClick={() => setLanguage('en')}
                className={cn(
                  "px-3 py-1.5 rounded-lg text-[10px] font-bold transition-all",
                  language === 'en' ? "bg-blue-600 text-white" : "text-slate-500 hover:text-slate-300"
                )}
              >
                EN
              </button>
            </div>

            <button className="size-10 flex items-center justify-center rounded-xl bg-slate-800/50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
              <Bell size={20} />
            </button>
            <button className="size-10 flex items-center justify-center rounded-xl bg-slate-800/50 text-slate-400 hover:bg-blue-600 hover:text-white transition-all">
              <Settings size={20} />
            </button>
            <button className="size-10 flex items-center justify-center rounded-xl bg-slate-800/50 text-slate-400 hover:bg-red-600 hover:text-white transition-all">
              <LogOut size={20} />
            </button>
          </div>
        </header>

        {/* View Content */}
        <AnimatePresence mode="wait">
          <motion.div
            key={currentView}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.2 }}
            className="flex-1 flex flex-col overflow-hidden"
          >
            {currentView === 'pos' && <POSView t={t} products={products} />}
            {currentView === 'products' && (
              <ProductListView 
                t={t} 
                products={products} 
                onDelete={handleDeleteProduct} 
                onEdit={handleEditProduct} 
              />
            )}
            {currentView === 'inventory' && (
              <ProductFormView 
                key={editingProduct?.id || 'new'}
                t={t} 
                onSave={handleSaveProduct} 
                initialData={editingProduct} 
              />
            )}
            {currentView !== 'pos' && currentView !== 'products' && currentView !== 'inventory' && (
              <div className="flex-1 flex items-center justify-center text-slate-500">
                <div className="text-center">
                  <Warehouse size={64} className="mx-auto mb-4 opacity-20" />
                  <p className="text-lg font-medium">{t.comingSoon}</p>
                  <button 
                    onClick={() => setCurrentView('pos')}
                    className="mt-4 text-blue-500 hover:underline"
                  >
                    {t.backToPos}
                  </button>
                </div>
              </div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Footer */}
        <footer className="h-10 border-t border-slate-800 bg-slate-900/50 backdrop-blur-md px-6 flex items-center justify-between text-[10px] font-medium text-slate-500">
          <div className="flex items-center gap-6">
            <span className="flex items-center gap-1.5">
              <div className="size-1.5 bg-blue-600 rounded-full" />
              {t.lastSync}
            </span>
            <span>{t.server}</span>
            <span>{t.dailyVolume}: $12,482.00</span>
          </div>
          <div className="flex items-center gap-4">
            <span className="bg-slate-800 px-2 py-0.5 rounded text-slate-400">v2.4.0-stable</span>
            <span className="font-mono">192.168.1.104</span>
          </div>
        </footer>
      </main>
    </div>
  );
}
