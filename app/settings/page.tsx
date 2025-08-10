import { 
  Settings, 
  User, 
  Bell, 
  Shield, 
  Palette, 
  Database,
  Globe,
  Key,
  Mail,
  Save
} from 'lucide-react';

interface SettingItem {
  name: string;
  value: string | boolean;
  type: 'text' | 'email' | 'tel' | 'toggle' | 'select' | 'status';
  options?: string[];
}

interface SettingsCategory {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  color: string;
  settings: SettingItem[];
}

export default function SettingsPage() {
  const settingsCategories: SettingsCategory[] = [
    {
      id: 'profile',
      title: 'Perfil do Usuário',
      description: 'Gerencie suas informações pessoais',
      icon: User,
      color: 'from-blue-500 to-blue-600',
      settings: [
        { name: 'Nome', value: 'João Silva', type: 'text' },
        { name: 'E-mail', value: 'joao@exemplo.com', type: 'email' },
        { name: 'Telefone', value: '+55 11 99999-9999', type: 'tel' },
        { name: 'Cargo', value: 'Gerente de Vendas', type: 'text' }
      ]
    },
    {
      id: 'notifications',
      title: 'Notificações',
      description: 'Configure como e quando receber alertas',
      icon: Bell,
      color: 'from-green-500 to-green-600',
      settings: [
        { name: 'Notificações por E-mail', value: true, type: 'toggle' },
        { name: 'Alertas de Preço', value: true, type: 'toggle' },
        { name: 'Relatórios Semanais', value: false, type: 'toggle' },
        { name: 'Notificações Push', value: true, type: 'toggle' }
      ]
    },
    {
      id: 'security',
      title: 'Segurança',
      description: 'Configurações de segurança e privacidade',
      icon: Shield,
      color: 'from-red-500 to-red-600',
      settings: [
        { name: 'Autenticação de Dois Fatores', value: false, type: 'toggle' },
        { name: 'Sessões Ativas', value: '3 dispositivos', type: 'text' },
        { name: 'Última Alteração de Senha', value: '15 dias atrás', type: 'text' }
      ]
    },
    {
      id: 'appearance',
      title: 'Aparência',
      description: 'Personalize a interface do sistema',
      icon: Palette,
      color: 'from-purple-500 to-purple-600',
      settings: [
        { name: 'Tema', value: 'Claro', type: 'select', options: ['Claro', 'Escuro', 'Automático'] },
        { name: 'Idioma', value: 'Português (BR)', type: 'select', options: ['Português (BR)', 'English', 'Español'] },
        { name: 'Densidade da Interface', value: 'Confortável', type: 'select', options: ['Compacta', 'Confortável', 'Espaçosa'] }
      ]
    },
    {
      id: 'integrations',
      title: 'Integrações',
      description: 'Conecte com serviços externos',
      icon: Globe,
      color: 'from-orange-500 to-orange-600',
      settings: [
        { name: 'API OpenAI', value: 'Conectado', type: 'status' },
        { name: 'Webhook URL', value: 'https://api.exemplo.com/webhook', type: 'text' },
        { name: 'Sincronização Automática', value: true, type: 'toggle' }
      ]
    }
  ];

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
            <Settings className="w-8 h-8 text-white" />
          </div>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">
              Configurações
            </h1>
            <p className="text-gray-600">
              Personalize sua experiência e gerencie suas preferências
            </p>
          </div>
        </div>
      </div>

      {/* Settings Categories */}
      <div className="space-y-6">
        {settingsCategories.map((category) => (
          <div key={category.id} className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className={`p-3 bg-gradient-to-r ${category.color} rounded-lg`}>
                <category.icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <h2 className="text-xl font-semibold text-gray-900">
                  {category.title}
                </h2>
                <p className="text-gray-600 text-sm">
                  {category.description}
                </p>
              </div>
            </div>

            <div className="space-y-4">
              {category.settings.map((setting, index) => (
                <div key={index} className="flex items-center justify-between p-4 bg-gray-50 rounded-lg">
                  <div className="flex-1">
                    <h3 className="font-medium text-gray-900 mb-1">
                      {setting.name}
                    </h3>
                    {setting.type !== 'toggle' && setting.type !== 'status' && (
                      <p className="text-sm text-gray-600">
                        {setting.value}
                      </p>
                    )}
                  </div>
                  
                  <div className="flex items-center gap-3">
                    {setting.type === 'toggle' && (
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input
                          type="checkbox"
                          className="sr-only peer"
                          defaultChecked={setting.value as boolean}
                        />
                        <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                      </label>
                    )}
                    
                    {setting.type === 'select' && (
                      <select className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500">
                        {(setting as SettingItem & { options: string[] }).options?.map((option: string) => (
                          <option key={option} value={option} selected={option === setting.value}>
                            {option}
                          </option>
                        ))}
                      </select>
                    )}
                    
                    {setting.type === 'text' && setting.name !== 'Sessões Ativas' && setting.name !== 'Última Alteração de Senha' && (
                      <input
                        type="text"
                        defaultValue={setting.value as string}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
                      />
                    )}
                    
                    {setting.type === 'email' && (
                      <input
                        type="email"
                        defaultValue={setting.value as string}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
                      />
                    )}
                    
                    {setting.type === 'tel' && (
                      <input
                        type="tel"
                        defaultValue={setting.value as string}
                        className="px-3 py-2 border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-blue-500 min-w-[200px]"
                      />
                    )}
                    
                    {setting.type === 'status' && (
                      <span className="px-3 py-1 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                        {setting.value}
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {/* Action Buttons */}
      <div className="flex justify-end gap-4 bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <button className="px-6 py-2 text-gray-600 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors">
          Cancelar
        </button>
        <button className="flex items-center gap-2 px-6 py-2 bg-gradient-to-r from-blue-500 to-purple-600 text-white rounded-lg hover:from-blue-600 hover:to-purple-700 transition-all">
          <Save className="w-4 h-4" />
          Salvar Alterações
        </button>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <button className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-blue-500 to-purple-600 rounded-lg">
              <Key className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Alterar Senha</h3>
              <p className="text-sm text-gray-600">Atualize sua senha de acesso</p>
            </div>
          </div>
        </button>

        <button className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-green-500 to-teal-600 rounded-lg">
              <Database className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Backup de Dados</h3>
              <p className="text-sm text-gray-600">Faça backup das suas configurações</p>
            </div>
          </div>
        </button>

        <button className="bg-white rounded-xl p-6 shadow-sm border border-gray-200 hover:shadow-md transition-shadow text-left">
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-r from-orange-500 to-red-600 rounded-lg">
              <Mail className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="font-medium text-gray-900">Suporte</h3>
              <p className="text-sm text-gray-600">Entre em contato conosco</p>
            </div>
          </div>
        </button>
      </div>
    </div>
  );
}
