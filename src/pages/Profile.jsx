import Navbar from "../components/Navbar";
import { useState } from "react";
import { createData } from "../utils/api";

// Tugas 32

function Profile() {

    const [form, setForm] = useState({
        nama: "",
        email: ""
    });

    const handleChange = (event) => {
        setForm({
            ...form,
            [event.target.name]: event.target.value
        });
    }

    const handleSubmit = async (event) => {
        event.preventDefault();

        try {
            const data = await createData(form);
            console.log(data);

            alert("Data Berhasil Disimpan");

            setForm({
                nama: "",
                email: ""
            });

        } catch (error) {
            alert(error);
        }
    }

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">
                
                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">
                    
                    <h2 className="text-3xl font-bold text-center text-blue-600 mb-2">
                        Halaman Profile
                    </h2>

                    <p className="text-center text-gray-500 mb-6">
                        Belajar POST API
                    </p>

                    <form onSubmit={handleSubmit} className="space-y-5">

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Nama
                            </label>

                            <input
                                type="text"
                                name="nama"
                                value={form.nama}
                                onChange={handleChange}
                                placeholder="Masukkan nama..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <div>
                            <label className="block text-gray-700 font-semibold mb-2">
                                Email
                            </label>

                            <input
                                type="email"
                                name="email"
                                value={form.email}
                                onChange={handleChange}
                                placeholder="Masukkan email..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                        >
                            Simpan
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default Profile;