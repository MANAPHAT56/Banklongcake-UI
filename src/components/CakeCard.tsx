import { Link } from "@tanstack/react-router";
import type { Cake } from "@/types/cake";
import { CakeImage } from "./CakeImage";

/** machineCount: undefined = ยังไม่รู้สต็อก, 0 = หมดทุกตู้ */
export function CakeCard({ cake, machineCount }: { cake: Cake; machineCount?: number }) {
  return (
    <Link to="/cakes/$id" params={{ id: cake.id }} className="group block rounded-xl">
      <CakeImage
        src={cake.image}
        name={cake.name}
        className="aspect-square rounded-xl transition-[filter] group-hover:brightness-[.97]"
      />
      <div className="mt-3 flex items-start justify-between gap-3">
        <h3 className="line-clamp-2 text-base leading-snug group-hover:underline sm:text-lg">
          {cake.name}
        </h3>
        <p className="text-base leading-snug font-bold sm:text-lg">฿{cake.price}</p>
      </div>
      <StockLine machineCount={machineCount} />
    </Link>
  );
}

function StockLine({ machineCount }: { machineCount?: number }) {
  if (machineCount === undefined) return <p className="mt-1 h-6" />;
  return machineCount > 0 ? (
    <p className="mt-1 text-sm font-semibold text-success">มีของ {machineCount} ตู้</p>
  ) : (
    <p className="mt-1 text-sm text-muted-foreground">ตอนนี้หมด</p>
  );
}

export function CakeGrid({ children }: { children: React.ReactNode }) {
  return (
    <div className="grid grid-cols-2 gap-x-4 gap-y-8 sm:grid-cols-3 sm:gap-x-6 sm:gap-y-10 lg:grid-cols-4">
      {children}
    </div>
  );
}

export function CakeGridSkeleton({ count = 8 }: { count?: number }) {
  return (
    <CakeGrid>
      {Array.from({ length: count }, (_, index) => (
        <div key={index} aria-hidden>
          <div className="skeleton aspect-square" />
          <div className="skeleton mt-3 h-5 w-3/4" />
          <div className="skeleton mt-2 h-4 w-1/3" />
        </div>
      ))}
    </CakeGrid>
  );
}
