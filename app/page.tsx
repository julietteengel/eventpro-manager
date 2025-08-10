import AppLayout from '@/components/AppLayout';
import { Package, TrendingUp, Calendar, DollarSign } from 'lucide-react';

export default function HomePage() {
  const stats = [
    {
      title: 'Total de Produtos',
      value: '24',
      change: '+12%',
      icon: Package,
      color: 'from-blue-500 to-blue-600'
    },
    {
      title: 'Receita Total',
      value: 'R$ 45.280',
      change: '+18%',
      icon: DollarSign,
      color: 'from-green-500 to-green-600'
    },
    {
      title: 'Otimizações Ativas',
      value: '8',
      change: '+25%',
      icon: TrendingUp,
      color: 'from-purple-500 to-purple-600'
    },
    {
      title: 'Eventos Agendados',
      value: '15',
      change: '+5%',
      icon: Calendar,
      color: 'from-orange-500 to-orange-600'
    }
  ];

  return (
    <AppLayout>
      <div className="space-y-8">
        {/* Header */}
        <div>
          <h1 className="text-3xl font-bold text-gray-900 mb-2">
            Dashboard
          </h1>
          <p className="text-gray-600">
            Bem-vindo de volta! Aqui está um resumo dos seus produtos e precificação dinâmica.
          </p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {stats.map((stat, index) => (
            <div
              key={index}
              className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow"
            >
              <div className="flex items-center justify-between mb-4">
                <div className={`p-3 rounded-lg bg-gradient-to-r ${stat.color}`}>
                  <stat.icon className="w-6 h-6 text-white" />
                </div>
                <span className="text-sm font-medium text-green-600">
                  {stat.change}
                </span>
              </div>
              <h3 className="text-2xl font-bold text-gray-900 mb-1">
                {stat.value}
              </h3>
              <p className="text-gray-600 text-sm">
                {stat.title}
              </p>
            </div>
          ))}
        </div>

        {/* Quick Actions */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Ações Rápidas
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <button className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-blue-500 hover:bg-blue-50 transition-all">
              <Package className="w-6 h-6 text-gray-600" />
              <span className="font-medium text-gray-900">Adicionar Produto</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-purple-500 hover:bg-purple-50 transition-all">
              <Calendar className="w-6 h-6 text-gray-600" />
              <span className="font-medium text-gray-900">Agendar Precificação</span>
            </button>
            <button className="flex items-center gap-3 p-4 rounded-lg border-2 border-dashed border-gray-300 hover:border-green-500 hover:bg-green-50 transition-all">
              <TrendingUp className="w-6 h-6 text-gray-600" />
              <span className="font-medium text-gray-900">Ver Relatórios</span>
            </button>
          </div>
        </div>

        {/* Recent Activity */}
        <div className="bg-white rounded-xl p-6 shadow-sm border border-gray-200">
          <h2 className="text-xl font-bold text-gray-900 mb-4">
            Atividade Recente
          </h2>
          <div className="space-y-4">
            {[
              { action: 'Produto "Show Rock 2025" teve preço otimizado', time: '2 min atrás', type: 'optimization' },
              { action: 'Nova precificação agendada para "Festival de Jazz"', time: '15 min atrás', type: 'schedule' },
              { action: 'Produto "Teatro Musical" foi criado', time: '1 hora atrás', type: 'product' },
              { action: 'Otimização automática ativada para 3 produtos', time: '2 horas atrás', type: 'automation' }
            ].map((activity, index) => (
              <div key={index} className="flex items-center gap-3 p-3 rounded-lg hover:bg-gray-50 transition-colors">
                <div className={`w-2 h-2 rounded-full ${
                  activity.type === 'optimization' ? 'bg-green-500' :
                  activity.type === 'schedule' ? 'bg-blue-500' :
                  activity.type === 'product' ? 'bg-purple-500' :
                  'bg-orange-500'
                }`} />
                <div className="flex-1">
                  <p className="text-gray-900 text-sm">{activity.action}</p>
                  <p className="text-gray-500 text-xs">{activity.time}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </AppLayout>
  );
}
