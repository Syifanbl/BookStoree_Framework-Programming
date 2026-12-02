## Pengujian Transaksi (Orders)

Pengujian ini dilakukan untuk memastikan bahwa proses transaksi pemesanan buku berjalan dengan benar menggunakan mekanisme database transaction. Pengujian dilakukan melalui dua skenario, yaitu transaksi berhasil dan transaksi gagal.

### 1. Pengujian Transaksi Berhasil

**Tujuan:** Memastikan seluruh data yang valid dapat disimpan ke database dan stok buku berkurang sesuai jumlah pesanan.

**Endpoint:**
- Method: `POST`
- URL: `http://localhost:3000/orders`

**Request Body:**

```json
{
  "customerId": "79424b7f-c900-49a1-95e8-141123e2402b",
  "orderNumber": "ORD-2026-002",
  "items": [
    {
      "bookId": "54fb3727-87ca-4651-a43c-4c190af1c797",
      "quantity": 2
    }
  ]
}
```

**Hasil Pengujian:**
- Status HTTP: `201 Created`
- Data pesanan berhasil disimpan ke tabel `orders`.
- Detail pesanan berhasil disimpan ke tabel `order_items`.
- Stok buku berkurang dari 10 menjadi 8 karena jumlah pembelian sebanyak 2 buku.
- Status pesanan: `pending`.

**Kesimpulan:** Pengujian berhasil. Seluruh data transaksi yang valid berhasil disimpan ke database dan stok buku diperbarui sesuai jumlah pembelian.

### 2. Pengujian Transaksi Gagal

**Tujuan:** Memastikan bahwa apabila terdapat data yang tidak valid, seluruh proses transaksi dibatalkan dan tidak ada perubahan data yang tersimpan.

**Endpoint:**
- Method: `POST`
- URL: `http://localhost:3000/orders`

**Request Body:**

```json
{
  "customerId": "79424b7f-c900-49a1-95e8-141123e2402b",
  "orderNumber": "ORD-2026-003",
  "items": [
    {
      "bookId": "54fb3727-87ca-4651-a43c-4c190af1c797",
      "quantity": 1
    },
    {
      "bookId": "11111111-1111-4111-8111-111111111111",
      "quantity": 1
    }
  ]
}
```

**Kesalahan yang Diberikan:**

Book ID kedua menggunakan UUID yang valid secara format, tetapi tidak terdaftar di database.

**Hasil Pengujian:**
- Status HTTP: `404 Not Found`.
- Sistem memberikan pesan bahwa buku tidak ditemukan.
- Data pesanan dengan nomor `ORD-2026-003` tidak tersimpan.
- Pengurangan stok pada buku pertama dibatalkan.
- Stok buku tetap 8.

**Kesimpulan:** Pengujian berhasil. Sistem mendeteksi data buku yang tidak valid dan membatalkan seluruh proses transaksi menggunakan mekanisme rollback.

### 3. Kesimpulan Keseluruhan

Berdasarkan kedua skenario pengujian, fitur transaksi pemesanan buku telah berjalan sesuai dengan yang diharapkan.

| Skenario | Hasil |
|---|---|
| Semua data valid | Berhasil disimpan |
| Terdapat data tidak valid | Transaksi dibatalkan |
| Stok pada transaksi berhasil | Berkurang sesuai pesanan |
| Stok pada transaksi gagal | Tetap seperti semula |
| Mekanisme transaksi | Berhasil menggunakan rollback |

Dengan menggunakan `DataSource.transaction()` dari TypeORM, sistem memastikan bahwa seluruh proses transaksi berhasil secara keseluruhan atau dibatalkan apabila terjadi kesalahan. Hal ini mencegah terjadinya penyimpanan data secara tidak lengkap (*partial transaction*).