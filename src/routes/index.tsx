import { createFileRoute, Link } from "@tanstack/react-router";
import { ChevronDown, RefreshCw } from "lucide-react";
import { useState } from "react";
import { Cabinet } from "@/components/Cabinet";
import { CakeCard, CakeGrid, CakeGridSkeleton } from "@/components/CakeCard";
import { ContactLinks } from "@/components/ContactLinks";
import { HowToBuy } from "@/components/HowToBuy";
import { MachineCard, machineSummary } from "@/components/MachineCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { useBestSellerProducts } from "@/hooks/useBestSellerProducts";
import { useProducts } from "@/hooks/useProducts";
import { useStock, type MachineStock } from "@/hooks/useStock";
import { countSellableMenus, knownLocation } from "@/lib/machines";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "บ้านกล่องเค้ก — เค้กสดใหม่ ตลอด 24 ชม." },
      {
        name: "description",
        content: "เช็กได้ก่อนออกจากบ้านว่าตู้บ้านกล่องเค้กตู้ไหนมีเค้กอะไร เปิด 24 ชั่วโมง",
      },
      { property: "og:title", content: "บ้านกล่องเค้ก — เค้กสดใหม่ ตลอด 24 ชม." },
      { property: "og:description", content: "เช็กได้ก่อนออกจากบ้านว่าตู้ไหนมีเค้กอะไร" },
    ],
  }),
  component: HomePage,
});

const promotions = [
  { title: "ชั่วโมงสีชมพู", body: "ทุกวัน 15:00–17:00 เมนูมินิลด 20% ที่ตู้ทุกแห่ง" },
  { title: "กล่องเพื่อนรัก", body: "ซื้อเค้กซิกเนเจอร์ 2 ชิ้น ลด ฿40" },
];

const faqs = [
  {
    q: "เค้กสดแค่ไหน",
    a: "เราอบและแต่งหน้าเค้กทุกเช้า แล้วนำไปเติมในตู้ ไม่มีเค้กค้างในตู้เกิน 24 ชั่วโมง",
  },
  {
    q: "จ่ายเงินอย่างไร",
    a: "สแกน QR ที่หน้าตู้ด้วยมือถือ เลือกเค้ก แล้วจ่ายผ่านพร้อมเพย์ในแอปธนาคาร เงินเข้าแล้วช่องจะเปิดให้หยิบเค้ก ไม่ต้องสมัครสมาชิก",
  },
  {
    q: "สั่งเค้กวันเกิดหรือเค้กงานอีเวนต์ได้ไหม",
    a: "ได้ สั่งล่วงหน้าโดยทักหาเราทาง Facebook",
  },
];

const MENU_COUNT = 8;

function HomePage() {
  const stock = useStock();
  const { stocks, byProduct, complete } = stock;
  const { cakes: bestSellers } = useBestSellerProducts(4);
  const { cakes, loading, error, reload } = useProducts({ limit: MENU_COUNT });
  const countFor = (id: string) => byProduct.get(id)?.places.length ?? (complete ? 0 : undefined);

  return (
    <>
      <SiteHeader />

      <section className="wrap grid items-center gap-10 pt-12 pb-16 md:pt-16 lg:grid-cols-[1fr_minmax(0,31rem)] lg:gap-16 lg:pb-24">
        <div>
          <h1 className="text-[2.125rem] sm:text-5xl lg:text-[3.5rem]">
            ตู้ไหนมีเค้กอะไร
            <br />
            ดูก่อนออกจากบ้าน
          </h1>
          <p className="mt-4 max-w-md text-lg text-muted-foreground">
            เค้กสดอบทุกเช้า เติมลงตู้บ้านกล่องเค้ก ซื้อได้ตลอด 24 ชั่วโมง
          </p>
          <div className="mt-7 hidden flex-wrap gap-3 lg:flex">
            <Link to="/cakes" className="btn btn-primary">
              ดูเมนูเค้ก
            </Link>
            <Link to="/locations" className="btn btn-soft">
              ดูตู้ทั้งหมด
            </Link>
          </div>
        </div>
        <LiveCabinet {...stock} />
      </section>

      <section className="bg-secondary py-14">
        <div className="wrap">
          <h2 className="mb-7 text-2xl sm:text-3xl">ซื้ออย่างไร</h2>
          <HowToBuy />
        </div>
      </section>

      {bestSellers.length > 0 && (
        <Section title="ขายดีตอนนี้">
          <CakeGrid>
            {bestSellers.map((cake) => (
              <CakeCard key={cake.id} cake={cake} machineCount={countFor(cake.id)} />
            ))}
          </CakeGrid>
        </Section>
      )}

      <Section
        title="เมนูเค้ก"
        action={
          <Link to="/cakes" className="text-link">
            ดูทุกเมนู
          </Link>
        }
      >
        {loading && cakes.length === 0 ? (
          <CakeGridSkeleton count={MENU_COUNT} />
        ) : cakes.length > 0 ? (
          <CakeGrid>
            {cakes.map((cake) => (
              <CakeCard key={cake.id} cake={cake} machineCount={countFor(cake.id)} />
            ))}
          </CakeGrid>
        ) : error ? (
          <StatusMessage title="โหลดเมนูไม่สำเร็จ" body="ตรวจสัญญาณอินเทอร์เน็ต แล้วลองอีกครั้ง">
            <button type="button" onClick={reload} className="btn btn-primary">
              ลองอีกครั้ง
            </button>
          </StatusMessage>
        ) : (
          <StatusMessage title="ยังไม่มีเมนูให้แสดง" />
        )}
      </Section>

      <section id="promotions" className="wrap mt-20 grid gap-5 md:grid-cols-2">
        {promotions.map((promotion) => (
          <div key={promotion.title} className="ribbon rounded-md px-7 py-8">
            <h2 className="text-2xl">{promotion.title}</h2>
            <p className="mt-1 text-lg">{promotion.body}</p>
          </div>
        ))}
      </section>

      {stocks.length > 0 && (
        <Section
          title="ตู้ของเรา"
          action={
            <Link to="/locations" className="text-link">
              ดูตู้ทั้งหมด
            </Link>
          }
        >
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {stocks.slice(0, 3).map((item) => (
              <MachineCard key={item.uuid} stock={item} />
            ))}
          </div>
        </Section>
      )}

      <section id="faq" className="wrap mt-20 grid gap-8 lg:grid-cols-[1fr_2fr]">
        <div>
          <h2 className="text-2xl sm:text-3xl">คำถามที่พบบ่อย</h2>
          <p className="mt-2 text-muted-foreground">ถามเรื่องอื่นได้โดยตรง</p>
          <div className="mt-4 flex flex-wrap gap-3">
            <ContactLinks />
          </div>
        </div>
        <div className="divide-y divide-border border-y border-border">
          {faqs.map((faq) => (
            <details key={faq.q} className="group">
              <summary className="flex min-h-16 cursor-pointer list-none items-center justify-between gap-4 py-3 font-display text-lg font-medium [&::-webkit-details-marker]:hidden">
                {faq.q}
                <ChevronDown
                  className="size-5 shrink-0 text-primary transition-transform group-open:rotate-180"
                  aria-hidden
                />
              </summary>
              <p className="max-w-2xl pb-5 text-muted-foreground">{faq.a}</p>
            </details>
          ))}
        </div>
      </section>

      <SiteFooter />
    </>
  );
}

/** เลือกตู้แล้วเห็นของข้างในทันที เริ่มที่ตู้ซึ่งมีเค้กให้เลือกมากที่สุด */
function LiveCabinet({ stocks, loading, error, reload }: ReturnType<typeof useStock>) {
  const [pickedUuid, setPickedUuid] = useState<string | null>(null);

  if (error) {
    return (
      <StatusMessage title="เช็กของในตู้ไม่สำเร็จ" body="ตรวจสัญญาณอินเทอร์เน็ต แล้วลองอีกครั้ง">
        <button type="button" onClick={reload} className="btn btn-primary">
          <RefreshCw className="size-4" aria-hidden /> ลองอีกครั้ง
        </button>
      </StatusMessage>
    );
  }
  if (!loading && stocks.length === 0) {
    return <StatusMessage title="ยังไม่มีตู้ในระบบ" body="กลับมาดูใหม่เร็วๆ นี้" />;
  }

  const menus = (item: MachineStock) =>
    item.open && item.slots ? countSellableMenus(item.slots) : 0;
  const fullest = stocks.reduce<MachineStock | undefined>(
    (best, item) => (!best || menus(item) > menus(best) ? item : best),
    undefined,
  );
  // รอให้รู้สต็อกครบก่อนเลือกตู้เริ่มต้น ไม่เช่นนั้นตู้จะสลับเองระหว่างโหลด
  const current =
    stocks.find((item) => item.uuid === pickedUuid) ?? (loading ? undefined : fullest);
  const location = current && knownLocation(current.machine.location);

  return (
    <div className="mx-auto w-full max-w-lg min-w-0 px-2 sm:px-3">
      {stocks.length > 1 && (
        <div
          className="mb-4 flex gap-2 overflow-x-auto p-1 [scrollbar-width:none]"
          role="group"
          aria-label="เลือกตู้"
        >
          {stocks.map((item) => (
            <button
              key={item.uuid}
              type="button"
              aria-pressed={item.uuid === current?.uuid}
              onClick={() => setPickedUuid(item.uuid)}
              className="chip"
            >
              {item.machine.name}
            </button>
          ))}
        </div>
      )}
      <Cabinet
        key={current?.uuid ?? "loading"}
        name={current?.machine.name ?? "กำลังเช็กของในตู้"}
        slots={current?.slots ?? null}
        open={current?.open}
      />
      {current && (
        <div className="mt-4 flex items-baseline justify-between gap-4">
          <p>
            <span className="font-semibold">{machineSummary(current).text}</span>
            {location && <span className="block text-muted-foreground">{location}</span>}
          </p>
          <Link
            to="/locations/$machineUuid"
            params={{ machineUuid: current.uuid }}
            className="text-link shrink-0"
          >
            ดูตู้นี้
          </Link>
        </div>
      )}
    </div>
  );
}

function Section({
  title,
  action,
  children,
}: {
  title: string;
  action?: React.ReactNode;
  children: React.ReactNode;
}) {
  return (
    <section className="wrap mt-20">
      <div className="mb-7 flex items-baseline justify-between gap-4">
        <h2 className="text-2xl sm:text-3xl">{title}</h2>
        {action}
      </div>
      {children}
    </section>
  );
}
