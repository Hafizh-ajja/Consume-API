import Navbar from '../components/Navbar';
import { deleteData } from '../utils/api';
import { useState } from 'react';

function Delete() {

    const [id, setId] = useState('');

    const handleChange = (event) => {
        setId(event.target.value);
    }

    const handleDelete = async (id) => {
        try {
            await deleteData(id);

            alert("Data berhasil dihapus");

            setId('');

        } catch (error) {
            console.error(error);
            alert("Terjadi kesalahan saat menghapus data");
        }
    }

    return (

        <>
            <Navbar />

        <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

            <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">


                <h2 className="text-3xl font-bold text-center text-red-600 mb-2">
                    Delete Data
                </h2>

                <p className="text-center text-gray-500 mb-6">
                    Belajar DELETE API
                </p>

                <div className="space-y-5">

                    <div>
                        <label className="block text-gray-700 font-semibold mb-2">
                            ID Data
                        </label>

                        <input
                            type="text"
                            value={id}
                            onChange={handleChange}
                            placeholder="Masukkan ID..."
                            className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-red-500"
                        />
                    </div>

                    <button
                        onClick={() => handleDelete(id)}
                        className="w-full bg-red-600 hover:bg-red-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                    >
                        Delete
                    </button>

                </div>

            </div>

        </div>

        </>
    );
}

export default Delete;