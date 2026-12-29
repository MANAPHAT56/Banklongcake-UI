import { ContactLinks } from "@/components/ContactLinks";

const around = (count: number, radius: number) =>
  Array.from({ length: count }, (_, index) => {
    const angle = (index / count) * Math.PI * 2;
    return { x: 120 + Math.cos(angle) * radius, y: 120 + Math.sin(angle) * radius };
  });

/** ชวนลูกค้าทักมาออกแบบหน้าเค้กของตัวเอง */
export function CustomCakeBand() {
  return (
    <section id="custom-cake" className="mt-20 bg-lace">
      <div className="wrap grid items-center gap-6 py-10 md:grid-cols-[1fr_auto] md:gap-16 md:py-12">
        <div>
          <h2 className="text-2xl sm:text-4xl">ออกแบบหน้าเค้กเองได้</h2>
          <p className="mt-2 max-w-lg text-lg">
            อยากได้ข้อความ สี หรือลายแบบไหน ทักมาคุยกับเรา แล้วออกแบบหน้าเค้กของคุณด้วยกัน
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <ContactLinks className="btn bg-white hover:bg-secondary" />
          </div>
        </div>
        <CakeTop className="mx-auto w-56 md:w-64" />
      </div>
    </section>
  );
}

/** หน้าเค้กมองจากด้านบน วางบนลูกไม้แบบเดียวกับโลโก้ */
function CakeTop({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 240 240" className={className} aria-hidden focusable="false">
      <g fill="#fff">
        <circle cx="120" cy="120" r="104" />
        {around(24, 104).map(({ x, y }) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="14" />
        ))}
      </g>
      <g fill="#ffcbd4">
        {around(24, 106).map(({ x, y }) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="3.5" />
        ))}
      </g>
      <circle cx="120" cy="120" r="88" fill="#fff3dc" />
      <circle cx="120" cy="120" r="82" fill="#f58fa3" />
      <g fill="#fffaf4">
        {around(20, 74).map(({ x, y }) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="9.5" />
        ))}
      </g>
      <g fill="#c5161d">
        {around(5, 74).map(({ x, y }) => (
          <circle key={`${x}-${y}`} cx={x} cy={y} r="7" />
        ))}
      </g>
      <g
        fill="#fff"
        textAnchor="middle"
        style={{ fontFamily: "var(--font-display)", fontWeight: 500 }}
      >
        <text x="120" y="115" fontSize="22">
          ข้อความ
        </text>
        <text x="120" y="143" fontSize="22">
          ของคุณ
        </text>
      </g>
    </svg>
  );
}
