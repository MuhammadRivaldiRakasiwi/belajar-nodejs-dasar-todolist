/**
 * @fileoverview
 * File ini berisi class `TodolistService` yang bertugas mengelola data Todo List
 * secara sederhana menggunakan array bawaan JavaScript.
 *
 * Class ini dirancang untuk digunakan bersama HTTP server bawaan Node.js.
 * Setiap metode menerima objek `request` dan `response` dari modul `http`
 * untuk memproses data dan mengirim respon ke client.
 *
 * 🧩 Fitur Utama:
 * - Menyimpan daftar todo sederhana dalam array.
 * - Mendukung operasi CRUD (Create, Read, Update, Delete).
 * - Menggunakan format JSON untuk komunikasi data.
 * - Semua operasi dijalankan secara in-memory (tidak menggunakan database).
 *
 * 📚 Modul yang berperan:
 * - `http` (tidak diimpor langsung di sini, tapi objek request/response
 *   berasal dari modul itu).
 *
 * ⚙️ Alur umum:
 * 1. Client mengirim request ke server (misal POST untuk menambah todo).
 * 2. Server meneruskan request ke metode yang sesuai di `TodolistService`.
 * 3. Metode akan membaca `request.data`, memprosesnya, lalu merespons dengan JSON.
 *
 * @example
 * const todoService = new TodolistService();
 * 
 * // Contoh digunakan di dalam server HTTP
 * const server = http.createServer((req, res) => {
 *     if (req.url === "/todos" && req.method === "GET") {
 *         todoService.getTodolist(req, res);
 *     }
 * });
 * 
 * server.listen(3000);
 */

export class TodolistService {
    /**
     * @property {string[]} todolist
     * Array yang menyimpan daftar todo dalam bentuk string.
     * Data disimpan di memori, bukan di database.
     */
    todolist = ["Muhammad", "Rivaldi", "Rakasiwi"];

    /**
     * Mengonversi daftar todo menjadi format JSON standar API.
     *
     * @returns {string} JSON string berisi struktur data todo.
     *
     * @example
     * {
     *   "code": 200,
     *   "status": "OK",
     *   "data": [
     *      { "id": 0, "todo": "Muhammad" },
     *      { "id": 1, "todo": "Rivaldi" },
     *      { "id": 2, "todo": "Rakasiwi" }
     *   ]
     * }
     */
    getJsonTodolist() {
        return JSON.stringify({
            code: 200,
            status: "OK",
            data: this.todolist.map((value, index) => ({
                id: index,
                todo: value
            }))
        });
    }

    /**
     * Mengirim seluruh daftar todo ke client.
     *
     * @param {import("http").IncomingMessage} request - Objek request HTTP.
     * @param {import("http").ServerResponse} response - Objek response HTTP.
     *
     * @description
     * Metode ini hanya membaca data dari array `todolist` dan mengirimkannya
     * dalam format JSON ke client.
     */
    getTodolist(request, response) {
        response.write(this.getJsonTodolist());
        response.end();
    }

    /**
     * Menambahkan todo baru dari data yang dikirim client.
     *
     * @param {import("http").IncomingMessage} request - Objek request HTTP.
     * @param {import("http").ServerResponse} response - Objek response HTTP.
     *
     * @description
     * - Mendengarkan event `data` dari `request` untuk menerima body JSON.
     * - Mem-parse data JSON dan menambahkannya ke array `todolist`.
     * - Mengirim kembali seluruh daftar todo terbaru ke client.
     *
     * @example
     * Request Body:
     * { "todo": "Belajar Node.js" }
     */
    createTodo(request, response) {
        request.addListener("data", (data) => {
            const body = JSON.parse(data.toString());
            this.todolist.push(body.todo);

            response.write(this.getJsonTodolist());
            response.end();
        });
    }

    /**
     * Memperbarui salah satu todo berdasarkan ID.
     *
     * @param {import("http").IncomingMessage} request
     * @param {import("http").ServerResponse} response
     *
     * @description
     * - Body JSON harus berisi `id` dan `todo`.
     * - Jika ID valid, nilai todo pada indeks tersebut diganti.
     * - Jika ID tidak ditemukan, tidak ada perubahan dilakukan.
     *
     * @example
     * Request Body:
     * { "id": 1, "todo": "Update belajar Node.js" }
     */
    updateTodo(request, response) {
        request.addListener("data", (data) => {
            const body = JSON.parse(data.toString());
            if (this.todolist[body.id]) {
                this.todolist[body.id] = body.todo;
            }

            response.write(this.getJsonTodolist());
            response.end();
        });
    }

    /**
     * Menghapus salah satu todo berdasarkan ID.
     *
     * @param {import("http").IncomingMessage} request
     * @param {import("http").ServerResponse} response
     *
     * @description
     * - Body JSON harus berisi `id` yang ingin dihapus.
     * - Menghapus item dengan menggunakan `Array.splice()`.
     *
     * @example
     * Request Body:
     * { "id": 2 }
     */
    deleteTodo(request, response) {
        request.addListener("data", (data) => {
            const body = JSON.parse(data.toString());
            if (this.todolist[body.id]) {
                this.todolist.splice(body.id, 1);
            }

            response.write(this.getJsonTodolist());
            response.end();
        });
    }
}
