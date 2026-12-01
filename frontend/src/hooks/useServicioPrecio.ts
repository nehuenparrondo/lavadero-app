import { useState } from 'react';
import { writeResource } from '../api/services/recursoServicio';
import type { Service, VehicleType } from '../types/entidades';
import { servicePriceUpdate, type ServicePriceSelection } from '../utils/tarifaServicio';
import { useAction } from './useAccion';
/** Administra la tarifa por tipo de vehículo, independientemente del formulario de servicio.
 * @param refresh - Vuelve a consultar recursos después de una operación confirmada.
 * @returns Servicio seleccionado, diálogo, error y guardado que recarga el catálogo después de confirmar.
 */
export function useServicePrice(refresh: () => Promise<void>) {
  const [pricing, setPricing] = useState<ServicePriceSelection | null>(null);
  const action = useAction();
  const editPrice = (service: Service, type: VehicleType) => {
    if (action.busy) return;
    action.clear();
    setPricing({ service, type });
  };
  const closePrice = () => {
    if (action.busy) return;
    action.clear();
    setPricing(null);
  };
  const savePrice = async (v: Record<string, string>) => {
    if (!pricing) return;
    const update = servicePriceUpdate(pricing, v);
    const result = await action.run(() => writeResource('put', update.path, update.body));
    if (result !== undefined) {
      setPricing(null);
      await refresh();
    }
  };
  return { pricing, editPrice, closePrice, savePrice, priceAction: action };
}
