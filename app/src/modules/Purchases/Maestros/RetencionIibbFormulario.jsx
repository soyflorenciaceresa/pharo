import { useState } from 'react';
import LayoutMaestroFormulario from '@pharo/design-system/templates/LayoutMaestroFormulario/LayoutMaestroFormulario.jsx';
import LayoutMaestroBasico from '@pharo/design-system/templates/LayoutMaestroBasico/LayoutMaestroBasico.jsx';
import FormRow from '@pharo/design-system/components/FormRow/FormRow.jsx';
import Dropdown from '@pharo/design-system/components/Input/Dropdown/Dropdown.jsx';
import Checkbox from '@pharo/design-system/components/Checkbox/Checkbox.jsx';
import Badge from '@pharo/design-system/components/Badge/Badge.jsx';
import Dialog from '@pharo/design-system/components/Dialog/Dialog.jsx'
import Button from '@pharo/design-system/components/Button/Button.jsx';;
import { PURCHASES_SIDEBAR_PROPS } from '../../../config/sidebars/purchases.js';
import { PROVEEDORES_OPT } from '../../../config/purchasesMaestros.js';
import styles from './RetencionIibbFormulario.module.css';

const DEFAULTS = {
  maestro: { href: '/purchases/retenciones-de-iibb', label: 'Retenciones de IIBB' },
  sidebar: PURCHASES_SIDEBAR_PROPS,
  party: { label: 'Proveedor', options: PROVEEDORES_OPT },
  zonasHref: '/purchases/zonas-de-entrega-retiro',
  categoriasHref: '/purchases/categorias-de-retenciones',
};
const VERBS = { create: 'Crear', view: 'Visualizar', edit: 'Editar' };
const yesNo = (v) => <Badge type={v ? 'success' : 'neutral'} showDot={false}>{v ? 'Sí' : 'No'}</Badge>;

// Maestros "Retenciones de IIBB" (Purchases) y "Percepciones" (Billing; party = Cliente, ver props). Template M-04a · cabecera +
// grilla: el proveedor arriba y UNA colección hija, las Zonas de entrega/retiro
// del proveedor (con Principal, Activo y Categorías), como Child Grid Section.
// Las filas se agregan/editan en Dialog. Zonas y categorías salen de esos
// maestros. Una sola zona puede ser principal. Supuesto: Proveedor obligatorio.
// Para la grilla estándar: Código = código del proveedor, Denominación = su nombre.
export default function RetencionIibbFormulario({ maestro = DEFAULTS.maestro, sidebar = DEFAULTS.sidebar, party = DEFAULTS.party, zonasHref = DEFAULTS.zonasHref, categoriasHref = DEFAULTS.categoriasHref, truckshiftRows = {}, onSaveTruckshift, onNavigate, onSearch, params = {}, mode = 'create' }) {
  const HREF = maestro.href;
  const rows = truckshiftRows[HREF] ?? [];
  const zonasCatalogo = truckshiftRows[zonasHref] ?? [];
  const categoriasCatalogo = truckshiftRows[categoriasHref] ?? [];
  const isView = mode === 'view';
  const isEdit = mode === 'edit';
  const existing = mode !== 'create' ? rows.find((r) => String(r.id) === String(params.id)) : null;
  const navigate = onNavigate ?? ((d) => console.log('navigate', d));

  const [proveedor, setProveedor] = useState(existing?.proveedor ?? '');
  const [zonas, setZonas] = useState(existing?.zonas ?? []); // { id, zonaId, principal, activo, categoriaIds }
  const [error, setError] = useState('');
  const [dialog, setDialog] = useState(null);

  const common = {
    sidebar,
    activeHref: HREF,
    onNavigate: navigate,
    onSearch,
    onCompanyChange: (c) => console.log('company change', c),
    onLogout: () => console.log('logout'),
    onToggle: (d) => console.log('toggle', d),
  };
  const goList = () => navigate({ href: HREF, label: maestro.label });

  if (mode !== 'create' && !existing) {
    return (
      <LayoutMaestroBasico {...common} breadcrumb={[{ label: maestro.label }]} title="Registro no encontrado" onCancel={goList} cancelLabel="Volver" formTitle="Datos generales">
        <p className={styles.notFound}>No se encontró el registro solicitado.</p>
      </LayoutMaestroBasico>
    );
  }

  function handleSave() {
    if (!proveedor) return setError('Campo requerido');
    if (rows.some((r) => r.proveedor === proveedor && r.id !== existing?.id)) return setError('Ya existe un registro para este valor');
    const [codigo, nombre] = proveedor.split(' · ');
    onSaveTruckshift?.(HREF, {
      id: existing?.id ?? Date.now(),
      codigo,
      denominacion: nombre,
      estado: zonas.some((z) => z.activo) || zonas.length === 0 ? { label: 'Activo', type: 'success' } : { label: 'Inactivo', type: 'neutral' },
      proveedor,
      zonas,
      values: { proveedor },
    }, isEdit);
  }

  const zonaLabel = (id) => zonasCatalogo.find((z) => z.id === id)?.denominacion ?? '—';
  const categoriasLabel = (ids) => ids.map((id) => categoriasCatalogo.find((c) => c.id === id)?.denominacion).filter(Boolean).join(', ') || '—';

  function saveDialog() {
    if (!dialog.zonaId) return setDialog({ ...dialog, error: 'Elegí una zona' });
    if (zonas.some((z) => z.zonaId === dialog.zonaId && z.id !== dialog.id)) return setDialog({ ...dialog, error: 'Esa zona ya está cargada' });
    const item = { id: dialog.id ?? Date.now(), zonaId: dialog.zonaId, principal: dialog.principal, activo: dialog.activo, categoriaIds: dialog.categoriaIds };
    setZonas((prev) => {
      const base = dialog.id ? prev.map((z) => (z.id === dialog.id ? item : z)) : [...prev, item];
      return item.principal ? base.map((z) => (z.id === item.id ? z : { ...z, principal: false })) : base;
    });
    setDialog(null);
  }

  const toggleCategoria = (id) =>
    setDialog((m) => ({ ...m, categoriaIds: m.categoriaIds.includes(id) ? m.categoriaIds.filter((x) => x !== id) : [...m.categoriaIds, id] }));

  return (
    <>
      <LayoutMaestroFormulario
        template="M-04a"
        {...common}
        breadcrumb={[{ label: maestro.label }, { label: mode === 'create' ? 'Crear' : `${VERBS[mode]} ${maestro.label}` }]}
        title={`${VERBS[mode]} ${maestro.label}`}
        onSave={isView ? undefined : handleSave}
        onCancel={goList}
        cancelLabel={isView ? 'Volver' : 'Cancelar'}
        blocks={[
          {
            type: 'form',
            title: `Datos del ${party.label.toLowerCase()}`,
            children: (
              <FormRow columns={2}>
                <Dropdown label={`${party.label} *`} value={proveedor} onChange={(e) => { setProveedor(e.target.value); setError(''); }} options={party.options} placeholder="Seleccionar..." disabled={isView} error={Boolean(error)} helperText={error} />
              </FormRow>
            ),
          },
          {
            type: 'grid',
            title: 'Zonas de entrega/retiro',
            onAdd: isView ? undefined : () => setDialog({ zonaId: '', principal: false, activo: true, categoriaIds: [], error: '' }),
            columns: [
              { key: 'zonaId', label: 'Zona de entrega/retiro', render: (row) => <span>{zonaLabel(row.zonaId)}</span> },
              { key: 'principal', label: 'Principal', width: 120, render: (row) => yesNo(row.principal) },
              { key: 'activo', label: 'Activo', width: 120, render: (row) => yesNo(row.activo) },
              { key: 'categorias', label: 'Categorías', render: (row) => <span>{categoriasLabel(row.categoriaIds)}</span> },
            ],
            rows: zonas,
            emptyMessage: 'Sin datos para mostrar.',
            actions: isView
              ? []
              : [
                  { key: 'edit', icon: 'icon-edit', label: 'Editar', onClick: (row) => setDialog({ ...row, error: '' }) },
                  { key: 'delete', icon: 'bi-trash', label: 'Eliminar', onClick: (row) => setZonas((prev) => prev.filter((z) => z.id !== row.id)) },
                ],
          },
        ]}
      />
      <Dialog
        open={Boolean(dialog)}
        title={dialog?.id ? 'Editar zona de entrega/retiro' : 'Agregar zona de entrega/retiro'}
        onClose={() => setDialog(null)}
        footer={
          <>
            <Button onClick={saveDialog}>{dialog?.id ? 'Guardar' : 'Agregar'}</Button>
            <Button variant="secondary" onClick={() => setDialog(null)}>Cancelar</Button>
          </>
        }
      >
        {dialog && (
          <div className={styles.dialogFields}>
            <Dropdown
              label="Zona de entrega/retiro *"
              value={dialog.zonaId === '' ? '' : String(dialog.zonaId)}
              onChange={(e) => setDialog({ ...dialog, zonaId: Number(e.target.value), error: '' })}
              options={zonasCatalogo.map((z) => ({ value: String(z.id), label: `${z.codigo} · ${z.denominacion}` }))}
              placeholder="Seleccionar zona..."
              error={Boolean(dialog.error)}
              helperText={dialog.error}
            />
            <Checkbox label="Principal" checked={dialog.principal} onChange={(e) => setDialog({ ...dialog, principal: e.target.checked })} />
            <Checkbox label="Activo" checked={dialog.activo} onChange={(e) => setDialog({ ...dialog, activo: e.target.checked })} />
            <span className={styles.checksTitle}>Categorías</span>
            {categoriasCatalogo.map((c) => (
              <Checkbox key={c.id} label={c.denominacion} checked={dialog.categoriaIds.includes(c.id)} onChange={() => toggleCategoria(c.id)} />
            ))}
          </div>
        )}
      </Dialog>
    </>
  );
}
