import { Link } from "@tanstack/react-router";
import { MapPin } from "lucide-react";
import { flavourTint } from "@/components/CakeArt";
import { CakeImage } from "@/components/CakeImage";
import type { MachineStock } from "@/hooks/useStock";
import { countSellableMenus, isSlotSellable, knownLocation, machineProvince } from "@/lib/machines";

export function machineSummary({ open, slots }: Pick<MachineStock, "open" | "slots">) {
  if (!open) return { text: "ปิดชั่วคราว", good: false };
  if (!slots) return { text: "เปิดอยู่", good: true };
  const menus = countSellableMenus(slots);
  return menus > 0
    ? { text: `มีเค้ก ${menus} เมนู`, good: true }
    : { text: "เค้กหมด รอเติม", good: false };
}

export function MachineCard({ stock }: { stock: MachineStock }) {
  const { machine, uuid, open, slots } = stock;
  const summary = machineSummary(stock);
  const province = machineProvince(machine);
  const location = knownLocation(machine.location);
  const products = [
    ...new Map(
      (open ? (slots ?? []) : [])
        .filter(isSlotSellable)
        .map((slot) => [slot.product!.id, slot.product!]),
    ).values(),
  ];
  const shown = products.slice(0, 5);

  return (
    <Link
      to="/locations/$machineUuid"
      params={{ machineUuid: uuid }}
      className="group flex h-full flex-col rounded-2xl border-[1.5px] border-border p-5 hover:border-lace-deep"
    >
      <div className="flex items-start justify-between gap-3">
        <h3 className="text-xl group-hover:underline">{machine.name}</h3>
        <p
          className={`mt-0.5 shrink-0 font-semibold ${summary.good ? "text-success" : "text-muted-foreground"}`}
        >
          {summary.text}
        </p>
      </div>
      <p className="mt-1 flex items-start gap-1.5 text-muted-foreground">
        <MapPin className="mt-1 size-4 shrink-0" aria-hidden />
        <span className="line-clamp-2">
          {location ?? "ยังไม่ระบุที่ตั้ง"}
          {province && !location?.includes(province) ? ` ${province}` : ""}
        </span>
      </p>
      {shown.length > 0 && (
        <ul className="mt-auto flex gap-2 pt-5" aria-label="เค้กที่มีในตู้">
          {shown.map((product) => (
            <li key={product.id} className="w-1/6">
              <CakeImage
                src={product.image_url ?? ""}
                name={product.name}
                className="aspect-square rounded-lg"
              />
            </li>
          ))}
          {products.length > shown.length && (
            <li
              className="grid aspect-square w-1/6 place-items-center rounded-lg text-sm font-semibold"
              style={{ backgroundColor: flavourTint("") }}
            >
              +{products.length - shown.length}
            </li>
          )}
        </ul>
      )}
    </Link>
  );
}
