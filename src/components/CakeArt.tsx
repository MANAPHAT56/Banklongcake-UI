import type { ReactElement } from "react";

/**
 * ภาพวาดเค้กสำหรับสินค้าที่ยังไม่มีรูปถ่าย
 * เลือกสีและของตกแต่งจากคำในชื่อสินค้า ให้แต่ละเมนูแยกจากกันได้ด้วยตา
 */
type Topping = "cherry" | "strawberry" | "blueberry" | "citrus" | "leaf" | "dust" | "nut" | "flake";

type Flavour = {
  match: RegExp;
  tint: string;
  sponge: string;
  cream: string;
  icing: string;
  topping: Topping;
  toppingColor?: string;
};

const FLAVOURS: Flavour[] = [
  {
    match: /เรดเวลเวต|red velvet/i,
    tint: "#fbe0e0",
    sponge: "#a8242b",
    cream: "#fff6ee",
    icing: "#fffaf4",
    topping: "dust",
    toppingColor: "#a8242b",
  },
  {
    match: /ช็อก|โกโก้|บราวนี่|choc/i,
    tint: "#f0dfd5",
    sponge: "#6d3a22",
    cream: "#9c6242",
    icing: "#43210f",
    topping: "cherry",
  },
  {
    match: /ทิรามิสุ|กาแฟ|มอคค่า|tiramisu|coffee/i,
    tint: "#f1e4d3",
    sponge: "#c1915f",
    cream: "#fff3dc",
    icing: "#7c4c2b",
    topping: "dust",
    toppingColor: "#f3dfbd",
  },
  {
    match: /มัทฉะ|ชาเขียว|matcha/i,
    tint: "#e4eed6",
    sponge: "#8dab54",
    cream: "#fbfbee",
    icing: "#6f8f3c",
    topping: "leaf",
  },
  {
    match: /บลูเบอร์รี|blueberry/i,
    tint: "#e4e3f5",
    sponge: "#f2d9a6",
    cream: "#fdf8ff",
    icing: "#7b6fb8",
    topping: "blueberry",
  },
  {
    match: /ส้ม|ออเรนจ์|orange/i,
    tint: "#ffe8cf",
    sponge: "#f3bd6b",
    cream: "#fff6e3",
    icing: "#f39a3d",
    topping: "citrus",
    toppingColor: "#f08a24",
  },
  {
    match: /เลมอน|มะนาว|lemon/i,
    tint: "#fdf3c4",
    sponge: "#f3d988",
    cream: "#fffbe6",
    icing: "#f7df5e",
    topping: "citrus",
    toppingColor: "#ecc62e",
  },
  {
    match: /มะม่วง|mango/i,
    tint: "#ffeec4",
    sponge: "#f4d58a",
    cream: "#fff9e8",
    icing: "#f7b733",
    topping: "leaf",
  },
  {
    match: /แครอท|carrot/i,
    tint: "#fbe6d3",
    sponge: "#c8803f",
    cream: "#fff6e6",
    icing: "#fff3df",
    topping: "nut",
  },
  {
    match: /มะพร้าว|กะทิ|coconut/i,
    tint: "#e3f0ea",
    sponge: "#f0dfb8",
    cream: "#ffffff",
    icing: "#fffef8",
    topping: "flake",
  },
  {
    match: /สตรอว์เบอร์รี|สตรอเบอร์รี|strawberry/i,
    tint: "#ffdfe5",
    sponge: "#f3d7a4",
    cream: "#fff8f2",
    icing: "#f58fa3",
    topping: "strawberry",
  },
  {
    match: /วานิลลา|vanilla|นมสด/i,
    tint: "#faf0d8",
    sponge: "#efd08a",
    cream: "#fffdf5",
    icing: "#fff7e2",
    topping: "cherry",
  },
];

const DEFAULT_FLAVOUR: Flavour = {
  match: /.^/,
  tint: "#ffe6ea",
  sponge: "#efd08a",
  cream: "#fff8f2",
  icing: "#f9b4c1",
  topping: "cherry",
};

function flavourOf(name: string) {
  return FLAVOURS.find((flavour) => flavour.match.test(name)) ?? DEFAULT_FLAVOUR;
}

/** สีพื้นหลังประจำรส ใช้กับกรอบรูปและจุดสรุปของในตู้ */
export function flavourTint(name: string) {
  return flavourOf(name).tint;
}

function ToppingArt({ type, color }: { type: Topping; color?: string }): ReactElement {
  switch (type) {
    case "cherry":
      return (
        <g>
          <path
            d="M101 66c1-14 7-22 17-27"
            fill="none"
            stroke="#6b3a1e"
            strokeWidth="3"
            strokeLinecap="round"
          />
          <circle cx="100" cy="74" r="13" fill="#c5161d" />
          <ellipse cx="95.500" cy="69" rx="3.500" ry="2.500" fill="#fff" opacity=".65" />
        </g>
      );
    case "strawberry":
      return (
        <g>
          {[76, 100, 124].map((x, i) => (
            <g key={x} transform={`translate(${x} ${i === 1 ? 72 : 77})`}>
              <path d="M-11-6c0-7 22-7 22 0 0 9-7 17-11 17S-11 3-11-6Z" fill="#d9222f" />
              <path d="M-9-9 0-6l9-3-5-4H-5Z" fill="#4d8a3b" />
              <g fill="#ffd9a8">
                <circle cx="-4" cy="-1" r="1" />
                <circle cx="4" cy="-1" r="1" />
                <circle cx="0" cy="4" r="1" />
              </g>
            </g>
          ))}
        </g>
      );
    case "blueberry":
      return (
        <g>
          {[
            [78, 80],
            [92, 74],
            [107, 79],
            [121, 75],
            [100, 66],
          ].map(([x, y]) => (
            <g key={`${x}-${y}`}>
              <circle cx={x} cy={y} r="8.500" fill="#3f4a8f" />
              <circle cx={x} cy={y - 3} r="2.500" fill="#2a3269" />
            </g>
          ))}
        </g>
      );
    case "citrus":
      return (
        <g transform="translate(100 68)">
          <circle r="17" fill={color} />
          <circle r="13.500" fill="#fff8df" />
          {[0, 60, 120, 180, 240, 300].map((angle) => (
            <path
              key={angle}
              d="M0-2 5-11A12 12 0 0 0-5-11Z"
              fill={color}
              transform={`rotate(${angle})`}
            />
          ))}
        </g>
      );
    case "leaf":
      return (
        <g>
          <path d="M99 80c-20 0-24-13-24-19 14-1 24 6 24 19Z" fill="#4f7d32" />
          <path d="M101 80c0-17 11-25 26-24 0 13-9 24-26 24Z" fill="#6c9c43" />
        </g>
      );
    case "dust":
      return (
        <g fill={color}>
          {[
            [72, 83],
            [84, 78],
            [95, 85],
            [104, 76],
            [114, 83],
            [127, 79],
            [88, 88],
            [120, 89],
            [136, 85],
            [64, 87],
          ].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="2.600" />
          ))}
        </g>
      );
    case "nut":
      return (
        <g fill="#a9713c">
          {[
            [76, 80, -18],
            [94, 75, 12],
            [110, 81, -8],
            [126, 78, 24],
          ].map(([x, y, r]) => (
            <rect
              key={x}
              x={x - 6}
              y={y - 4}
              width="12"
              height="8"
              rx="4"
              transform={`rotate(${r} ${x} ${y})`}
            />
          ))}
        </g>
      );
    case "flake":
      return (
        <g stroke="#d9c9a0" strokeWidth="3" strokeLinecap="round">
          {[
            [74, 82, 20],
            [86, 77, -30],
            [98, 84, 8],
            [108, 75, 40],
            [120, 82, -14],
            [130, 78, 28],
          ].map(([x, y, r]) => (
            <path key={x} d={`M${x - 5} ${y}h10`} transform={`rotate(${r} ${x} ${y})`} />
          ))}
        </g>
      );
  }
}

export function CakeArt({ name, className }: { name: string; className?: string }) {
  const { sponge, cream, icing, topping, toppingColor } = flavourOf(name);
  const isRoll = /โรล|roll/i.test(name);

  return (
    <svg viewBox="18 22 164 164" className={className} aria-hidden focusable="false">
      <ellipse cx="100" cy="153" rx="76" ry="17" fill="#fff" />
      <ellipse cx="100" cy="150" rx="60" ry="11" fill="#3a1418" opacity=".1" />
      {isRoll ? (
        <g>
          <path d="M78 76h62c22 0 22 74 0 74H78Z" fill={icing} />
          <circle cx="78" cy="113" r="37" fill={sponge} />
          <path
            d="M78 113c0-9 14-7 14 3 0 13-25 14-27-3-1-19 33-24 40 0"
            fill="none"
            stroke={cream}
            strokeWidth="8"
            strokeLinecap="round"
          />
          <g transform="translate(14 1)">
            <ToppingArt type={topping} color={toppingColor} />
          </g>
        </g>
      ) : (
        <g>
          <path d="M46 88v55c0 8 24 14 54 14s54-6 54-14V88Z" fill={sponge} />
          <path
            d="M46 112c0 8 24 14 54 14s54-6 54-14v10c0 8-24 14-54 14s-54-6-54-14Z"
            fill={cream}
          />
          <path
            d="M46 86c0-9 24-16 54-16s54 7 54 16v14c0 8-9 8-9 1 0-5-9-4-9 2v9c0 7-10 7-10 0v-5c0-6-11-5-11 1v3c0 7-11 7-11 0v-2c0-6-11-6-11 0v8c0 7-11 7-11 0v-9c0-6-10-7-10-1v2c0 7-10 6-10-1-1-6-8-7-8-1-1 6-8 3-8-5Z"
            fill={icing}
          />
          <ellipse cx="100" cy="85" rx="47" ry="11" fill="#fff" opacity=".18" />
          <ToppingArt type={topping} color={toppingColor} />
        </g>
      )}
    </svg>
  );
}
