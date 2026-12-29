import { useEffect, useState } from "react";
import { CakeArt, flavourTint } from "@/components/CakeArt";
import { cn } from "@/lib/utils";

type Props = {
  src: string;
  /** ชื่อสินค้า ใช้เป็น alt และใช้เลือกภาพวาดเมื่อไม่มีรูปถ่าย */
  name: string;
  className?: string;
  eager?: boolean;
};

export function CakeImage({ src, name, className, eager }: Props) {
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    setFailed(false);
  }, [src]);

  const trimmed = src?.trim() ?? "";

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor: flavourTint(name) }}
    >
      {trimmed && !failed ? (
        <img
          src={trimmed}
          alt={name}
          className="absolute inset-0 size-full object-cover"
          onError={() => setFailed(true)}
          loading={eager ? "eager" : "lazy"}
          draggable={false}
        />
      ) : (
        <CakeArt name={name} className="absolute inset-0 size-full p-[6%]" />
      )}
    </div>
  );
}
