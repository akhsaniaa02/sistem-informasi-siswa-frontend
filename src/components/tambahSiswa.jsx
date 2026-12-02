
import React, { useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';
import { useSWRConfig } from 'swr';

const TambahSiswa = () => {

    const [kode_siswa, setKodeSiswa] = useState('');
    const [nama_siswa, setNamaSiswa] = useState('');
    const [alamat_siswa, setAlamatSiswa] = useState('');
    const [tgl_siswa, setTglSiswa] = useState('');
    const [jurusan_siswa, setJurusanSiswa] = useState('');

    const navigate = useNavigate();
    const { mutate } = useSWRConfig();

    const simpanSiswa = async (e) => {
        e.preventDefault();

        try {
            await axios.post('http://localhost:3000/api/siswa', {
                kode_siswa: kode_siswa,
                nama_siswa: nama_siswa,
                alamat_siswa: alamat_siswa,
                tgl_siswa: tgl_siswa,
                jurusan_siswa: jurusan_siswa
            });

            mutate('http://localhost:3000/api/siswa');
            alert('Data siswa berhasil ditambahkan!');
            navigate('/');

        } catch (error) {
            console.log(error);
            alert('Gagal menambahkan data siswa!');
        }
    };

    return (
        <div className="min-h-screen bg-pink-50 p-6 flex items-center justify-center">

            <div className="max-w-lg w-full bg-white p-8 rounded-2xl shadow-lg border border-pink-100">

                <h1 className="text-2xl font-bold text-pink-600 text-center mb-2">
                    🎀 Tambah Siswa
                </h1>

                <p className="text-center text-pink-400 mb-8">
                    Silakan isi data siswa ♡
                </p>

                <form onSubmit={simpanSiswa}>

                    <div className="mb-5">
                        <label className="block text-pink-700 font-medium mb-2">
                            Kode Siswa
                        </label>

                        <input
                            type="text"
                            value={kode_siswa}
                            onChange={(e) => setKodeSiswa(e.target.value)}
                            placeholder="Contoh: S001"
                            className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-pink-700 font-medium mb-2">
                            Nama Siswa
                        </label>

                        <input
                            type="text"
                            value={nama_siswa}
                            onChange={(e) => setNamaSiswa(e.target.value)}
                            placeholder="Masukkan nama siswa"
                            className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-pink-700 font-medium mb-2">
                            Alamat Siswa
                        </label>

                        <textarea
                            value={alamat_siswa}
                            onChange={(e) => setAlamatSiswa(e.target.value)}
                            placeholder="Masukkan alamat siswa"
                            className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            required
                        />
                    </div>

                    <div className="mb-5">
                        <label className="block text-pink-700 font-medium mb-2">
                            Tanggal Lahir
                        </label>

                        <input
                            type="date"
                            value={tgl_siswa}
                            onChange={(e) => setTglSiswa(e.target.value)}
                            className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            required
                        />
                    </div>

                    <div className="mb-7">
                        <label className="block text-pink-700 font-medium mb-2">
                            Jurusan Siswa
                        </label>

                        <input
                            type="text"
                            value={jurusan_siswa}
                            onChange={(e) => setJurusanSiswa(e.target.value)}
                            placeholder="Masukkan jurusan siswa"
                            className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            required
                        />
                    </div>

                    <div className="flex justify-between gap-3">

                        <button
                            type="button"
                            onClick={() => navigate('/')}
                            className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-5 py-3 rounded-xl"
                        >
                            Kembali
                        </button>

                        <button
                            type="submit"
                            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-3 rounded-xl shadow-md"
                        >
                            ♡ Simpan Data
                        </button>

                    </div>

                </form>
            </div>
        </div>
    );
};

export default TambahSiswa;
