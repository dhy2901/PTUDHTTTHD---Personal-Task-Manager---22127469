# Personal Task Manager

Bài tập xây dựng ứng dụng quản lý task cá nhân (Personal Task Manager) cho phép người dùng:
- Thêm, sửa, xóa task
- Lọc danh sách theo trạng thái (Đang làm / Hoàn thành)
- Lưu dữ liệu xuống database MySQL qua .NET Web API

## Mục lục
- [Công nghệ sử dụng](#công-nghệ-sử-dụng)
- [Yêu cầu hệ thống](#yêu-cầu-hệ-thống)
- [Cấu trúc dự án](#cấu-trúc-dự-án)
- [Cài đặt và chạy](#cài-đặt-và-chạy)
  - [1. Cấu hình Database](#1-cấu-hình-database)
  - [2. Chạy Backend API](#2-chạy-backend-api)
  - [3. Chạy Frontend Client](#3-chạy-frontend-client)
- [Cấu hình môi trường](#cấu-hình-môi-trường)
- [API Endpoints](#api-endpoints)
- [Ports và URLs](#ports-và-urls)

## Công nghệ sử dụng

### Backend (TaskApi)
- **.NET 9.0** - Framework chính
- **ASP.NET Core Web API** - RESTful API
- **Entity Framework Core 9.0** - ORM
- **MySQL** - Database (Pomelo.EntityFrameworkCore.MySql)
- **Swagger** - API Documentation
- **Repository Pattern & Service Layer** - Architecture

### Frontend (task-client)
- **React 19.2.0** - UI Library
- **Vite 7.2.2** - Build Tool & Dev Server
- **Axios 1.7.9** - HTTP Client
- **ESLint** - Code Linting

## Yêu cầu hệ thống

- **.NET 9.0 SDK** ([Download](https://dotnet.microsoft.com/download/dotnet/9.0))
- **Node.js 18+** và **npm** ([Download](https://nodejs.org/))
- **MySQL Server 8.0+** ([Download](https://dev.mysql.com/downloads/mysql/))

## Cấu trúc dự án

```
PTUDHTTTHD-Personal Task Manager-22127469/
├── TaskApi/                   # Backend API (.NET 9)
│   ├── Controllers/           # API Controllers
│   ├── Data/                  # DbContext
│   ├── Dtos/                  # Data Transfer Objects
│   ├── Models/                # Entity Models
│   ├── Repositories/          # Repository Pattern
│   ├── Services/              # Business Logic
│   ├── Migrations/            # EF Core Migrations
│   ├── Program.cs             # Entry point
│   └── appsettings.json       # Cấu hình
│
└── task-client/              # Frontend Client (React + Vite)
    ├── src/
    │   ├── api/              # API Client (Axios)
    │   ├── components/       # React Components
    │   ├── pages/            # Page Components
    │   └── App.jsx           # Root Component
    └── package.json
```

## Cài đặt và chạy

### 1. Cấu hình Database

#### Bước 1.1: Tạo database MySQL

Mở MySQL và chạy lệnh:

```sql
CREATE DATABASE taskdb;
```

#### Bước 1.2: Cấu hình connection string

Mở file `TaskApi/appsettings.json` và kiểm tra/chỉnh sửa connection string:

```json
{
  "ConnectionStrings": {
    "DefaultConnection": "server=localhost;port=3306;database=taskdb;user=root;password=123456"
  }
}
```

**Lưu ý:** Thay đổi các thông tin sau cho phù hợp với MySQL:
- `server`: Địa chỉ MySQL server (mặc định: localhost)
- `port`: Cổng MySQL (mặc định: 3306)
- `database`: Tên database (mặc định: taskdb)
- `user`: Username MySQL (mặc định: root)
- `password`: Password MySQL 

#### Bước 1.3: Chạy Migration (Tự động)

Ứng dụng sẽ **tự động tạo bảng** khi chạy lần đầu (sử dụng `EnsureCreated()`). Không cần chạy migration thủ công.

Nếu muốn sử dụng migration thủ công, chạy lệnh:

```bash
cd TaskApi
dotnet ef database update
```

### 2. Chạy Backend API

#### Bước 2.1: Restore dependencies

```bash
cd TaskApi
dotnet restore
```

#### Bước 2.2: Chạy API

```bash
dotnet run
```

Hoặc chạy với profile cụ thể:

```bash
# Chạy với HTTP
dotnet run --launch-profile http

# Chạy với HTTPS
dotnet run --launch-profile https
```

**Backend sẽ chạy tại:**
- HTTP: `http://localhost:5168`
- HTTPS: `https://localhost:7136`

**Swagger UI:** Truy cập `http://localhost:5168/swagger` (khi ở Development mode)

### 3. Chạy Frontend Client

#### Bước 3.1: Cài đặt dependencies

```bash
cd task-client
npm install
```

#### Bước 3.2: Tạo file .env (Tùy chọn)

Tạo file `.env` trong thư mục `task-client/`:

```env
VITE_API_URL=http://localhost:5168/api
```

**Lưu ý:** Nếu không tạo file `.env`, ứng dụng sẽ mặc định sử dụng `http://localhost:5000/api` (fallback URL).

#### Bước 3.3: Chạy development server

```bash
npm run dev
```

**Frontend sẽ chạy tại:** `http://localhost:5173` (mặc định của Vite)

#### Các lệnh khác:

```bash
# Build cho production
npm run build

# Preview bản build
npm run preview

# Chạy ESLint
npm run lint
```

## Cấu hình môi trường

### Backend Environment Variables

Được cấu hình trong `TaskApi/appsettings.json`:

| Biến | Mô tả | Mặc định |
|------|-------|----------|
| `ConnectionStrings:DefaultConnection` | Connection string MySQL | `server=localhost;port=3306;database=taskdb;user=root;password=123456` |
| `AllowedHosts` | Hosts được phép | `*` |

### Frontend Environment Variables

Tạo file `.env` trong thư mục `task-client/`:

| Biến | Mô tả | Mặc định | Bắt buộc |
|------|-------|----------|----------|
| `VITE_API_URL` | Base URL của Backend API | `http://localhost:5000/api` | Không |

**Ví dụ file `.env`:**

```env
# API URL - thay đổi nếu backend chạy ở port khác
VITE_API_URL=http://localhost:5168/api
```

## API Endpoints

Base URL: `http://localhost:5168/api`

### Tasks Endpoints

| Method | Endpoint | Mô tả | Request Body | Response |
|--------|----------|-------|--------------|----------|
| **GET** | `/api/tasks` | Lấy danh sách tất cả tasks | - | `TaskDto[]` |
| **GET** | `/api/tasks?status={status}` | Lọc tasks theo status | - | `TaskDto[]` |
| **GET** | `/api/tasks/{id}` | Lấy task theo ID | - | `TaskDto` |
| **POST** | `/api/tasks` | Tạo task mới | `CreateTaskDto` | `TaskDto` |
| **PUT** | `/api/tasks/{id}` | Cập nhật task | `UpdateTaskDto` | `204 No Content` |
| **DELETE** | `/api/tasks/{id}` | Xóa task | - | `204 No Content` |

### Data Transfer Objects (DTOs)

#### TaskDto
```json
{
  "id": 1,
  "name": "Hoàn thành dự án",
  "dueDate": "2025-12-31T00:00:00Z",
  "status": "Đang làm",
  "createdAt": "2025-11-21T10:00:00Z"
}
```

#### CreateTaskDto
```json
{
  "name": "Hoàn thành dự án",
  "dueDate": "2025-12-31T00:00:00Z"
}
```

#### UpdateTaskDto
```json
{
  "name": "Hoàn thành dự án (đã chỉnh sửa)",
  "dueDate": "2025-12-31T00:00:00Z",
  "status": "Hoàn thành"
}
```

### Status Values

- `"Đang làm"` (Mặc định)
- `"Hoàn thành"`
- `"Đã hủy"`
- Hoặc giá trị tùy chỉnh khác

## Ports và URLs

### Development Environment

| Service | URL | Port |
|---------|-----|------|
| **Backend API (HTTP)** | `http://localhost:5168` | 5168 |
| **Backend API (HTTPS)** | `https://localhost:7136` | 7136 |
| **Swagger UI** | `http://localhost:5168/swagger` | 5168 |
| **Frontend Client** | `http://localhost:5173` | 5173 |
| **MySQL Database** | `localhost` | 3306 |

### CORS Configuration

Backend được cấu hình cho phép CORS từ mọi nguồn (AllowAnyOrigin). Trong production, nên giới hạn nguồn cụ thể:

```csharp
// Trong Program.cs
builder.Services.AddCors(options =>
{
    options.AddDefaultPolicy(policy =>
        policy.WithOrigins("http://localhost:5173") 
              .AllowAnyHeader()
              .AllowAnyMethod());
});
```

## Troubleshooting

### Lỗi kết nối database

**Lỗi:** `Unable to connect to any of the specified MySQL hosts`

**Giải pháp:**
1. Kiểm tra MySQL service đang chạy
2. Xác nhận username/password trong `appsettings.json`
3. Kiểm tra port MySQL (mặc định: 3306)

### Lỗi CORS

**Lỗi:** `Access to XMLHttpRequest has been blocked by CORS policy`

**Giải pháp:**
1. Kiểm tra backend đang chạy
2. Kiểm tra `VITE_API_URL` trong `.env` của frontend
3. Xác nhận CORS được enable trong `Program.cs`

### Port đã được sử dụng

**Lỗi:** `Address already in use`

**Giải pháp:**
- **Backend:** Thay đổi port trong `TaskApi/Properties/launchSettings.json`
- **Frontend:** Vite tự động chọn port khác nếu 5173 đã được sử dụng
