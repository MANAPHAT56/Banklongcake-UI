import { createFileRoute, Link, notFound } from "@tanstack/react-router";
import { ArrowLeft, MapPin, Navigation, RefreshCw } from "lucide-react";
import { Cabinet } from "@/components/Cabinet";
import { HowToBuy } from "@/components/HowToBuy";
import { machineSummary } from "@/components/MachineCard";
import { SiteFooter } from "@/components/SiteFooter";
import { SiteHeader } from "@/components/SiteHeader";
import { StatusMessage } from "@/components/StatusMessage";
import { useMachineSlots } from "@/hooks/useMachineSlots";
import { useStock } from "@/hooks/useStock";
import { fetchMachineSlots } from "@/lib/api/client";
import { knownLocation, mapsUrl } from "@/lib/machines";

export const Route = createFileRoute("/locations/$machineUuid")({
  loader: async ({ params }) => {
    const machineUuid = params.machineUuid?.trim();
    if (!machineUuid) throw notFound();

    const slotsData = await fetchMachineSlots(machineUuid).catch((error: { status?: number }) => {
      if (error.status === 400 || error.status === 404) throw notFound();
      throw error;
    });
    if (!slotsData?.machine?.machine_uuid) throw notFound();

    return { slotsData };
  },
  head: ({ loaderData }) => ({
    meta: loaderData
      ? [
          { title: `${loaderData.slotsData.machine.name} — สต็อกตู้ บ้านกล่องเค้ก` },
          {
            name: "description",
            content: `ดูสินค้าและสต็อกในตู้ ${loaderData.slotsData.machine.name} · ${loaderData.slotsData.machine.location}`,
          },
        ]
      : [],
  }),
  component: MachineDetailPage,
  notFoundComponent: () => (
    <>
      <SiteHeader />
      <div className="wrap py-20">
        <StatusMessage title="ไม่พบตู้นี้" body="ตู้อาจถูกย้ายหรือปิดไปแล้ว">
          <Link to="/locations" className="btn btn-primary">
            ดูตู้ทั้งหมด
          </Link>
        </StatusMessage>
      </div>
      <SiteFooter />
    </>
  ),
});

function MachineDetailPage() {
  const { machineUuid } = Route.useParams();
  const { slotsData } = Route.useLoaderData();
  const { data, error, reload } = useMachineSlots(machineUuid);
  const { stocks } = useStock();

  const { machine, slots } = data ?? slotsData;
  const open = machine.is_online && machine.status === "ACTIVE";
  const summary = machineSummary({ open, slots });
  const location = knownLocation(machine.location);
  // พิกัดมีเฉพาะในรายการตู้
  const directions = mapsUrl(stocks.find((item) => item.uuid === machineUuid)?.machine ?? machine);

  return (
    <>
      <SiteHeader />
      <section className="wrap pt-10">
        <Link
          to="/locations"
          className="inline-flex min-h-11 items-center gap-2 font-semibold hover:underline"
        >
          <ArrowLeft className="size-4" aria-hidden /> ตู้ทั้งหมด
        </Link>

        <div className="mt-3 grid gap-10 lg:grid-cols-[1fr_minmax(0,38rem)] lg:gap-16">
          <div className="min-w-0">
            <h1 className="text-3xl sm:text-[2.75rem]">{machine.name}</h1>
            <p
              className={`mt-1 text-lg font-semibold ${summary.good ? "text-success" : "text-muted-foreground"}`}
            >
              {summary.text}
            </p>
            <p className="mt-3 flex items-start gap-2 text-lg">
              <MapPin className="mt-1 size-5 shrink-0" aria-hidden />
              {location ?? "ยังไม่ระบุที่ตั้ง"}
            </p>
            {directions && (
              <a
                href={directions}
                target="_blank"
                rel="noreferrer"
                className="btn btn-primary mt-5 w-full sm:w-auto"
              >
                <Navigation className="size-5" aria-hidden /> เปิดแผนที่นำทาง
              </a>
            )}

            <div className="mt-10 hidden lg:block">
              <h2 className="mb-5 text-xl">ซื้ออย่างไร</h2>
              <HowToBuy stacked />
            </div>
          </div>

          <div className="min-w-0 px-2 sm:px-3">
            {error && (
              <p
                className="mb-4 flex flex-wrap items-center gap-x-4 rounded-lg bg-secondary px-4 py-2"
                role="alert"
              >
                อัปเดตของในตู้ไม่สำเร็จ จำนวนที่เห็นอาจไม่ใช่ล่าสุด
                <button
                  type="button"
                  onClick={reload}
                  className="text-link inline-flex min-h-11 items-center gap-2"
                >
                  <RefreshCw className="size-4" aria-hidden /> ลองอีกครั้ง
                </button>
              </p>
            )}
            <Cabinet name="เค้กในตู้นี้" slots={slots} open={open} showNames />
          </div>

          <div className="lg:hidden">
            <h2 className="mb-5 text-xl">ซื้ออย่างไร</h2>
            <HowToBuy stacked />
          </div>
        </div>
      </section>
      <SiteFooter />
    </>
  );
}
