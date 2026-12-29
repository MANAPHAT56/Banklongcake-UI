import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Outlet, Link, createRootRouteWithContext, useRouter } from "@tanstack/react-router";
import { useEffect } from "react";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { reportLovableError } from "../lib/lovable-error-reporting";

function NotFoundComponent() {
  return (
    <>
      <SiteHeader />
      <div className="wrap py-20">
        <StatusMessage title="ไม่พบหน้านี้" body="ลิงก์อาจผิดหรือหน้านี้ถูกย้ายไปแล้ว">
          <Link to="/" className="btn btn-primary">
            กลับหน้าแรก
          </Link>
        </StatusMessage>
      </div>
      <SiteFooter />
    </>
  );
}

function ErrorComponent({ error, reset }: { error: Error; reset: () => void }) {
  console.error(error);
  const router = useRouter();
  useEffect(() => {
    reportLovableError(error, { boundary: "tanstack_root_error_component" });
  }, [error]);

  return (
    <div className="wrap py-20">
      <StatusMessage title="เปิดหน้านี้ไม่สำเร็จ" body="ตรวจสัญญาณอินเทอร์เน็ต แล้วลองอีกครั้ง">
        <button
          type="button"
          onClick={() => {
            router.invalidate();
            reset();
          }}
          className="btn btn-primary"
        >
          ลองอีกครั้ง
        </button>
        <a href="/" className="btn btn-soft">
          กลับหน้าแรก
        </a>
      </StatusMessage>
    </div>
  );
}

// 🛠️ คลีนส่วนประกอบที่เกินความจำเป็นของ SPA ออกทั้งหมดเรียบร้อยครับ
export const Route = createRootRouteWithContext<{ queryClient: QueryClient }>()({
  component: RootComponent,
  notFoundComponent: NotFoundComponent,
  errorComponent: ErrorComponent,
});

function RootComponent() {
  const { queryClient } = Route.useRouteContext();

  return (
    <QueryClientProvider client={queryClient}>
      <main className="min-h-screen flex flex-col">
        {/* หน้าเว็บย่อยๆ ทั้งหมดของ บ้านกล่องเค้ก จะมาเรนเดอร์ลงตรงนี้ */}
        <Outlet />
      </main>
    </QueryClientProvider>
  );
}
