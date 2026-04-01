import { useMemo, useState } from 'react';
import { AppCard } from '../components/AppCard';
import { FilterChips } from '../components/FilterChips';
import { SearchInput } from '../components/SearchInput';
import { StatusBadge } from '../components/StatusBadge';
import { useAppStore } from '../store/appStore';
import type { ProductCategory, ProductTechnique } from '../types/models';
import { euro } from '../utils/format';

const categoryFilters: Array<ProductCategory | 'Tutte'> = ['Tutte', 'Calici e Flute', 'Bicchieri e Tumblers', 'Coppe', 'Boccali da Birra', 'Bicchieri da Birra', 'Tazzine', 'Bottiglie', 'Caraffe', 'Decanter', 'Accessori'];
const techniqueFilters: Array<ProductTechnique | 'Tutte'> = ['Tutte', 'Incisione laser', 'Serigrafia', 'MID', 'Conto terzi'];
const availabilityFilters = ['Tutte', 'Disponibile', 'Su richiesta', 'Riassortimento'];

export function CatalogScreen({ mode }: { mode: 'list' | 'detail' }) {
  const products = useAppStore((state) => state.products);
  const selectedProductId = useAppStore((state) => state.ui.selectedProductId);
  const setSelectedProduct = useAppStore((state) => state.setSelectedProduct);
  const setSelectedScreen = useAppStore((state) => state.setSelectedScreen);
  const setActiveTab = useAppStore((state) => state.setActiveTab);
  const [search, setSearch] = useState('');
  const [category, setCategory] = useState('Tutte');
  const [technique, setTechnique] = useState('Tutte');
  const [availability, setAvailability] = useState('Tutte');

  const selectedProduct = products.find((product) => product.id === selectedProductId) ?? products[0];

  const filtered = useMemo(() => products.filter((product) => {
    const matchSearch = `${product.name} ${product.code} ${product.material}`.toLowerCase().includes(search.toLowerCase());
    const matchCategory = category === 'Tutte' || product.category === category;
    const matchTechnique = technique === 'Tutte' || product.techniques.includes(technique as ProductTechnique);
    const matchAvailability = availability === 'Tutte' || product.availability === availability;
    return matchSearch && matchCategory && matchTechnique && matchAvailability;
  }), [availability, category, products, search, technique]);

  if (mode === 'detail' && selectedProduct) {
    return (
      <div className="space-y-4">
        <AppCard title={selectedProduct.name} subtitle={selectedProduct.code} action={<StatusBadge label={selectedProduct.availability} />}>
          <div className="space-y-3 text-sm text-slate-600">
            <div>{selectedProduct.category} · {selectedProduct.capacity} · {selectedProduct.material}</div>
            <div>Altezza {selectedProduct.height} · Diametro {selectedProduct.diameter}</div>
            <div>Area personalizzabile {selectedProduct.customizableArea} · MOQ {selectedProduct.moq}</div>
            <div>Tecniche disponibili: {selectedProduct.techniques.join(', ')}</div>
            <div>Prezzo base: {selectedProduct.indicativePrice ? euro(selectedProduct.indicativePrice) : 'Su richiesta'}</div>
          </div>
        </AppCard>
        <AppCard title="Suggerimenti per utilizzo" subtitle="uso commerciale">
          <div className="flex flex-wrap gap-2">{selectedProduct.suggestions.map((item) => <span key={item} className="chip">{item}</span>)}</div>
          <div className="mt-3 text-sm text-slate-600">Ideale per: {selectedProduct.idealFor.join(', ')}</div>
          <div className="mt-3 text-sm text-slate-600">Compatibilita lavorazioni: {selectedProduct.techniques.join(', ')}</div>
        </AppCard>
        <div className="grid grid-cols-2 gap-3">
          <button type="button" className="btn-primary" onClick={() => { setActiveTab('orders'); setSelectedScreen('new-order'); }}>Aggiungi a ordine</button>
          <button type="button" className="btn-secondary" onClick={() => { setActiveTab('ai'); setSelectedScreen('ai'); }}>Chiedi ad AI</button>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <AppCard title="Catalogo" subtitle="commerciale">
        <div className="space-y-3">
          <SearchInput value={search} onChange={setSearch} placeholder="Cerca per nome, codice o materiale" />
          <FilterChips options={categoryFilters} value={category} onChange={setCategory} />
          <FilterChips options={techniqueFilters} value={technique} onChange={setTechnique} />
          <FilterChips options={availabilityFilters} value={availability} onChange={setAvailability} />
        </div>
      </AppCard>
      <div className="space-y-3">
        {filtered.map((product) => (
          <button key={product.id} type="button" onClick={() => { setSelectedProduct(product.id); setSelectedScreen('product-detail'); }} className="surface w-full p-4 text-left">
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="text-sm font-semibold text-slate-900">{product.name}</div>
                <div className="mt-1 text-xs text-slate-500">{product.code} · {product.capacity} · {product.material}</div>
                <div className="mt-2 text-xs text-slate-500">{product.techniques.join(', ')}</div>
              </div>
              <StatusBadge label={product.availability} />
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}
