import { createFileRoute, Link, notFound, useCanGoBack, useRouter } from "@tanstack/react-router";
import { ArrowLeft, ChevronRight, Snowflake } from "lucide-react";
import { CakeCard, CakeGrid } from "@/components/CakeCard";
import { CakeImage } from "@/components/CakeImage";
import { ContactLinks } from "@/components/ContactLinks";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { useProducts } from "@/hooks/useProducts";
import { useStock } from "@/hooks/useStock";
import { fetchProductById } from "@/lib/api/client";
import { knownLocation } from "@/lib/machines";
import { findCakeById, productToCake } from "@/lib/products";

export const Route = createFileRoute("/cakes/$id")({
  loader: async ({ params }) => {
    const productId = Number.parseInt(params.id, 10);
    if (Number.isNaN(productId)) throw notFound();
    try {
      const product = await fetchProductById(productId);
      return { cake: productToCake(product) };
    } catch {
      throw notFound();
    }
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.cake.name} — บ้านกล่องเค้ก` },
          { name: "description", content: loaderData.cake.description || loaderData.cake.tagline },
          { property: "og:title", content: `${loaderData.cake.name} — บ้านกล่องเค้ก` },
          {
            property: "og:description",
            content: loaderData.cake.description || loaderData.cake.tagline,
          },
        ]
      : [],
  }),
  component: CakeDetail,
  notFoundComponent: () => (
    <>
      <SiteHeader />
      <div className="wrap py-20">
        <StatusMessage title="ไม่พบเค้กนี้" body="เมนูอาจถูกถอดออกแล้ว ลองดูเมนูอื่นที่มีตอนนี้">
          <Link to="/cakes" className="btn btn-primary">
            ดูเมนูเค้ก
          </Link>
        </StatusMessage>
      </div>
      <SiteFooter />
    </>
  ),
});

const backClass =
  "inline-flex min-h-11 cursor-pointer items-center gap-2 font-semibold hover:underline";

function CakeDetail() {
  const router = useRouter();
  const canGoBack = useCanGoBack();
  const { cake: loaderCake } = Route.useLoaderData();
  const { cakes: liveCakes } = useProducts({ limit: 100 });
  const { byProduct, complete, loading } = useStock();
  const cake = findCakeById(liveCakes, loaderCake.id) ?? loaderCake;

  const countFor = (id: string) => byProduct.get(id)?.places.length ?? (complete ? 0 : undefined);
  // เมนูที่ซื้อได้ตอนนี้ขึ้นก่อน
  const others = liveCakes
    .filter((item) => item.id !== cake.id)
    .sort((a, b) => (countFor(b.id) ?? 0) - (countFor(a.id) ?? 0))
    .slice(0, 4);

  return (
    <>
      <SiteHeader />
      <article className="wrap pt-10">
        {canGoBack ? (
          // ย้อนตามประวัติ เพื่อให้ตัวกรองในหน้าเมนูยังอยู่
          <button type="button" onClick={() => router.history.back()} className={backClass}>
            <ArrowLeft className="size-4" aria-hidden /> กลับ
          </button>
        ) : (
          <Link to="/cakes" className={backClass}>
            <ArrowLeft className="size-4" aria-hidden /> เมนูเค้ก
          </Link>
        )}

        <div className="mt-3 grid gap-8 md:grid-cols-2 lg:gap-16">
          <CakeImage
            src={cake.image}
            name={cake.name}
            eager
            className="aspect-[5/4] self-start rounded-2xl md:aspect-square"
          />

          <div className="min-w-0">
            <h1 className="text-3xl lg:text-[2.75rem]">{cake.name}</h1>
            <p className="mt-2 text-2xl font-bold">฿{cake.price}</p>
            {cake.description && <p className="mt-4 max-w-prose text-lg">{cake.description}</p>}

            <section className="mt-8">
              <h2 className="text-xl">ซื้อได้ที่ตู้ไหน</h2>
              <Availability
                places={byProduct.get(cake.id)?.places ?? []}
                loading={loading}
                complete={complete}
              />
            </section>

            <p className="mt-6 flex gap-3 text-muted-foreground">
              <Snowflake className="mt-1 size-5 shrink-0" aria-hidden />
              {cake.storage}
            </p>
          </div>
        </div>

        {others.length > 0 && (
          <section className="mt-20">
            <h2 className="mb-7 text-2xl sm:text-3xl">เค้กอื่นๆ</h2>
            <CakeGrid>
              {others.map((item) => (
                <CakeCard key={item.id} cake={item} machineCount={countFor(item.id)} />
              ))}
            </CakeGrid>
          </section>
        )}
      </article>
      <SiteFooter />
    </>
  );
}

function Availability({
  places,
  loading,
  complete,
}: {
  places: NonNullable<ReturnType<ReturnType<typeof useStock>["byProduct"]["get"]>>["places"];
  loading: boolean;
  complete: boolean;
}) {
  if (places.length > 0) {
    return (
      <>
        <ul className="mt-3 space-y-2">
          {places.map(({ machine, uuid, quantity }) => (
            <li key={uuid}>
              <Link
                to="/locations/$machineUuid"
                params={{ machineUuid: uuid }}
                className="flex min-h-16 items-center gap-4 rounded-xl border-[1.5px] border-border px-4 py-3 hover:border-lace-deep"
              >
                <span className="min-w-0 flex-1">
                  <span className="block font-semibold">{machine.name}</span>
                  <span className="block truncate text-muted-foreground">
                    {knownLocation(machine.location) ?? "ยังไม่ระบุที่ตั้ง"}
                  </span>
                </span>
                <span className="shrink-0 font-semibold text-success">เหลือ {quantity} ชิ้น</span>
                <ChevronRight className="size-5 shrink-0" aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
        <p className="mt-3 text-muted-foreground">ไปที่ตู้ แล้วสแกน QR เพื่อเลือกและจ่ายเงินบนมือถือ</p>
      </>
    );
  }

  if (loading) return <div className="skeleton mt-3 h-16" role="status" aria-label="กำลังเช็กสต็อก" />;

  return (
    <div className="mt-3 rounded-xl bg-secondary p-5">
      <p className="font-semibold">{complete ? "ตอนนี้หมดทุกตู้" : "เช็กสต็อกไม่สำเร็จ"}</p>
      <p className="mt-1 text-muted-foreground">
        {complete ? "ดูเมนูอื่นที่มีของ หรือถามเราว่าจะเติมเมื่อไร" : "ดูของในแต่ละตู้ได้ที่หน้าตู้ทั้งหมด"}
      </p>
      <div className="mt-4 flex flex-wrap gap-x-6 gap-y-1">
        {complete ? (
          <ContactLinks className="text-link inline-flex min-h-11 items-center gap-2" />
        ) : (
          <Link to="/locations" className="text-link inline-flex min-h-11 items-center">
            ดูตู้ทั้งหมด
          </Link>
        )}
      </div>
    </div>
  );
}
