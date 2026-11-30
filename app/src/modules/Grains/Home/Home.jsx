import LayoutHomeModule from '@pharo/design-system/templates/LayoutHomeModule/LayoutHomeModule.jsx';
import { favoriteQuickAccess } from '@pharo/design-system/utils/favorites.js';
import { GRAINS_SIDEBAR_PROPS } from '../../../config/sidebars/grains.js';

// Ejemplo — reemplazar por los KPIs reales del módulo (mismo criterio que
// modules/Operaciones/Home/Home.jsx, el primer módulo del kit).
const METRICS = [
  { label: 'Toneladas ingresadas hoy', value: '3.420', trendLabel: '+410 vs ayer', trendDirection: 'up' },
  { label: 'Silos ocupados', value: 8, trendLabel: '+1 vs ayer', trendDirection: 'up' },
  { label: 'Cargas en espera', value: 4, trendLabel: '-2 vs ayer', trendDirection: 'down' },
  { label: 'Humedad promedio', value: '13.2%', trendLabel: '-0.4% vs ayer', trendDirection: 'down' },
  { label: 'Alertas abiertas', value: 3, trendLabel: '-1 vs ayer', trendDirection: 'down' },
];

// Ejemplo — reemplazar por el feed real del módulo.
const ACTIVITY = [
  { name: 'Diego P.', time: 'hace 5 min', description: 'Registró el ingreso de una carga de soja' },
  { name: 'Ana R.', time: 'hace 18 min', description: 'Actualizó el nivel de ocupación del silo 3' },
  { name: 'Carlos M.', time: 'hace 32 min', description: 'Cerró la recepción de la carga #77' },
  { name: 'Martín G.', time: 'hace 1 h', description: 'Registró un control de humedad' },
];

export default function GrainsHome({ onNavigate, onSearch, favoriteHrefs = [] }) {
  return (
    <LayoutHomeModule
      sidebar={GRAINS_SIDEBAR_PROPS}
      activeHref="/grains"
      onNavigate={onNavigate ?? ((d) => console.log('navigate', d))}
      onSearch={onSearch}
      onCompanyChange={(c) => console.log('company change', c)}
      onLogout={() => console.log('logout')}
      onToggle={(d) => console.log('toggle', d)}
      metrics={METRICS}
      quickAccessSubtitle="Tus maestros y procesos favoritos"
      quickAccess={favoriteQuickAccess(GRAINS_SIDEBAR_PROPS, favoriteHrefs)}
      activitySubtitle="Últimas acciones del equipo"
      activity={ACTIVITY}
    />
  );
}
