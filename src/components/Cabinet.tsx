import { Link } from "@tanstack/react-router";
import { CakeImage } from "@/components/CakeImage";
import { isSlotSellable } from "@/lib/machines";
import { cn } from "@/lib/utils";
import type { ApiSlot } from "@/types/api";

const SLOT_COUNT = 12;

/** ตู้เค้กที่แสดงของจริงในแต่ละช่อง กดที่เค้กเพื่อดูรายละเอียด */
export function Cabinet({
  name,
  slots,
  open = true,
  showNames = false,
}: {
  name: string;
  slots: ApiSlot[] | null;
  open?: boolean;
  showNames?: boolean;
}) {
  return (
    <div className="relative pb-3">
      <div className="ribbon relative z-10 -mx-2 rounded-md px-5 py-3.5 text-center sm:-mx-3">
        <p className="truncate font-display text-lg leading-normal font-medium">{name}</p>
      </div>
      <div className="-mt-1 rounded-b-2xl bg-lace px-3 pt-5 pb-4 sm:px-5 sm:pt-6 sm:pb-5">
        <ul
          className={cn(
            "grid gap-x-2 gap-y-2.5 rounded-xl bg-white p-2 sm:gap-x-3 sm:gap-y-3 sm:p-3",
            showNames ? "grid-cols-2 min-[440px]:grid-cols-3" : "grid-cols-4",
          )}
        >
          {slots
            ? slots.map((slot, index) => (
                <li
                  key={slot.slot_number}
                  className="cell-in min-w-0"
                  style={{ animationDelay: `${index * 18}ms` }}
                >
                  <Slot slot={slot} open={open} showName={showNames} />
                </li>
              ))
            : Array.from({ length: SLOT_COUNT }, (_, index) => (
                <li
                  key={index}
                  className={cn("skeleton", showNames ? "aspect-[3/4]" : "aspect-[4/5]")}
                />
              ))}
        </ul>
      </div>
      {/* ขาตู้ */}
      <div className="absolute inset-x-8 bottom-0 flex justify-between" aria-hidden>
        <span className="h-3 w-10 rounded-b-md bg-lace-deep" />
        <span className="h-3 w-10 rounded-b-md bg-lace-deep" />
      </div>
    </div>
  );
}

function Slot({ slot, open, showName }: { slot: ApiSlot; open: boolean; showName: boolean }) {
  const { product } = slot;

  if (!product) {
    return (
      <div
        className={cn(
          "grid h-full place-items-center rounded-lg bg-muted text-sm text-muted-foreground",
          showName ? "min-h-36" : "aspect-[4/5]",
        )}
      >
        ว่าง
      </div>
    );
  }

  const closed = (slot.status ?? "AVAILABLE") !== "AVAILABLE";
  const sellable = open && isSlotSellable(slot);
  const state = !open || closed ? "ปิดอยู่" : sellable ? `เหลือ ${slot.stock_quantity} ชิ้น` : "หมด";

  return (
    <Link
      to="/cakes/$id"
      params={{ id: String(product.id) }}
      aria-label={`ช่อง ${slot.slot_number} ${product.name} ${product.price} บาท ${state}`}
      className="group block rounded-lg"
    >
      <div className="relative">
        <CakeImage
          src={product.image_url ?? ""}
          name={product.name}
          eager
          className={cn(
            "aspect-square rounded-lg",
            sellable ? "group-hover:brightness-[.97]" : "opacity-50",
          )}
        />
        {!sellable && (
          <span className="absolute inset-x-0 bottom-1.5 mx-auto w-fit rounded-full bg-foreground px-2 text-xs leading-5 font-semibold text-white">
            {state}
          </span>
        )}
      </div>
      {showName ? (
        <div className="px-0.5 pt-2 pb-1">
          <p className="line-clamp-2 leading-snug font-semibold group-hover:underline">
            {product.name}
          </p>
          <p className="mt-0.5 text-sm">
            <span className="font-semibold">฿{product.price}</span>
            {sellable && <span className="text-success"> {state}</span>}
          </p>
          <p className="text-sm text-muted-foreground">ช่อง {slot.slot_number}</p>
        </div>
      ) : (
        <p
          className={cn(
            "mt-1 text-center text-sm leading-5 font-semibold tabular-nums",
            !sellable && "text-muted-foreground",
          )}
        >
          ฿{product.price}
        </p>
      )}
    </Link>
  );
}
