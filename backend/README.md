# Backend Laravel REST API

API untuk pelayanan renovasi rumah dan sumur bor submersible.

## Admin default

- Email: `admin@sumurbor.test`
- Username: `admin`
- Password: `admin12345`

## Menjalankan aplikasi di Windows

Jalankan dari PowerShell:

```powershell
.\run-local.ps1
```

Kemudian buka `http://127.0.0.1:8000`.

Script menggunakan MySQL sesuai konfigurasi `.env`, membuat database jika
belum ada, menjalankan migrasi dan seeder, memastikan storage link tersedia,
lalu menyalakan Laravel beserta frontend yang sudah dibuild di `public/app`.

Jika eksekusi script PowerShell diblokir:

```powershell
powershell -ExecutionPolicy Bypass -File .\run-local.ps1
```

## Instalasi manual

```powershell
composer install
Copy-Item .env.example .env
php artisan key:generate

# Sesuaikan DB_PASSWORD di .env, lalu buat database jika belum ada:
$env:MYSQL_PWD='password_mysql_anda'
mysql -uroot -e "CREATE DATABASE IF NOT EXISTS sumur_bor CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;"
Remove-Item Env:\MYSQL_PWD

php artisan migrate --seed
php artisan storage:link
php -S 127.0.0.1:8000 -t public server.php
```
