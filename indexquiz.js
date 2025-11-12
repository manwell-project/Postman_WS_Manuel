const express = require('express');
const app = express();
const PORT = 3000;

// Middleware untuk parsing JSON
app.use(express.json());

// Data pegawai (in-memory storage)
let pegawai = [
    { id: 1, nama: "Albi", jabatan: "Developer", gaji: 10000000 },
    { id: 2, nama: "Manu", jabatan: "Manager", gaji: 15000000 }
];

// Helper function untuk generate ID
let nextId = 3;

// 1. GET /pegawai - Mendapatkan semua data pegawai
app.get('/pegawai', (req, res) => {
    res.json(pegawai);
});

// 2. POST /pegawai - Menambahkan pegawai baru
app.post('/pegawai', (req, res) => {
    const { nama, jabatan, gaji } = req.body;
    
    // Validasi input
    if (!nama || !jabatan || !gaji) {
        return res.status(400).json({
            message: "Data tidak lengkap. Pastikan mengirim nama, jabatan, dan gaji"
        });
    }
    
    const pegawaiBaru = {
        id: nextId++,
        nama,
        jabatan,
        gaji: parseInt(gaji)
    };
    
    pegawai.push(pegawaiBaru);
    
    res.status(201).json({
        message: "Pegawai baru ditambahkan",
        pegawai: pegawaiBaru
    });
});

// 3. DELETE /pegawai/:id - Menghapus pegawai berdasarkan ID
app.delete('/pegawai/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const index = pegawai.findIndex(p => p.id === id);
    
    if (index === -1) {
        return res.status(404).json({
            message: `Pegawai dengan id ${id} tidak ditemukan`
        });
    }
    
    pegawai.splice(index, 1);
    
    res.json({
        message: `Pegawai dengan id ${id} telah dihapus`
    });
});

// Menjalankan server
app.listen(PORT, () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
});

// Export app untuk testing (opsional)
module.exports = app;