
import React from 'react';
import axios from 'axios';
import useSWR, { useSWRConfig } from 'swr';
import { useNavigate } from 'react-router-dom';

const DaftarSiswa = () => {

    const { mutate } = useSWRConfig();
    const navigate = useNavigate();

    const fetcher = async () => {
        const response = await axios.get('http://localhost:3000/api/siswa');
        return response.data;
    };

    const { data, error } = useSWR(
        'http://localhost:3000/api/siswa',
        fetcher,
        {
            revalidateOnFocus: true,
            revalidateOnMount: true
        }
    );

    // HAPUS SISWA
    const deleteSiswa = async (kode_siswa) => {

        if (window.confirm('Yakin ingin menghapus data siswa ini?')) {
            try {
                await axios.delete(`http://localhost:3000/api/siswa/${kode_siswa}`);

                mutate('http://localhost:3000/api/siswa');

                alert('Data siswa berhasil dihapus!');

            } catch (error) {
                console.log(error);
                alert('Gagal menghapus data siswa!');
            }
        }
    };

    if (error) return <h1>Gagal memuat data</h1>;
    if (!data) return <h1>Loading...</h1>;

    return (
        <div className="min-h-screen bg-pink-50 p-6 md:p-10">
            <div className="max-w-7xl mx-auto">

                <div className="text-center mb-8">
                    <h1 className="text-3xl font-bold text-pink-600">
                        🎀 Student Data
                    </h1>

                    <p className="text-pink-400 mt-2">
                        Selamat datang di halaman data siswa
                    </p>
                </div>

                <div className="bg-white rounded-2xl shadow-lg p-6 border border-pink-100">

                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-pink-600">
                            ♡ Daftar Siswa
                        </h2>

                        <button
                            type="button"
                            onClick={() => navigate('/tambah')}
                            className="bg-pink-500 hover:bg-pink-600 text-white px-5 py-2 rounded-xl shadow-md transition"
                        >
                            + Tambah Siswa
                        </button>
                    </div>

                    <div className="overflow-x-auto">
                        <table className="w-full border-collapse">

                            <thead>
                                <tr className="bg-pink-200 text-pink-800">
                                    <th className="px-4 py-3 text-left">Kode Siswa</th>
                                    <th className="px-4 py-3 text-left">Nama Siswa</th>
                                    <th className="px-4 py-3 text-left">Alamat</th>
                                    <th className="px-4 py-3 text-left">Tanggal Lahir</th>
                                    <th className="px-4 py-3 text-left">Jurusan</th>
                                    <th className="px-4 py-3 text-center">Aksi</th>
                                </tr>
                            </thead>

                            <tbody>
                                {[...data].sort((a, b) =>
                                    a.kode_siswa.localeCompare(b.kode_siswa)
                                ).map((siswa) => (

                                    <tr
                                        key={siswa.kode_siswa}
                                        className="border-b border-pink-100 hover:bg-pink-50 transition"
                                    >

                                        <td className="px-4 py-4 font-medium text-pink-600">
                                            {siswa.kode_siswa}
                                        </td>

                                        <td className="px-4 py-4 font-medium text-gray-700">
                                            {siswa.nama_siswa}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {siswa.alamat_siswa || '-'}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {siswa.tgl_siswa
                                                ? String(siswa.tgl_siswa).slice(0, 10)
                                                : '-'}
                                        </td>

                                        <td className="px-4 py-4 text-gray-600">
                                            {siswa.jurusan_siswa || '-'}
                                        </td>

                                        <td className="px-4 py-4">
                                            <div className="flex justify-center gap-2">

                                                <button
                                                    type="button"
                                                    onClick={() => navigate(`/edit/${siswa.kode_siswa}`)}
                                                    className="bg-purple-400 hover:bg-purple-500 text-white px-4 py-1.5 rounded-lg transition"
                                                >
                                                    Edit
                                                </button>

                                                <button
                                                    type="button"
                                                    onClick={() => deleteSiswa(siswa.kode_siswa)}
                                                    className="bg-rose-400 hover:bg-rose-500 text-white px-4 py-1.5 rounded-lg transition"
                                                >
                                                    Hapus
                                                </button>

                                            </div>
                                        </td>

                                    </tr>
                                ))}

                                {data.length === 0 && (
                                    <tr>
                                        <td colSpan="6" className="text-center py-8 text-pink-400">
                                            ♡ Belum ada data siswa ♡
                                        </td>
                                    </tr>
                                )}

                            </tbody>
                        </table>
                    </div>
                </div>

                <p className="text-center text-pink-400 text-sm mt-6">
                    Made with ♡ for Student Data
                </p>

            </div>
        </div>
    );
};

export default DaftarSiswa;
