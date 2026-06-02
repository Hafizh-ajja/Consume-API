/* eslint-disable react-hooks/set-state-in-effect */
import Navbar from '../components/Navbar'
import '../styles/App.css'
import { getData } from '../utils/api';
import { useEffect, useState } from 'react';

// Tugas 31

function Home() {
  const [users, setUsers] = useState([]);

  const fetchUsers = async () => {
    try {
      const users = await getData();
      setUsers(users);

    } catch (error) {
      console.log(error);
    }
  }

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      <Navbar />

      <div className="min-h-screen bg-gray-100 p-8">
        <div className="max-w-4xl mx-auto">
          
          <h1 className="text-4xl font-bold text-center text-blue-600 mb-2">
            Ini adalah Halaman Home
          </h1>

          <h2 className="text-xl text-center text-gray-600 mb-8">
            Belajar GET API
          </h2>

          <div className="grid gap-6">
            {users.map((user) => (
              <div
                key={user.id}
                className="bg-white shadow-md rounded-2xl p-6 hover:shadow-xl transition duration-300"
              >
                <h4 className="text-2xl font-semibold text-gray-800 mb-3">
                  {user.name}
                </h4>

                <p className="text-gray-600">
                  <span className="font-bold">Username:</span> {user.username}
                </p>

                <p className="text-gray-600 mt-1">
                  <span className="font-bold">Email:</span> {user.email}
                </p>
              </div>
            ))}
          </div>

        </div>
      </div>
    </>
  )
}

export default Home