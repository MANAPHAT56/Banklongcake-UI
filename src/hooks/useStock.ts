import { useQueries, useQuery } from "@tanstack/react-query";
import { useMemo } from "react";
import { fetchMachines, fetchMachineSlots } from "@/lib/api/client";
import { isMachineOpen, isSlotSellable, machineId } from "@/lib/machines";
import type { ApiProduct, ApiSlot, Machine } from "@/types/api";

const REFRESH_MS = Number.parseInt(import.meta.env.VITE_REFRESH_MS ?? "30000", 10);

/** API ให้สต็อกทีละตู้ จึงจำกัดจำนวนคำขอต่อรอบไว้ */
const MAX_MACHINES = 20;

export type MachineStock = {
  machine: Machine;
  uuid: string;
  open: boolean;
  /** null = ยังโหลดไม่เสร็จหรือโหลดไม่สำเร็จ */
  slots: ApiSlot[] | null;
};

export type ProductStock = {
  product: ApiProduct;
  places: { machine: Machine; uuid: string; quantity: number }[];
};

/** สต็อกของทุกตู้ในที่เดียว เพื่อตอบว่าเค้กแต่ละเมนูซื้อได้ที่ตู้ไหน */
export function useStock() {
  const list = useQuery({
    queryKey: ["machines"],
    queryFn: () => fetchMachines(),
    refetchInterval: REFRESH_MS,
  });

  const machines = useMemo(() => {
    const rows = list.data?.machines ?? list.data?.data ?? [];
    return [...rows].sort((a, b) => a.name.localeCompare(b.name, "th", { numeric: true }));
  }, [list.data]);

  const checked = machines.slice(0, MAX_MACHINES);
  const slotQueries = useQueries({
    queries: checked.map((machine) => ({
      queryKey: ["machine-slots", machineId(machine)],
      queryFn: () => fetchMachineSlots(machineId(machine)),
      refetchInterval: REFRESH_MS,
    })),
    combine: (results) => ({
      slots: results.map((result) => result.data?.slots ?? null),
      pending: results.some((result) => result.isPending),
      failed: results.some((result) => result.isError && !result.data),
    }),
  });

  const stocks = useMemo<MachineStock[]>(
    () =>
      machines.map((machine, index) => ({
        machine,
        uuid: machineId(machine),
        open: isMachineOpen(machine),
        slots: slotQueries.slots[index] ?? null,
      })),
    [machines, slotQueries.slots],
  );

  const byProduct = useMemo(() => {
    const map = new Map<string, ProductStock>();
    for (const { machine, uuid, open, slots } of stocks) {
      if (!open || !slots) continue;
      for (const slot of slots) {
        if (!slot.product || !isSlotSellable(slot)) continue;
        const key = String(slot.product.id);
        const entry = map.get(key) ?? { product: slot.product, places: [] };
        const place = entry.places.find((item) => item.uuid === uuid);
        if (place) place.quantity += slot.stock_quantity;
        else entry.places.push({ machine, uuid, quantity: slot.stock_quantity });
        map.set(key, entry);
      }
    }
    return map;
  }, [stocks]);

  const loading = list.isPending || slotQueries.pending;

  return {
    stocks,
    byProduct,
    loading,
    error: list.isError && !list.data,
    /** รู้สต็อกครบทุกตู้แล้วเท่านั้นจึงบอกได้ว่าเมนูไหนหมด */
    complete:
      !loading && list.data != null && !slotQueries.failed && machines.length <= MAX_MACHINES,
    reload: () => void list.refetch(),
  };
}
