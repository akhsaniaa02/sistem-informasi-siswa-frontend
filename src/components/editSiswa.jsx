
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate, useParams } from 'react-router-dom';

const EditSiswa = () => {

    const { kode_siswa: kode } = useParams();
    const navigate = useNavigate();

    const [kode_siswa, setKodeSiswa] = useState('');
    const [nama_siswa, setNamaSiswa] = useState('');
    const [alamat_siswa, setAlamatSiswa] = useState('');
    const [tgl_siswa, setTglSiswa] = useState('');
    const [jurusan_siswa, setJurusanSiswa] = useState('');

    // Mengambil data siswa berdasarkan kode
    useEffect(() => {

        axios.get(`http://localhost:3000/api/siswa/${kode}`)
            .then((response) => {

                setKodeSiswa(response.data.kode_siswa);
                setNamaSiswa(response.data.nama_siswa);
                setAlamatSiswa(response.data.alamat_siswa || '');

                setTglSiswa(
                    response.data.tgl_siswa
                        ? String(response.data.tgl_siswa).slice(0, 10)
                        : ''
                );

                setJurusanSiswa(response.data.jurusan_siswa || '');

            })
            .catch((error) => {
                console.log(error);
                alert('Data siswa gagal diambil!');
            });

    }, [kode]);

    // Mengubah data siswa
    const handleSubmit = async (e) => {
        e.preventDefault();

        try {

            await axios.put(
                `http://localhost:3000/api/siswa/${kode}`,
                {
                    kode_siswa,
                    nama_siswa,
                    alamat_siswa,
                    tgl_siswa: tgl_siswa || null,
                    jurusan_siswa
                }
            );

            alert('Data siswa berhasil diubah!');
            navigate('/');

        } catch (error) {

            console.log(error);

            if (error.response && error.response.data.error) {
                alert('Gagal mengubah data: ' + error.response.data.error);
            } else {
                alert('Gagal mengubah data siswa!');
            }
        }
    };

    return (
        <div className="min-h-screen bg-pink-50 p-6 md:p-10">

            <div className="max-w-2xl mx-auto">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-pink-600">
                        🎀 Edit Data Siswa
                    </h1>

                    <p className="text-pink-400 mt-2">
                        Silakan ubah data siswa
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-pink-100">

                    <form onSubmit={handleSubmit}>

                        {/* KODE SISWA */}
                        <div className="mb-4">
                            <label className="block text-pink-600 font-medium mb-2">
                                Kode Siswa
                            </label>

                            <input
                                type="text"
                                value={kode_siswa}
                                onChange={(e) => setKodeSiswa(e.target.value)}
                                className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                                placeholder="Contoh: S001"
                                required
                            />
                        </div>

                        {/* NAMA SISWA */}
                        <div className="mb-4">
                            <label className="block text-pink-600 font-medium mb-2">
                                Nama Siswa
                            </label>

                            <input
                                type="text"
                                value={nama_siswa}
                                onChange={(e) => setNamaSiswa(e.target.value)}
                                className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                                placeholder="Masukkan nama siswa"
                                required
                            />
                        </div>

                        {/* ALAMAT */}
                        <div className="mb-4">
                            <label className="block text-pink-600 font-medium mb-2">
                                Alamat
                            </label>

                            <textarea
                                value={alamat_siswa}
                                onChange={(e) => setAlamatSiswa(e.target.value)}
                                className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                                placeholder="Masukkan alamat siswa"
                                rows="3"
                            />
                        </div>

                        {/* TANGGAL LAHIR */}
                        <div className="mb-4">
                            <label className="block text-pink-600 font-medium mb-2">
                                Tanggal Lahir
                            </label>

                            <input
                                type="date"
                                value={tgl_siswa}
                                onChange={(e) => setTglSiswa(e.target.value)}
                                className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                            />
                        </div>

                        {/* JURUSAN */}
                        <div className="mb-6">
                            <label className="block text-pink-600 font-medium mb-2">
                                Jurusan
                            </label>

                            <input
                                type="text"
                                value={jurusan_siswa}
                                onChange={(e) => setJurusanSiswa(e.target.value)}
                                className="w-full border border-pink-200 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-pink-300"
                                placeholder="Contoh: IPA"
                            />
                        </div>

                        {/* TOMBOL */}
                        <div className="flex justify-end gap-3">

                            <button
                                type="button"
                                onClick={() => navigate('/')}
                                className="bg-gray-300 hover:bg-gray-400 text-gray-700 px-5 py-2 rounded-xl transition"
                            >
                                Batal
                            </button>

                            <button
                                type="submit"
                                className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl shadow-md transition"
                            >
                                Simpan Perubahan
                            </button>

                        </div>

                    </form>

                </div>

                <p className="text-center text-pink-400 text-sm mt-6">
                    Made with ♡ for Student Data
                </p>

            </div>
        </div>
    );
};

export default EditSiswa;
