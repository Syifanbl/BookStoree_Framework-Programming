# API Role & Permission Management

## Deskripsi
Project ini merupakan REST API berbasis NestJS dan PostgreSQL untuk mengelola Role dan Permission serta mengatur hak akses pengguna menggunakan sistem Role-Based Access Control (RBAC).

## Teknologi
- NestJS
- TypeScript
- PostgreSQL
- TypeORM
- JWT Authentication
- Thunder Client

## Menjalankan Project

Install dependencies:

```bash
npm install
```

Jalankan server:

```bash
npm run start:dev
```

Alamat API:

```text
http://localhost:3000
```

## Fitur
- CRUD Roles.
- CRUD Permissions.
- Menetapkan Role kepada User.
- Menetapkan Permission kepada Role.
- Autentikasi menggunakan JWT.
- Pembatasan akses berdasarkan Permission.

## API Endpoint

### 1. Roles

| Method | Endpoint |
|---|---|
| POST | `http://localhost:3000/roles` |
| GET | `http://localhost:3000/roles` |
| GET | `http://localhost:3000/roles/0a273801-768b-43fe-81a0-a732729d74d3` |
| PUT | `http://localhost:3000/roles/0a273801-768b-43fe-81a0-a732729d74d3` |
| DELETE | `http://localhost:3000/roles/0a273801-768b-43fe-81a0-a732729d74d3` |

### 2. Permissions

| Method | Endpoint |
|---|---|
| POST | `http://localhost:3000/permissions` |
| GET | `http://localhost:3000/permissions` |
| GET | `http://localhost:3000/permissions/3debdf56-577f-4df3-9ed5-9d596a7aa933` |
| PUT | `http://localhost:3000/permissions/3debdf56-577f-4df3-9ed5-9d596a7aa933` |
| DELETE | `http://localhost:3000/permissions/3debdf56-577f-4df3-9ed5-9d596a7aa933` |

### 3. Assign Permission kepada Role

**Method:** POST

**URL:**

```text
http://localhost:3000/role/0a273801-768b-43fe-81a0-a732729d74d3/assign-permission
```

Request Body:

```json
{
  "permission": "3debdf56-577f-4df3-9ed5-9d596a7aa933"
}
```

### 4. Assign Role kepada User

**Method:** POST

**URL:**

```text
http://localhost:3000/user/982d13e9-fabc-4640-9ad8-6ad3fcdfede6/assign-role
```

Request Body:

```json
{
  "role": "0a273801-768b-43fe-81a0-a732729d74d3"
}
```

## Autentikasi

Endpoint yang membutuhkan autentikasi menggunakan JWT dengan format:

```text
Authorization: Bearer <token>
```

## Pengujian API

Pengujian dilakukan menggunakan Thunder Client. Endpoint yang telah diuji:

- GET Roles.
- GET Permissions.
- PUT Permission.
- GET Permission berdasarkan Role.
- POST Assign Permission.
- POST Assign Role.

Pengujian assign permission dan assign role juga telah memverifikasi bahwa sistem dapat mencegah penambahan relasi yang sama secara berulang.

## Database

Project menggunakan PostgreSQL sebagai database dan TypeORM untuk mengelola data serta relasi antarentitas.