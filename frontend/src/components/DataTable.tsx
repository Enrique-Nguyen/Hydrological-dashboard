import type { DataRow } from "@/app/page";

interface Props {
  data: DataRow[];
}

export default function DataTable({ data }: Props) {
  // Hiển thị 50 dòng gần nhất (dữ liệu đã sắp xếp theo thời gian)
  const recent = data.slice(-50).reverse();

  if (recent.length === 0) {
    return (
      <p className="p-6 text-center text-gray-400">
        Không có dữ liệu cho trạm này
      </p>
    );
  }

  return (
    <div className="max-h-[420px] overflow-auto">
      <table className="w-full text-left text-sm">
        <thead className="sticky top-0 bg-gray-50 text-xs uppercase text-gray-500">
          <tr>
            <th className="px-4 py-3">#</th>
            <th className="px-4 py-3">Thời gian</th>
            <th className="px-4 py-3 text-right">Độ mặn (‰)</th>
            <th className="px-4 py-3 text-right">Mực nước (m)</th>
          </tr>
        </thead>
        <tbody className="divide-y divide-gray-100">
          {recent.map((row, idx) => (
            <tr key={row.timestamp + idx} className="hover:bg-blue-50/40">
              <td className="px-4 py-2 tabular-nums text-gray-400">
                {idx + 1}
              </td>
              <td className="px-4 py-2 tabular-nums">{row.timestamp}</td>
              <td className="px-4 py-2 text-right tabular-nums font-medium text-indigo-600">
                {row.salinity}
              </td>
              <td className="px-4 py-2 text-right tabular-nums font-medium text-emerald-600">
                {row.water_level}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
