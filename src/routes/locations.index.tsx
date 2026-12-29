import { createFileRoute } from "@tanstack/react-router";
import { Search } from "lucide-react";
import { useMemo, useState } from "react";
import { MachineCard } from "@/components/MachineCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { useStock } from "@/hooks/useStock";
import { isSlotSellable, machineProvince } from "@/lib/machines";

export const Route = createFileRoute("/locations/")({
  head: () => ({
    meta: [
      { title: "ตู้ทั้งหมด — บ้านกล่องเค้ก" },
      { name: "description", content: "ค้นหาตู้บ้านกล่องเค้ก และดูว่าแต่ละตู้มีเค้กอะไรก่อนเดินทาง" },
      { property: "og:title", content: "ตู้ทั้งหมด — บ้านกล่องเค้ก" },
      { property: "og:description", content: "ดูว่าแต่ละตู้มีเค้กอะไรก่อนเดินทาง" },
    ],
  }),
  component: LocationsPage,
});

function LocationsPage() {
  const { stocks, loading, error, reload } = useStock();
  const [query, setQuery] = useState("");
  const [province, setProvince] = useState("");
  const [inStockOnly, setInStockOnly] = useState(false);

  // แสดงเฉพาะจังหวัดที่มีตู้จริง ไม่ต้องไล่หาจาก 77 จังหวัด
  const provinces = useMemo(
    () =>
      [
        ...new Set(
          stocks.map((item) => machineProvince(item.machine)).filter((name) => name != null),
        ),
      ].sort((a, b) => a.localeCompare(b, "th")),
    [stocks],
  );

  const term = query.trim().toLowerCase();
  const results = stocks.filter(({ machine, open, slots }) => {
    if (province && machineProvince(machine) !== province) return false;
    if (inStockOnly && !(open && slots?.some(isSlotSellable))) return false;
    return (
      !term ||
      `${machine.name} ${machine.location} ${machineProvince(machine) ?? ""}`
        .toLowerCase()
        .includes(term)
    );
  });

  function clearFilters() {
    setQuery("");
    setProvince("");
    setInStockOnly(false);
  }

  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12">
        <h1 className="text-3xl sm:text-[2.75rem]">ตู้ทั้งหมด</h1>
        <p className="mt-2 text-lg text-muted-foreground">เลือกตู้เพื่อดูเค้กที่มีอยู่ตอนนี้</p>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative block md:w-80">
            <span className="sr-only">ค้นหาตู้</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ชื่อตู้ สถานที่ หรือจังหวัด"
              className="field w-full pr-4 pl-12 placeholder:text-muted-foreground"
            />
          </label>
          <div className="flex items-center gap-3">
            <button
              type="button"
              aria-pressed={inStockOnly}
              onClick={() => setInStockOnly((value) => !value)}
              className="chip min-h-12"
            >
              มีเค้กตอนนี้
            </button>
            {provinces.length > 1 && (
              <label className="min-w-0 flex-1">
                <span className="sr-only">จังหวัด</span>
                <select
                  value={province}
                  onChange={(event) => setProvince(event.target.value)}
                  className="field w-full px-3 font-semibold"
                >
                  <option value="">ทุกจังหวัด</option>
                  {provinces.map((name) => (
                    <option key={name} value={name}>
                      {name}
                    </option>
                  ))}
                </select>
              </label>
            )}
          </div>
        </div>

        <p className="mt-5 mb-5 text-muted-foreground" aria-live="polite">
          {results.length > 0 ? `${results.length} ตู้` : "\u00a0"}
        </p>

        {error ? (
          <StatusMessage title="โหลดรายการตู้ไม่สำเร็จ" body="ตรวจสัญญาณอินเทอร์เน็ต แล้วลองอีกครั้ง">
            <button type="button" onClick={reload} className="btn btn-primary">
              ลองอีกครั้ง
            </button>
          </StatusMessage>
        ) : results.length > 0 ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {results.map((item) => (
              <MachineCard key={item.uuid} stock={item} />
            ))}
          </div>
        ) : loading ? (
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" aria-hidden>
            {[0, 1, 2].map((index) => (
              <div key={index} className="skeleton h-44" />
            ))}
          </div>
        ) : stocks.length === 0 ? (
          <StatusMessage title="ยังไม่มีตู้ในระบบ" body="กลับมาดูใหม่เร็วๆ นี้" />
        ) : (
          <StatusMessage title="ไม่พบตู้ที่ค้นหา" body="ลองคำอื่น หรือดูตู้ทั้งหมด">
            <button type="button" onClick={clearFilters} className="btn btn-primary">
              ดูตู้ทั้งหมด
            </button>
          </StatusMessage>
        )}
      </section>
      <SiteFooter />
    </>
  );
}
