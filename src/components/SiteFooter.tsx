import { Link } from "@tanstack/react-router";
import { ContactLinks } from "@/components/ContactLinks";

export function SiteFooter() {
  return (
    <footer className="mt-24 bg-secondary pb-20 md:pb-0">
      <div className="wrap flex flex-col gap-8 py-12 md:flex-row md:items-start md:justify-between">
        <div>
          <p className="font-display text-xl font-medium">บ้านกล่องเค้ก</p>
          <p className="mt-1 text-muted-foreground">เค้กสดในตู้ เปิด 24 ชั่วโมง</p>
          <div className="mt-5 flex flex-wrap gap-x-6 gap-y-3">
            <ContactLinks className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline" />
          </div>
        </div>
        <nav className="flex flex-wrap gap-x-7 gap-y-1 font-semibold" aria-label="ลิงก์ท้ายหน้า">
          <Link to="/cakes" className="flex min-h-11 items-center hover:underline">
            เมนูเค้ก
          </Link>
          <Link to="/locations" className="flex min-h-11 items-center hover:underline">
            ตู้ทั้งหมด
          </Link>
          <Link to="/" hash="faq" className="flex min-h-11 items-center hover:underline">
            คำถามที่พบบ่อย
          </Link>
          <Link to="/about" className="flex min-h-11 items-center hover:underline">
            เกี่ยวกับเรา
          </Link>
        </nav>
      </div>
      <p className="wrap pb-8 text-sm text-muted-foreground">
        © {new Date().getFullYear()} บ้านกล่องเค้ก สงวนลิขสิทธิ์
      </p>
    </footer>
  );
}
