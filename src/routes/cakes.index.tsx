import { createFileRoute } from "@tanstack/react-router";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import { CakeCard, CakeGrid, CakeGridSkeleton } from "@/components/CakeCard";
import { CustomCakeBand } from "@/components/CustomCakeBand";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { useProducts } from "@/hooks/useProducts";
import { useStock } from "@/hooks/useStock";
import { productsToCakes } from "@/lib/products";
import type { Cake } from "@/types/cake";

export const Route = createFileRoute("/cakes/")({
  head: () => ({
    meta: [
      { title: "เมนูเค้ก — บ้านกล่องเค้ก" },
      { name: "description", content: "เมนูเค้กทั้งหมดของบ้านกล่องเค้ก พร้อมบอกว่าตอนนี้มีของที่ตู้ไหน" },
      { property: "og:title", content: "เมนูเค้ก — บ้านกล่องเค้ก" },
      { property: "og:description", content: "เมนูเค้กทั้งหมด พร้อมบอกว่าตอนนี้มีของที่ตู้ไหน" },
    ],
  }),
  component: CakesPage,
});

const PAGE_SIZE = 12;
const SEARCH_DELAY_MS = 300;

const sortOptions = {
  newest: { sortBy: "created_at", sortOrder: "desc", label: "ใหม่ล่าสุด" },
  best: { sortBy: "sales_count", sortOrder: "desc", label: "ขายดี" },
  price_asc: { sortBy: "price", sortOrder: "asc", label: "ราคาต่ำไปสูง" },
  price_desc: { sortBy: "price", sortOrder: "desc", label: "ราคาสูงไปต่ำ" },
} as const;

type SortKey = keyof typeof sortOptions;

const compareBy: Record<SortKey, (a: Cake, b: Cake) => number> = {
  newest: (a, b) => b.productId - a.productId,
  best: (a, b) => (b.salesCount ?? 0) - (a.salesCount ?? 0),
  price_asc: (a, b) => a.price - b.price,
  price_desc: (a, b) => b.price - a.price,
};

/** ตัวกรองอยู่ใน URL เพื่อให้กดย้อนกลับจากหน้าเค้กแล้วเจอรายการเดิม */
function readUrlState() {
  const params = new URLSearchParams(window.location.search);
  const sort = params.get("sort");
  const page = Math.floor(Number(params.get("page")));
  return {
    search: params.get("q") ?? "",
    sort: (sort && Object.hasOwn(sortOptions, sort) ? sort : "newest") as SortKey,
    page: page > 0 ? page : 1,
    inStock: params.get("stock") === "1",
  };
}

function CakesPage() {
  const [initial] = useState(readUrlState);
  const [query, setQuery] = useState(initial.search);
  const [search, setSearch] = useState(initial.search);
  const [sortKey, setSortKey] = useState(initial.sort);
  const [page, setPage] = useState(initial.page);
  const [inStockOnly, setInStockOnly] = useState(initial.inStock);

  const stock = useStock();
  const { sortBy, sortOrder } = sortOptions[sortKey];
  const products = useProducts({ page, limit: PAGE_SIZE, search, sortBy, sortOrder });

  // รายการที่มีของมาจากสต็อกในตู้โดยตรง จึงไม่ต้องแบ่งหน้า
  const stockedCakes = useMemo(() => {
    const term = search.toLowerCase();
    return productsToCakes([...stock.byProduct.values()].map((entry) => entry.product))
      .filter((cake) => cake.name.toLowerCase().includes(term))
      .sort(compareBy[sortKey]);
  }, [stock.byProduct, search, sortKey]);

  const cakes = inStockOnly ? stockedCakes : products.cakes;
  const loading = inStockOnly ? stock.loading : products.loading;
  const failed = inStockOnly
    ? stock.error || (!stock.loading && !stock.complete)
    : products.error != null;
  const total = inStockOnly ? cakes.length : (products.meta?.total ?? 0);
  const totalPages = inStockOnly ? 1 : Math.max(products.meta?.totalPages ?? 1, 1);

  useEffect(() => {
    const timer = window.setTimeout(() => {
      const next = query.trim();
      if (next === search) return;
      setSearch(next);
      setPage(1);
    }, SEARCH_DELAY_MS);
    return () => window.clearTimeout(timer);
  }, [query, search]);

  useEffect(() => {
    if (products.meta && page > totalPages && !inStockOnly) setPage(totalPages);
  }, [products.meta, page, totalPages, inStockOnly]);

  useEffect(() => {
    const params = new URLSearchParams();
    if (search) params.set("q", search);
    if (sortKey !== "newest") params.set("sort", sortKey);
    if (inStockOnly) params.set("stock", "1");
    else if (page > 1) params.set("page", String(page));
    const suffix = params.toString();
    window.history.replaceState(
      window.history.state,
      "",
      suffix ? `${window.location.pathname}?${suffix}` : window.location.pathname,
    );
  }, [page, search, sortKey, inStockOnly]);

  function clearFilters() {
    setQuery("");
    setSearch("");
    setInStockOnly(false);
    setPage(1);
  }

  function goToPage(next: number) {
    setPage(next);
    window.scrollTo({ top: 0 });
  }

  return (
    <>
      <SiteHeader />
      <section className="wrap pt-12">
        <h1 className="text-3xl sm:text-[2.75rem]">เมนูเค้ก</h1>

        <div className="mt-6 flex flex-col gap-3 md:flex-row md:items-center">
          <label className="relative block md:w-80">
            <span className="sr-only">ค้นหาเค้ก</span>
            <Search
              className="pointer-events-none absolute top-1/2 left-4 size-5 -translate-y-1/2 text-muted-foreground"
              aria-hidden
            />
            <input
              type="search"
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="ค้นหา เช่น ช็อกโกแลต"
              className="field w-full pr-4 pl-12 placeholder:text-muted-foreground"
            />
          </label>
          <div className="flex items-center gap-3 md:flex-1 md:justify-between">
            <button
              type="button"
              aria-pressed={inStockOnly}
              onClick={() => {
                setInStockOnly((value) => !value);
                setPage(1);
              }}
              className="chip min-h-12"
            >
              มีของตอนนี้
            </button>
            <label className="min-w-0 flex-1 md:flex-none">
              <span className="sr-only">เรียงตาม</span>
              <select
                value={sortKey}
                onChange={(event) => {
                  setSortKey(event.target.value as SortKey);
                  setPage(1);
                }}
                className="field w-full px-3 font-semibold"
              >
                {Object.entries(sortOptions).map(([key, option]) => (
                  <option key={key} value={key}>
                    {option.label}
                  </option>
                ))}
              </select>
            </label>
          </div>
        </div>

        <p className="mt-5 mb-5 text-muted-foreground" aria-live="polite">
          {total > 0 ? `${total} เมนู` : "\u00a0"}
        </p>

        {loading && cakes.length === 0 ? (
          <CakeGridSkeleton count={PAGE_SIZE} />
        ) : cakes.length > 0 ? (
          <CakeGrid>
            {cakes.map((cake) => (
              <CakeCard
                key={cake.id}
                cake={cake}
                machineCount={
                  stock.byProduct.get(cake.id)?.places.length ?? (stock.complete ? 0 : undefined)
                }
              />
            ))}
          </CakeGrid>
        ) : failed ? (
          <StatusMessage title="โหลดเมนูไม่สำเร็จ" body="ตรวจสัญญาณอินเทอร์เน็ต แล้วลองอีกครั้ง">
            <button
              type="button"
              onClick={inStockOnly ? stock.reload : products.reload}
              className="btn btn-primary"
            >
              ลองอีกครั้ง
            </button>
          </StatusMessage>
        ) : (
          <StatusMessage
            title={search ? `ไม่พบเค้กที่ตรงกับ “${search}”` : "ตอนนี้เค้กหมดทุกตู้"}
            body={search ? "ลองใช้คำที่สั้นลง หรือดูเมนูทั้งหมด" : "ดูเมนูทั้งหมดไว้ก่อนได้"}
          >
            <button type="button" onClick={clearFilters} className="btn btn-primary">
              ดูทุกเมนู
            </button>
          </StatusMessage>
        )}

        {totalPages > 1 && (
          <nav className="mt-12 flex items-center justify-center gap-4" aria-label="เปลี่ยนหน้า">
            <button
              type="button"
              onClick={() => goToPage(page - 1)}
              disabled={page <= 1 || loading}
              className="btn btn-soft"
            >
              <ChevronLeft className="size-5" aria-hidden /> ก่อนหน้า
            </button>
            <span className="font-semibold tabular-nums">
              {page} / {totalPages}
            </span>
            <button
              type="button"
              onClick={() => goToPage(page + 1)}
              disabled={page >= totalPages || loading}
              className="btn btn-soft"
            >
              ถัดไป <ChevronRight className="size-5" aria-hidden />
            </button>
          </nav>
        )}
      </section>
      <CustomCakeBand />
      <SiteFooter />
    </>
  );
}
