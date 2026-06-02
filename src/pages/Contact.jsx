/* eslint-disable no-unused-vars */
import Navbar from "../components/Navbar";
import { useState } from "react";
import { updateData } from "../utils/api";

function Contact() {

    const [from, setForm] = useState({
        id: "",
        name: "",
        email: ""
    });

    const handleChange = (event) => {
        const { name, value } = event.target;

        setForm({
            ...from,
            [name]: value
        });
    }

    const handleUpdate = async (event) => {
        event.preventDefault();

        try {
            const response = await updateData(from.id, {
                name: from.name,
                email: from.email
            });

            console.log(response);

            alert("Data berhasil diupdate");

            setForm({
                id: "",
                name: "",
                email: ""
            });

        } catch (error) {
            alert("Terjadi kesalahan saat mengupdate data");
        }
    };

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gray-100 flex items-center justify-center p-6">

                <div className="bg-white shadow-xl rounded-2xl p-8 w-full max-w-md">

                    <h2 className="text-3xl font-bold text-center text-purple-600 mb-2">
                        Halaman Contact
                    </h2>

                    <p className="text-center text-gray-500 mb-6">
                        Belajar PUT API
                    </p>

                    <form onSubmit={handleUpdate} className="space-y-5">

                        <div>
                            <label
                                htmlFor="id"
                                className="block text-gray-700 font-semibold mb-2"
                            >
                                ID
                            </label>

                            <input
                                type="text"
                                id="id"
                                name="id"
                                value={from.id}
                                onChange={handleChange}
                                placeholder="Masukkan ID..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="name"
                                className="block text-gray-700 font-semibold mb-2"
                            >
                                Name
                            </label>

                            <input
                                type="text"
                                id="name"
                                name="name"
                                value={from.name}
                                onChange={handleChange}
                                placeholder="Masukkan nama..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <div>
                            <label
                                htmlFor="email"
                                className="block text-gray-700 font-semibold mb-2"
                            >
                                Email
                            </label>

                            <input
                                type="email"
                                id="email"
                                name="email"
                                value={from.email}
                                onChange={handleChange}
                                placeholder="Masukkan email..."
                                className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:outline-none focus:ring-2 focus:ring-purple-500"
                            />
                        </div>

                        <button
                            type="submit"
                            className="w-full bg-purple-600 hover:bg-purple-700 text-white font-semibold py-3 rounded-xl transition duration-300"
                        >
                            Update
                        </button>

                    </form>

                </div>

            </div>
        </>
    );
}

export default Contact;