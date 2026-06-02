import Navbar from "../components/Navbar";

function NotFound() {

    return (
        <>
            <Navbar />

            <div className="min-h-screen bg-gradient-to-br from-gray-900 via-black to-gray-800 flex items-center justify-center px-6">

                <div className="text-center bg-white/10 backdrop-blur-lg border border-white/20 rounded-3xl p-10 shadow-2xl max-w-xl w-full">

                    <h1 className="text-7xl font-extrabold text-red-500 mb-4">
                        404
                    </h1>

                    <h2 className="text-3xl font-bold text-white mb-4">
                        Not Found
                    </h2>

                    <h4 className="text-lg italic text-gray-300 mb-4">
                        "orang yang anda tunggu sudah bersama dengan yang dia mau"
                    </h4>

                    <p className="text-gray-400 mb-8">
                        Halaman yang anda cari tidak ditemukan.
                    </p>

                    <button
                        onClick={() => window.history.back()}
                        className="bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-xl font-semibold transition duration-300"
                    >
                        Kembali
                    </button>

                </div>

            </div>
        </>
    );
}

export default NotFound;