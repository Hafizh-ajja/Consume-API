import { useNavigate } from 'react-router-dom'

function Navbar() {

    const navigate = useNavigate();

    return (
        <nav className="bg-white shadow-md px-6 py-4">
            
            <div className="max-w-5xl mx-auto flex flex-wrap gap-4 justify-center">
                
                <button
                    onClick={() => navigate("/")}
                    className="bg-blue-500 hover:bg-blue-600 text-white px-5 py-2 rounded-xl font-semibold transition duration-300"
                >
                    Home
                </button>

                <button
                    onClick={() => navigate("/profile")}
                    className="bg-green-500 hover:bg-green-600 text-white px-5 py-2 rounded-xl font-semibold transition duration-300"
                >
                    Profile
                </button>

                <button
                    onClick={() => navigate("/contact")}
                    className="bg-purple-500 hover:bg-purple-600 text-white px-5 py-2 rounded-xl font-semibold transition duration-300"
                >
                    Contact
                </button>

                <button
                    onClick={() => navigate("/not-found")}
                    className="bg-black hover:bg-gray-800 text-white px-5 py-2 rounded-xl font-semibold transition duration-300"
                >
                    Not Found
                </button>

                <button
                    onClick={() => navigate("/delete")}
                    className="bg-red-500 hover:bg-red-600 text-white px-5 py-2 rounded-xl font-semibold transition duration-300"
                >
                    Delete
                </button>

            </div>

        </nav>
    )
}

export default Navbar;