/**
 * @fileoverview
 * File ini membuat **HTTP server** sederhana menggunakan modul bawaan `http`
 * dan memanfaatkan class `TodolistService` untuk menangani operasi CRUD
 * pada Todo List (Create, Read, Update, Delete).
 *
 * @modules
 * - `http` → Membuat dan mengelola server HTTP bawaan Node.js.
 * - `./todolist-service.js` → Berisi class `TodolistService` untuk logika CRUD todo.
 *
 * 🧩 **Konsep utama:**
 * - Server berjalan di port 3000.
 * - Semua response dikirim dalam format JSON (`Content-Type: application/json`).
 * - Terdapat 4 jenis HTTP method yang didukung:
 *    - `GET` → Mengambil daftar todo.
 *    - `POST` → Menambahkan todo baru.
 *    - `PUT` → Memperbarui todo berdasarkan ID.
 *    - `DELETE` → Menghapus todo berdasarkan ID.
 *
 * ⚙️ **Alur umum:**
 * 1. Client mengirim HTTP request ke server (misal: `GET /` atau `POST /`).
 * 2. Server membaca `request.method` untuk menentukan tindakan yang sesuai.
 * 3. Server meneruskan request dan response ke metode dalam `TodolistService`.
 * 4. `TodolistService` memproses data dan mengembalikan hasil dalam format JSON.
 *
 * 📡 **Contoh penggunaan:**
 * Jalankan file ini:
 * ```bash
 * node server.js
 * ```
 * 
 * Lalu uji API-nya dengan **Postman** atau **curl**:
 * ```bash
 * curl -X GET http://localhost:3000
 * curl -X POST -H "Content-Type: application/json" -d '{"todo":"Belajar Node.js"}' http://localhost:3000
 * curl -X PUT -H "Content-Type: application/json" -d '{"id":0,"todo":"Update Todo"}' http://localhost:3000
 * curl -X DELETE -H "Content-Type: application/json" -d '{"id":1}' http://localhost:3000
 * ```
 */

import http from "http";
import { TodolistService } from "./todolist-service.js";

/**
 * Instance dari class TodolistService
 * 
 * @type {TodolistService}
 */
const service = new TodolistService();

/**
 * Membuat HTTP server
 *
 * @callback requestListener
 * @param {import("http").IncomingMessage} request - Objek request dari client.
 * @param {import("http").ServerResponse} response - Objek response untuk mengirim balasan ke client.
 *
 * @description
 * Server akan memeriksa method HTTP (GET, POST, PUT, DELETE)
 * dan memanggil fungsi yang sesuai dari `TodolistService`.
 * 
 * - Semua response dikembalikan dalam format JSON.
 * - Tidak menggunakan routing kompleks; hanya bergantung pada `request.method`.
 */
const server = http.createServer((request, response) => {
    // Set header agar response dikirim sebagai JSON
    response.setHeader("Content-Type", "application/json");

    // Menentukan aksi berdasarkan HTTP method
    if (request.method === "GET") {
        service.getTodolist(request, response);
    } else if (request.method === "POST") {
        service.createTodo(request, response);
    } else if (request.method === "PUT") {
        service.updateTodo(request, response);
    } else if (request.method === "DELETE") {
        service.deleteTodo(request, response);
    } else {
        // Jika method tidak dikenal
        response.statusCode = 405;
        response.write(JSON.stringify({
            code: 405,
            status: "Method Not Allowed"
        }));
        response.end();
    }
});

/**
 * Menjalankan server di port 3000
 *
 * @listens http.Server#listening
 * @description
 * Setelah dijalankan, server siap menerima request di `http://localhost:3000`.
 */
server.listen(3000, () => {
    console.info("🚀 Server berjalan di http://localhost:3000");
});
