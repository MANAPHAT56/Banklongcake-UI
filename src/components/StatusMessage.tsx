/** ใช้ทั้งตอนโหลดไม่สำเร็จและตอนไม่มีข้อมูล: บอกว่าเกิดอะไร แล้วให้ทางไปต่อ */
export function StatusMessage({
  title,
  body,
  children,
}: {
  title: string;
  body?: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="rounded-2xl bg-secondary px-6 py-10 text-center" role="status">
      <p className="font-display text-xl font-medium">{title}</p>
      {body && <p className="mx-auto mt-1 max-w-md text-muted-foreground">{body}</p>}
      {children && <div className="mt-5 flex flex-wrap justify-center gap-3">{children}</div>}
    </div>
  );
}
