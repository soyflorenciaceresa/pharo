import LayoutHomeModule from '@pharo/design-system/templates/LayoutHomeModule/LayoutHomeModule.jsx';
import { favoriteQuickAccess } from '@pharo/design-system/utils/favorites.js';
import { STOCK_SIDEBAR_PROPS } from '../../../config/sidebars/stock.js';

// Ejemplo — reemplazar por los KPIs reales del módulo (mismo criterio que
// modules/Operaciones/Home/Home.jsx, el primer módulo del kit).
const METRICS = [
  { label: 'Artículos en stock', value: '1.842', trendLabel: '+36 vs ayer', trendDirection: 'up' },
  { label: 'Depósitos activos', value: 4, trendLabel: '+1 vs mes anterior', trendDirection: 'up' },
  { label: 'Artículos con stock bajo', value: 9, trendLabel: '-2 vs ayer', trendDirection: 'down' },
  { label: 'Movimientos del mes', value: 214, trendLabel: '+18 vs mes anterior', trendDirection: 'up' },
  { label: 'Alertas abiertas', value: 3, trendLabel: '-1 vs ayer', trendDirection: 'down' },
];

// Ejemplo — reemplazar por el feed real del módulo.
const ACTIVITY = [
  { name: 'Carlos M.', time: 'hace 5 min', description: 'Registró un ajuste de inventario' },
  { name: 'Ana R.', time: 'hace 18 min', description: 'Actualizó el stock mínimo de un artículo' },
  { name: 'Diego P.', time: 'hace 32 min', description: 'Recibió mercadería en el depósito 1' },
  { name: 'Martín G.', time: 'hace 1 h', description: 'Detectó un artículo con stock bajo' },
];

export default function StockHome({ onNavigate, onSearch, favoriteHrefs = [] }) {
  return (
    <LayoutHomeModule
      sidebar={STOCK_SIDEBAR_PROPS}
      activeHref="/stock"
      onNavigate={onNavigate ?? ((d) => console.log('navigate', d))}
      onSearch={onSearch}
      onCompanyChange={(c) => console.log('company change', c)}
      onLogout={() => console.log('logout')}
      onToggle={(d) => console.log('toggle', d)}
      metrics={METRICS}
      quickAccessSubtitle="Tus maestros y procesos favoritos"
      quickAccess={favoriteQuickAccess(STOCK_SIDEBAR_PROPS, favoriteHrefs)}
      activitySubtitle="Últimas acciones del equipo"
      activity={ACTIVITY}
    />
  );
}
