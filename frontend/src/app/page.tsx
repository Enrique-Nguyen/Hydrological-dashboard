"use client";

import { useState, useEffect } from "react";
import dynamic from "next/dynamic";
import StationChart from "@/components/StationChart";
import DataTable from "@/components/DataTable";

// react-leaflet needs browser APIs → disable SSR
const StationMap = dynamic(() => import("@/components/StationMap"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center text-gray-400">
      Đang tải bản đồ…
    </div>
  ),
});

// ── Types ────────────────────────────────────────────────────────────────
export interface Station {
  station_id: string;
  latitude: number;
  longitude: number;
}

export interface DataRow {
  timestamp: string;
  salinity: number;
  water_level: number;
}

const API_BASE = "http://localhost:8000";

// ── Page ─────────────────────────────────────────────────────────────────
export default function DashboardPage() {
  const [stations, setStations] = useState<Station[]>([]);
  const [selectedStation, setSelectedStation] = useState<string | null>(null);
  const [data, setData] = useState<DataRow[]>([]);
  const [loading, setLoading] = useState(false);

  // Fetch station list on mount
  useEffect(() => {
    fetch(`${API_BASE}/api/stations`)
      .then((r) => r.json())
      .then(setStations)
      .catch(console.error);
  }, []);

  // Fetch time-series when a station is selected
  useEffect(() => {
    if (!selectedStation) return;
    setLoading(true);
    fetch(`${API_BASE}/api/data/${selectedStation}`)
      .then((r) => r.json())
      .then((rows: DataRow[]) => {
        setData(rows);
        setLoading(false);
      })
      .catch((err) => {
        console.error(err);
        setLoading(false);
      });
  }, [selectedStation]);

  return (
    <main className="mx-auto flex min-h-screen max-w-[1600px] flex-col gap-4 p-4">
      {/* Header */}
      <h1 className="text-2xl font-bold tracking-tight">
        🌊 Bảng Điều Khiển Độ Mặn &amp; Mực Nước
      </h1>

      {/* Top row: Map + Chart */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        {/* Section 1 – Map */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <h2 className="border-b border-gray-100 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-600">
            Bản Đồ Trạm
          </h2>
          <div className="h-[420px]">
            <StationMap
              stations={stations}
              selectedStation={selectedStation}
              onSelect={setSelectedStation}
            />
          </div>
        </section>

        {/* Section 2 – Charts */}
        <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
          <h2 className="border-b border-gray-100 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-600">
            Biểu Đồ Chuỗi Thời Gian
            {selectedStation && (
              <span className="ml-2 text-blue-600">— {selectedStation}</span>
            )}
          </h2>
          <div className="h-[420px] p-4">
            {!selectedStation ? (
              <div className="flex h-full items-center justify-center text-gray-400">
                Chọn một trạm trên bản đồ để xem biểu đồ
              </div>
            ) : loading ? (
              <div className="flex h-full items-center justify-center text-gray-400">
                Đang tải dữ liệu…
              </div>
            ) : (
              <StationChart data={data} />
            )}
          </div>
        </section>
      </div>

      {/* Section 3 – Data Table */}
      <section className="overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm">
        <h2 className="border-b border-gray-100 bg-gray-50 px-4 py-2 text-sm font-semibold text-gray-600">
          Bảng Dữ Liệu
          {selectedStation && (
            <span className="ml-2 text-blue-600">— {selectedStation}</span>
          )}
        </h2>
        {!selectedStation ? (
          <p className="p-6 text-center text-gray-400">
            Chọn một trạm để xem dữ liệu
          </p>
        ) : loading ? (
          <p className="p-6 text-center text-gray-400">Đang tải…</p>
        ) : (
          <DataTable data={data} />
        )}
      </section>
    </main>
  );
}
