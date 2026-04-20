# Task Manager Backend

Backend REST API untuk aplikasi **Task Manager** menggunakan **Node.js (Express)** dan **PostgreSQL (pg)**.

Project ini dibuat dengan arsitektur terpisah, logging reusable, validasi, standardized API response, dan startup banner berwarna menggunakan `chalk`.

---

## 1) Tech Stack

- Node.js (CommonJS)
- Express.js
- PostgreSQL
- `pg` (database driver)
- `dotenv`
- `nodemon` (development)
- `chalk` (colored terminal output)

---

## 2) Fitur Utama

- Arsitektur clean dan terpisah per layer:
  - `routes` → `controllers` → `services` → `repositories`
  - `middlewares`, `validators`, `utils`, `config`, `errors`
- Koneksi PostgreSQL dengan package `pg`
- **Auto create table `tasks`** saat aplikasi start:
  - Cek dulu apakah tabel sudah ada
  - Jika belum ada, otomatis membuat tabel
- Middleware logging reusable:
  - Log incoming request (`method + url`)
  - Log outgoing response (`SUCCESS/ERROR + status + message`) dengan simbol `➜`
- Standardized API Response untuk semua endpoint (success/error)
- Validasi input `title` pada `POST /tasks`:
  - Kosong / spasi-only → status `400`
- Error handling:
  - ID task tidak ditemukan → status `404`
- Startup banner detail dan berwarna:
  - Status aplikasi
  - Status database
  - Status tabel
  - Daftar endpoint tersedia
  - Local/Network URL

---

## 3) Struktur Project

```text
.
├── database/
│   └── schema.sql
├── postman/
│   └── Task-Manager-API.postman_collection.json
├── src/
│   ├── config/
│   │   ├── db.js
│   │   └── env.js
│   ├── controllers/
│   │   └── taskController.js
│   ├── errors/
│   │   └── AppError.js
│   ├── middlewares/
│   │   ├── asyncHandler.js
│   │   ├── errorHandler.js
│   │   ├── notFoundHandler.js
│   │   └── requestLogger.js
│   ├── repositories/
│   │   └── taskRepository.js
│   ├── routes/
│   │   └── taskRoutes.js
│   ├── services/
│   │   └── taskService.js
│   ├── utils/
│   │   ├── apiResponse.js
│   │   ├── logger.js
│   │   └── printBanner.js
│   ├── validators/
│   │   └── taskValidator.js
│   ├── app.js
│   └── server.js
├── .env.example
├── package.json
└── README.md
```

---

## 4) Konfigurasi Environment

1. Copy file `.env.example` menjadi `.env`
2. Isi kredensial PostgreSQL sesuai environment lokal

Contoh isi `.env`:

```env
PORT=3000
DB_HOST=localhost
DB_PORT=5432
DB_USER=postgres
DB_PASSWORD=postgres
DB_NAME=task_manager
DB_SSL=false
```

---

## 5) Instalasi & Menjalankan Aplikasi

### Install dependency

```bash
npm install
```

### Jalankan mode development (nodemon)

```bash
npm run dev
```

### Jalankan mode production

```bash
npm start
```

Script yang tersedia di [package.json](package.json):

- `dev` → `nodemon src/server.js`
- `start` → `node src/server.js`

---

## 6) Database Initialization

Saat server pertama kali jalan:

1. Cek koneksi database
2. Cek apakah tabel `tasks` sudah ada
3. Jika belum ada, tabel dibuat otomatis dengan struktur:

- `id` SERIAL PRIMARY KEY
- `title` VARCHAR(255) NOT NULL
- `description` TEXT
- `is_completed` BOOLEAN DEFAULT false
- `created_at` TIMESTAMP DEFAULT CURRENT_TIMESTAMP

File referensi SQL manual tetap tersedia di [database/schema.sql](database/schema.sql).

---

## 7) Standardized API Response

### Success response

```json
{
   "status": {
      "code": 200,
      "name": "OK",
      "message": "Task list retrieved successfully"
   },
   "meta": {
      "version": "1.0.0",
      "server_time": "2026-04-06T17:35:00Z"
   },
   "data": []
}
```

### Error response

```json
{
   "status": {
      "code": 400,
      "name": "BAD_REQUEST",
      "message": "Field 'title' tidak boleh kosong"
   },
   "meta": {
      "version": "1.0.0",
      "server_time": "2026-04-06T17:35:00Z"
   },
   "data": null
}
```

---

## 8) Logging

### Request/Response logging

- Incoming request:
  - `➜ INCOMING METHOD /url`
- Outgoing response:
  - `➜ SUCCESS ...` atau `➜ ERROR ...`
  - Menampilkan status code dan message

### Startup banner

Saat server start, terminal menampilkan:

- Status aplikasi (online)
- Status koneksi database
- Status tabel
- Identitas mahasiswa
- Daftar endpoint yang tersedia
- URL local dan network

---

## 9) Endpoint API

Base URL: `http://localhost:3000`

### 1. GET /tasks

Ambil semua task.

### 2. GET /tasks/:id

Ambil satu task berdasarkan ID.

### 3. POST /tasks

Tambah task baru.

Body:

```json
{
   "title": "Belajar Express",
   "description": "CRUD Task Manager"
}
```

### 4. PUT /tasks/:id

Update task.

Body (opsional per field):

```json
{
   "title": "Belajar Express (Updated)",
   "description": "Update data",
   "is_completed": true
}
```

### 5. DELETE /tasks/:id

Hapus task berdasarkan ID.

---

## 10) Postman Testing

File collection Postman sudah disediakan di:

- [postman/Task-Manager-API.postman_collection.json](postman/Task-Manager-API.postman_collection.json)

Isi collection mencakup:

- Semua endpoint CRUD
- Test validasi `400` (title kosong)
- Test `404` (ID tidak ditemukan)
- Assertions format response standar

Cara pakai:

1. Buka Postman
2. Import file collection di atas
3. Pastikan variable `baseUrl = http://localhost:3000`
4. Jalankan request berurutan (disarankan dari create → get by id → update → delete)

---

## 11) Catatan

- Pastikan PostgreSQL service aktif sebelum menjalankan aplikasi.
- Jika memakai SSL database, ubah `DB_SSL=true` di `.env`.
- Untuk development, gunakan `npm run dev` agar server auto-restart.
