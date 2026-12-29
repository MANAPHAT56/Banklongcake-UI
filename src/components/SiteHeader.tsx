import { Link } from "@tanstack/react-router";
import { CakeSlice, House, MapPin, Store } from "lucide-react";
import logo from "@/assets/logo-192.png";

const links = [
  { to: "/", label: "หน้าแรก", icon: House },
  { to: "/cakes", label: "เมนูเค้ก", icon: CakeSlice },
  { to: "/locations", label: "ตู้ทั้งหมด", icon: MapPin },
  { to: "/about", label: "เกี่ยวกับเรา", icon: Store },
] as const;

export function SiteHeader() {
  return (
    <>
      <header className="lace-edge sticky top-0 z-40 bg-lace">
        <div className="wrap flex h-16 items-center justify-between">
          <Link to="/" className="flex items-center gap-3 rounded-md">
            <img
              src={logo}
              alt=""
              width={44}
              height={44}
              className="size-11 rounded-full bg-white"
            />
            <span className="font-display text-xl font-medium">บ้านกล่องเค้ก</span>
          </Link>

          <nav className="hidden items-center gap-1 md:flex" aria-label="เมนูหลัก">
            {links.map((link) => (
              <Link
                key={link.to}
                to={link.to}
                activeOptions={{ exact: link.to === "/" }}
                className="flex min-h-11 items-center rounded-lg px-4 font-semibold hover:bg-white/50 data-[status=active]:bg-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* มือถือ: เมนูอยู่ใกล้นิ้วโป้งเสมอ ไม่ต้องกดเปิดก่อน */}
      <nav
        className="fixed inset-x-0 bottom-0 z-40 grid grid-cols-4 border-t border-border bg-white pb-[env(safe-area-inset-bottom)] md:hidden"
        aria-label="เมนูหลัก"
      >
        {links.map(({ to, label, icon: Icon }) => (
          <Link
            key={to}
            to={to}
            activeOptions={{ exact: to === "/" }}
            className="flex min-h-16 flex-col items-center justify-center gap-0.5 text-xs font-semibold text-muted-foreground -outline-offset-4 data-[status=active]:text-primary"
          >
            <Icon className="size-6" aria-hidden />
            {label}
          </Link>
        ))}
      </nav>
    </>
  );
}
