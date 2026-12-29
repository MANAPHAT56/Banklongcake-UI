import type { ApiSlot, Machine } from "@/types/api";

/** ข้อความที่หลังบ้านใส่ไว้ก่อนระบุที่ตั้งจริง */
const PLACEHOLDER_LOCATION = "รอระบุสถานที่";

export function machineId(machine: Machine) {
  return machine.machineUuid ?? machine.machine_uuid;
}

export function isMachineOpen(machine: Machine) {
  return (
    (machine.connectionStatus ?? machine.connection_status) === "ONLINE" &&
    (machine.serviceStatus ?? machine.service_status) === "ACTIVE"
  );
}

export function machineProvince(machine: Machine) {
  return machine.province ?? machine.telemetry?.province ?? null;
}

export function knownLocation(location: string | null | undefined) {
  const trimmed = location?.trim();
  return trimmed && trimmed !== PLACEHOLDER_LOCATION ? trimmed : null;
}

/** ลิงก์แผนที่ ใช้พิกัดก่อนเพราะแม่นกว่าชื่อสถานที่ */
export function mapsUrl(place: Pick<Machine, "location" | "latitude" | "longitude">) {
  const query =
    place.latitude != null && place.longitude != null
      ? `${place.latitude},${place.longitude}`
      : knownLocation(place.location);
  return query
    ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`
    : null;
}

export function isSlotSellable(slot: ApiSlot) {
  return (
    slot.product != null && slot.stock_quantity > 0 && (slot.status ?? "AVAILABLE") === "AVAILABLE"
  );
}

/** จำนวนเมนูที่ซื้อได้ ไม่นับซ้ำเมื่อเมนูเดียวกันอยู่หลายช่อง */
export function countSellableMenus(slots: ApiSlot[]) {
  return new Set(slots.filter(isSlotSellable).map((slot) => slot.product!.id)).size;
}
