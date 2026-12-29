const steps = [
  { title: "สแกน QR ที่หน้าตู้", body: "ใช้กล้องมือถือ ไม่ต้องโหลดแอปหรือสมัครสมาชิก" },
  { title: "เลือกเค้ก แล้วจ่ายด้วยพร้อมเพย์", body: "เลือกและจ่ายบนมือถือของคุณ ตอนยืนอยู่หน้าตู้" },
  { title: "ช่องเปิด หยิบเค้กได้เลย", body: "เงินเข้าแล้วช่องจะเปิดเอง" },
];

export function HowToBuy({ stacked = false }: { stacked?: boolean }) {
  return (
    <ol className={stacked ? "space-y-4" : "grid gap-6 md:grid-cols-3 md:gap-10"}>
      {steps.map((step, index) => (
        <li key={step.title} className="flex gap-4">
          <span
            className="grid size-10 shrink-0 place-items-center rounded-full bg-lace text-lg font-bold"
            aria-hidden
          >
            {index + 1}
          </span>
          <div>
            <p className="font-display text-lg leading-snug font-medium">{step.title}</p>
            <p className="mt-1 text-muted-foreground">{step.body}</p>
          </div>
        </li>
      ))}
    </ol>
  );
}
