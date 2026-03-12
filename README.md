# Bảng Điều Khiển Độ Mặn & Mực Nước

Ứng dụng web dashboard hiển thị dữ liệu quan trắc thủy văn và xâm nhập mặn tại các trạm đo thuộc khu vực Đồng bằng sông Cửu Long.

## Tổng quan

Dự án gồm hai phần chính:

- **Backend** (Python/FastAPI) — Đọc file CSV và cung cấp API trả dữ liệu trạm đo, chuỗi thời gian độ mặn và mực nước.
- **Frontend** (Next.js/React) — Giao diện dashboard gồm bản đồ, biểu đồ và bảng dữ liệu.

## Cấu trúc dự án

```
NCKH/
├── Final__Data_Salinity.csv        # Dữ liệu gốc (~2700 dòng)
├── README.md
├── backend/
│   ├── main.py                     # FastAPI server
│   └── requirements.txt            # Thư viện Python
└── frontend/
    ├── package.json
    ├── tsconfig.json
    ├── next.config.mjs
    ├── postcss.config.mjs
    └── src/
        ├── app/
        │   ├── globals.css          # Tailwind CSS + Leaflet override
        │   ├── layout.tsx           # Layout gốc (tải Leaflet CSS)
        │   └── page.tsx             # Trang dashboard chính
        └── components/
            ├── StationMap.tsx       # Bản đồ Leaflet hiển thị các trạm
            ├── StationChart.tsx     # Biểu đồ đường (Recharts)
            └── DataTable.tsx        # Bảng dữ liệu chi tiết
```

## Tính năng

### 1. Bản đồ trạm đo (Leaflet)

- Hiển thị tất cả trạm quan trắc trên bản đồ OpenStreetMap.
- Nhấn vào một trạm để chọn — marker chuyển sang màu đỏ.
- Popup hiển thị mã trạm, vĩ độ và kinh độ.

### 2. Biểu đồ chuỗi thời gian (Recharts)

- Biểu đồ đường với **hai trục Y**:
  - Trục trái (tím): **Độ mặn (‰)**
  - Trục phải (xanh lá): **Mực nước (m)**
- Trục X hiển thị ngày tháng theo định dạng `dd/MM` (Việt Nam).
- Tooltip hiển thị ngày đầy đủ khi di chuột.

### 3. Bảng dữ liệu

- Hiển thị **50 dòng gần nhất** của trạm đang chọn (sắp xếp từ mới đến cũ).
- Các cột: Thời gian, Độ mặn, Mực nước.

## API Endpoints

| Endpoint | Phương thức | Mô tả |
|---|---|---|
| `/api/stations` | GET | Danh sách trạm đo với tọa độ |
| `/api/data/{station_id}` | GET | Chuỗi thời gian (timestamp, salinity, water_level) của một trạm |

### Ánh xạ cột từ CSV

| Cột trong CSV | Tên trong API | Ý nghĩa |
|---|---|---|
| `Matram` | `station_id` | Mã trạm đo |
| `latitude` | `latitude` | Vĩ độ |
| `longitude` | `longitude` | Kinh độ |
| `Date` | `timestamp` | Ngày quan trắc |
| `Salinity` | `salinity` | Độ mặn |
| `WL_Mean_3D_Lag` | `water_level` | Mực nước trung bình |

## Công nghệ sử dụng

| Thành phần | Công nghệ |
|---|---|
| Backend | Python, FastAPI, Pandas, Uvicorn |
| Frontend | Next.js 15, React 19, TypeScript |
| Giao diện | Tailwind CSS |
| Bản đồ | Leaflet, react-leaflet |
| Biểu đồ | Recharts |

## Hướng dẫn cài đặt và chạy

### Yêu cầu

- Python 3.10+
- Node.js 18+
- npm

### 1. Cài đặt Backend

```bash
cd backend
pip install -r requirements.txt
```

### 2. Cài đặt Frontend

```bash
cd frontend
npm install
```

### 3. Chạy ứng dụng

Mở **hai cửa sổ terminal** riêng biệt:

**Terminal 1 — Backend** (chạy từ thư mục gốc `NCKH/`):

```bash
python -m uvicorn backend.main:app --reload --port 8000
```

Backend sẽ chạy tại `http://localhost:8000`.

**Terminal 2 — Frontend** (chạy từ thư mục `frontend/`):

```bash
cd frontend
npm run dev
```

Frontend sẽ chạy tại `http://localhost:3000`.

### 4. Sử dụng

1. Mở trình duyệt tại **http://localhost:3000**.
2. Bản đồ hiển thị các trạm đo — nhấn vào một trạm để chọn.
3. Biểu đồ và bảng dữ liệu sẽ tự động cập nhật theo trạm đã chọn.
