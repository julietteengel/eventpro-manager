'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Package,
  Calendar,
  Settings,
  Sliders,
  ChevronLeft,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';

interface SidebarProps {
  className?: string;
}

interface MenuItem {
  id: string;
  label: string;
  icon: React.ComponentType<{ className?: string }>;
  href: string;
  badge?: string;
}

const menuItems: MenuItem[] = [
  {
    id: 'home',
    label: 'Início',
    icon: Home,
    href: '/',
  },
  {
    id: 'products',
    label: 'Produtos',
    icon: Package,
    href: '/products',
    badge: 'Novo'
  },
  {
    id: 'pricing',
    label: 'Agendar Precificação',
    icon: Calendar,
    href: '/pricing',
  },
  {
    id: 'settiping',
    label: 'Configurar Preços',
    icon: Sliders,
    href: '/settiping',
    badge: 'Config'
  },
  {
    id: 'settings',
    label: 'Configurações',
    icon: Settings,
    href: '/settings',
  },
];

export default function Sidebar({ className = '' }: SidebarProps) {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileOpen, setIsMobileOpen] = useState(false);
  const pathname = usePathname();

  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };

  const toggleMobile = () => {
    setIsMobileOpen(!isMobileOpen);
  };

  const closeMobile = () => {
    setIsMobileOpen(false);
  };

  const isActiveRoute = (href: string) => {
    if (href === '/') {
      return pathname === '/';
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={toggleMobile}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 bg-white rounded-lg shadow-lg border border-gray-200"
      >
        {isMobileOpen ? (
          <X className="w-6 h-6 text-gray-600" />
        ) : (
          <Menu className="w-6 h-6 text-gray-600" />
        )}
      </button>

      {/* Mobile Overlay */}
      <AnimatePresence>
        {isMobileOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeMobile}
            className="lg:hidden fixed inset-0 bg-black/50 z-40"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{
          width: isCollapsed ? '80px' : '280px',
        }}
        transition={{ duration: 0.3, ease: 'easeInOut' }}
        className={`
          bg-white border-r border-gray-200 shadow-lg
          ${isMobileOpen ? 'fixed left-0 top-0 h-full z-40 translate-x-0' : 'fixed left-0 top-0 h-full z-40 -translate-x-full lg:translate-x-0 lg:relative lg:h-screen'}
          ${className}
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between">
              {!isCollapsed && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  className="flex items-center gap-3"
                >
                  <div className="w-8 h-8 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                    <span className="text-black font-bold text-sm">H</span>
                  </div>
                  <span className="font-bold text-xl text-gray-900">HACKST</span>
                </motion.div>
              )}

              <button
                onClick={toggleCollapse}
                className="hidden lg:flex p-2 rounded-lg hover:bg-gray-100 transition-colors"
              >
                {isCollapsed ? (
                  <ChevronRight className="w-4 h-4 text-gray-600" />
                ) : (
                  <ChevronLeft className="w-4 h-4 text-gray-600" />
                )}
              </button>
            </div>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const isActive = isActiveRoute(item.href);

                return (
                  <li key={item.id}>
                    <Link
                      href={item.href}
                      onClick={closeMobile}
                      className={`
                        flex items-center gap-3 px-3 py-3 rounded-xl transition-all duration-200
                        ${isActive
                          ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white shadow-lg'
                          : 'text-gray-700 hover:bg-gray-100 hover:text-gray-900'
                        }
                      `}
                    >
                      <item.icon className={`w-5 h-5 ${isActive ? 'text-white' : 'text-gray-500'}`} />

                      {!isCollapsed && (
                        <motion.div
                          initial={{ opacity: 0, x: -10 }}
                          animate={{ opacity: 1, x: 0 }}
                          exit={{ opacity: 0, x: -10 }}
                          className="flex items-center justify-between flex-1"
                        >
                          <span className="font-medium">{item.label}</span>
                          {item.badge && (
                            <span className={`
                              px-2 py-1 text-xs font-semibold rounded-full
                              ${isActive
                                ? 'bg-white/20 text-white'
                                : 'bg-blue-100 text-blue-600'
                              }
                            `}>
                              {item.badge}
                            </span>
                          )}
                        </motion.div>
                      )}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Footer */}
          {!isCollapsed && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="p-4 border-t border-gray-200"
            >
              <div className="bg-gradient-to-r from-blue-50 to-purple-50 rounded-xl p-4">
                <h4 className="font-semibold text-gray-900 mb-1">
                  Precificação Dinâmica
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  Otimize seus preços automaticamente com IA
                </p>
                <Link
                  href="/pricing"
                  onClick={closeMobile}
                  className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all"
                >
                  <Calendar className="w-4 h-4" />
                  Começar Agora
                </Link>
              </div>
            </motion.div>
          )}
        </div>
      </motion.aside>
    </>
  );
}
