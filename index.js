import express from 'express';
import dotenv from 'dotenv';
import { createClient } from '@supabase/supabase-js';

dotenv.config();

const app = express();
app.use(express.json());

// Inisialisasi Koneksi Supabase
const supabase = createClient(process.env.SUPABASE_URL, process.env.SUPABASE_KEY);

// Fungsi untuk menguji koneksi Supabase
async function testSupabaseConnection() {
    try {
        // Coba memanggil API metadata - fetch indentitas project
        const { data, error } = await supabase.auth.getUser();

        if (error && !error.message.includes("Auth session missing")) {
            console.error('Gagal terhubung ke Supabase:', error.message);
            return false;
        }

        console.log('Berhasil terhubung ke Supabase (tanpa tabel)');
        return true;
    }   catch (error) {
        console.error('Gagal terhubung kesalahan koneksi:', error.message);
        return false;
    }
}

// Route utama
app.get('/', async (req, res) => {
    res.send('Selamat datang di aplikasi koneksi Supabase!');
});

// Jalankan server
const PORT = process.env.PORT || 3000;
app.listen(PORT, async () => {
    console.log(`Server berjalan di http://localhost:${PORT}`);
    await testSupabaseConnection();
});
