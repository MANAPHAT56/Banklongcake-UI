import { createFileRoute, Link } from "@tanstack/react-router";
import mascot from "@/assets/mascot-640.png";
import { ContactLinks } from "@/components/ContactLinks";
import { CustomCakeBand } from "@/components/CustomCakeBand";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";

export const Route = createFileRoute("/about")({
  head: () => ({
    meta: [
      { title: "เกี่ยวกับเรา — บ้านกล่องเค้ก" },
      {
        name: "description",
        content: "เค้กสดใหม่จากวัตถุดิบดี ซื้อได้ที่ตู้ตลอด 24 ชั่วโมง และออกแบบหน้าเค้กเองได้",
      },
      { property: "og:title", content: "เกี่ยวกับเรา — บ้านกล่องเค้ก" },
      { property: "og:description", content: "จากตู้สีชมพูตู้เดียว สู่เครือข่าย บ้านกล่องเค้ก" },
    ],
  }),
  component: AboutPage,
});

const values = [
  { title: "ทำด้วยมือ", body: "ทีมเบเกอรีแต่งหน้าเค้กทุกชิ้นด้วยมือ ไม่ใช่สายพาน" },
  { title: "สดใหม่", body: "เค้กสดใหม่ พร้อมให้หยิบจากตู้ได้ทุกเวลา" },
  { title: "วัตถุดิบดี", body: "เราเลือกวัตถุดิบที่ดีและสดใหม่มาทำเค้ก" },
];

function AboutPage() {
  return (
    <>
      <SiteHeader />
      <section className="wrap grid items-center gap-8 pt-12 md:grid-cols-2 md:gap-16 md:pt-16">
        <div className="md:order-2">
          <h1 className="text-3xl sm:text-[2.75rem]">ขนมไม่ควรมีเวลาปิด</h1>
          <div className="mt-5 max-w-prose space-y-4 text-lg">
            <p>บ้านกล่องเค้กเริ่มจากตู้สีชมพูตู้เดียว สำหรับคนที่อยากกินของหวานตอนตีสอง</p>
            <p>วันนี้เรายังตั้งใจทำเค้กสดใหม่เหมือนเดิม แค่หาเจอง่ายขึ้น</p>
          </div>
        </div>
        <div className="mx-auto w-full max-w-md rounded-full bg-lace">
          <img src={mascot} alt="หมีมาสคอตของบ้านกล่องเค้กถือเค้กสตรอว์เบอร์รี" width={640} height={640} />
        </div>
      </section>

      <section className="wrap mt-20">
        <dl className="grid gap-8 border-y border-border py-10 md:grid-cols-3">
          {values.map((value) => (
            <div key={value.title}>
              <dt className="font-display text-xl font-medium">{value.title}</dt>
              <dd className="mt-1 text-muted-foreground">{value.body}</dd>
            </div>
          ))}
        </dl>
      </section>

      <CustomCakeBand />

      <section className="wrap mt-16">
        <h2 className="text-2xl sm:text-3xl">แวะมาที่ตู้ หรือทักหาเรา</h2>
        <div className="mt-5 flex flex-wrap gap-3">
          <Link to="/locations" className="btn btn-primary">
            ดูตู้ทั้งหมด
          </Link>
          <ContactLinks />
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
