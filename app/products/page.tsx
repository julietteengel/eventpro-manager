import AppLayout from '@/components/AppLayout';
import { Package, Plus, Search, Filter, MoreHorizontal } from 'lucide-react';

export default function ProductsPage() {
  const products = [
    {
      id: 1,
      name: 'Show Rock 2025',
      description: 'Grande show de rock com bandas nacionais',
      price: 'R$ 45,00',
      status: 'Ativo',
      sales: 234,
      image: '/api/placeholder/300/200'
    },
    {
      id: 2,
      name: 'Festival de Jazz',
      description: 'Festival de jazz com artistas internacionais',
      price: 'R$ 80,00',
      status: 'Rascunho',
      sales: 0,
      image: '/api/placeholder/300/200'
    },
    {
      id: 3,
      name: 'Teatro Musical',
      description: 'Espetáculo teatral musical familiar',
      price: 'R$ 35,00',
      status: 'Ativo',
      sales: 156,
      image: '/api/placeholder/300/200'
    },
    {
      id: 4,
      name: 'Stand-up Comedy',
      description: 'Noite de comédia com humoristas locais',
      price: 'R$ 25,00',
      status: 'Ativo',
      sales: 89,
      image: '/api/placeholder/300/200'
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-6">
        {/* Header */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 mb-2">
              Produtos
            </h1>
            <p className="text-gray-600">
              Gerencie seus eventos e configure precificação dinâmica.
            </p>
          </div>
          <button className="flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
            <Plus className="w-4 h-4" />
            Novo Produto
          </button>
        </div>

        {/* Filters and Search */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Buscar produtos..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-2 px-4 py-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
              <Filter className="w-4 h-4" />
              Filtros
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {products.map((product) => (
            <div
              key={product.id}
              className="bg-white rounded-xl shadow-sm border border-gray-200 hover:shadow-md transition-shadow overflow-hidden"
            >
              {/* Product Image */}
              <div className="h-48 bg-gradient-to-br from-blue-100 to-purple-100 flex items-center justify-center">
                <Package className="w-12 h-12 text-gray-400" />
              </div>

              {/* Product Info */}
              <div className="p-4">
                <div className="flex items-start justify-between mb-2">
                  <h3 className="font-semibold text-gray-900 text-lg leading-tight">
                    {product.name}
                  </h3>
                  <button className="text-gray-400 hover:text-gray-600 transition-colors">
                    <MoreHorizontal className="w-4 h-4" />
                  </button>
                </div>

                <p className="text-gray-600 text-sm mb-3 line-clamp-2">
                  {product.description}
                </p>

                <div className="flex items-center justify-between mb-3">
                  <span className="text-lg font-bold text-gray-900">
                    {product.price}
                  </span>
                  <span className={`px-2 py-1 text-xs font-medium rounded-full ${
                    product.status === 'Ativo'
                      ? 'bg-green-100 text-green-800'
                      : 'bg-gray-100 text-gray-800'
                  }`}>
                    {product.status}
                  </span>
                </div>

                <div className="flex items-center justify-between text-sm text-gray-600 mb-4">
                  <span>Vendas: {product.sales}</span>
                  <span>ID: #{product.id}</span>
                </div>

                {/* Actions */}
                <div className="flex gap-2">
                  <button className="flex-1 px-3 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white text-sm font-medium rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
                    Configurar Preços
                  </button>
                  <button className="px-3 py-2 border border-gray-300 text-gray-700 text-sm font-medium rounded-lg hover:bg-gray-50 transition-colors">
                    Editar
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State (if no products) */}
        {products.length === 0 && (
          <div className="bg-white rounded-xl p-12 text-center shadow-sm border border-gray-200">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-900 mb-2">
              Nenhum produto encontrado
            </h3>
            <p className="text-gray-600 mb-6">
              Comece criando seu primeiro produto para configurar a precificação dinâmica.
            </p>
            <button className="inline-flex items-center gap-2 px-4 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
              <Plus className="w-4 h-4" />
              Criar Primeiro Produto
            </button>
          </div>
        )}

        {/* Pagination */}
        {products.length > 0 && (
          <div className="flex items-center justify-between bg-white rounded-xl p-4 shadow-sm border border-gray-200">
            <span className="text-sm text-gray-600">
              Mostrando 1-4 de 4 produtos
            </span>
            <div className="flex gap-2">
              <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                Anterior
              </button>
              <button className="px-3 py-1 bg-blue-500 text-white rounded text-sm hover:bg-blue-600 transition-colors">
                1
              </button>
              <button className="px-3 py-1 border border-gray-300 rounded text-sm text-gray-600 hover:bg-gray-50 transition-colors disabled:opacity-50 disabled:cursor-not-allowed" disabled>
                Próximo
              </button>
            </div>
          </div>
        )}
      </div>
    </AppLayout>
  );
}
