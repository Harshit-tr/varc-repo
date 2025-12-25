import { useEffect, useState } from "react";
import type { FormEvent } from "react";
import { FaEye, FaEyeSlash, FaFacebookF, FaInstagram, FaLinkedinIn, FaYoutube } from "react-icons/fa";


export default function LoginPage() {
    const [username, setUsername] = useState<string>("");
    const [password, setPassword] = useState<string>("");
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [error, setError] = useState<string>("");

    const correctUsername = "hrmangukiya3494@gmail.com";
    const correctPassword = "#Training@2025";

    const handleLogin = (e: FormEvent<HTMLFormElement>) => {
        e.preventDefault();

        if (!username && !password) {
            setError("Username and Password required");
            return;
        } else if (!username) {
            setError("Username required");
            return;
        } else if (!password) {
            setError("Password required");
            return;
        }

        if (username !== correctUsername || password !== correctPassword) {
            setError("Wrong username or password");
        } else {
            setError("");
            alert("Login Successful");
        }
    };


    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => setError(""), 2000);
            return () => clearTimeout(timer);
        }
    }, [error]);

    return (
        <div className="min-h-screen grid grid-cols-1 md:grid-cols-2 relative">

            <div className="hidden md:block relative">
                <video
                    autoPlay
                    loop
                    muted
                    className="absolute inset-0 w-full h-full object-cover"
                >
                    <source src="../images/Christmas Animation.mp4" type="video/mp4" />
                </video>
                <div className="absolute inset-0 "></div>
            </div>

            {error && (
                <div className="absolute top-4 right-4 bg-red-700 text-white px-4 py-2 rounded-lg shadow-lg animate-fadeInOut z-50">
                    {error}
                </div>
            )}

            <div className="flex items-center justify-center px-4">
                <form
                    onSubmit={handleLogin}
                    className="w-full max-w-md bg-white/10 backdrop-blur-lg rounded-3xl p-6 relative"
                >
                    <div className="text-center mb-6">
                        <img src="../images/logo.png" alt="logo" className="mx-auto w-40 mb-4" />
                        <h2 className="text-2xl">Dhruvi Bakery</h2>
                    </div>

                    <div className="mb-4 relative">

                        <input
                            type="text"
                            value={username}
                            onChange={(e) => setUsername(e.target.value)}
                            className="w-full px-4 py-2 border border-gray-300 text-gray-500 rounded-3xl focus:border-sky-400 focus:ring-0 outline-none"
                            placeholder="Username"
                        />
                    </div>


                    <div className="mb-4 relative">

                        <input
                            type={showPassword ? "text" : "password"}
                            value={password}
                            onChange={(e) => setPassword(e.target.value)}
                            className="w-full px-4 py-2 pr-10 border border-gray-300 text-gray-500 rounded-3xl focus:border-sky-400 focus:ring-0 outline-none"
                            placeholder="Password"
                        />
                        <button
                            type="button"
                            onClick={() => setShowPassword(!showPassword)}
                            className="absolute right-5 top-3.5 text-gray-600 hover:text-black"
                        >
                            {showPassword ? <FaEye /> : <FaEyeSlash />}
                        </button>
                    </div>

                    <div className="text-center mt-4 mb-3 space-x-40">
                        <a href="#" className="text-sm text-blue-600 underline">
                            Forgot Password
                        </a>
                        <a href="#" className="text-sm text-blue-600 underline">
                            Not Your Store?
                        </a>
                    </div>

                    <button
                        type="submit"
                        className="w-1/2 mx-auto block bg-sky-500 text-white py-2 rounded-2xl hover:bg-sky-600 transition"
                    >
                        Sign In
                    </button>

                    <div className="text-center mt-4 mb-3 flex justify-center items-center gap-x-6">
                        <span className="text-sm">New to Vasy?</span>
                        <a href="#" className="text-sm text-blue-600 underline">
                            Signup to continue
                        </a>
                    </div>

                    <p className="text-center mt-4 mb-3">
                        <span className="text-lg text-gray-800">Want insider tips & updates? Follow us:</span>
                    </p>
                    <div className="flex justify-center items-center space-x-4 mt-4">
                        <a href="https://instagram.com" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white">
                            <FaInstagram />
                        </a>

                        <a href="https://facebook.com" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white">
                            <FaFacebookF />
                        </a>

                        <a href="https://linkedin.com" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white">
                            <FaLinkedinIn />
                        </a>

                        <a href="https://youtube.com" target="_blank" rel="noopener noreferrer"
                            className="w-8 h-8 flex items-center justify-center rounded-full bg-gray-800 text-white hover:bg-gray-700 transition">
                            <FaYoutube />
                        </a>
                    </div>

                </form>
            </div>


            <style>
                {`
          @keyframes fadeInOut {
            0% { opacity: 0; transform: translateY(-10px); }
            10% { opacity: 1; transform: translateY(0); }
            90% { opacity: 1; transform: translateY(0); }
            100% { opacity: 0; transform: translateY(-10px); }
          }
          .animate-fadeInOut {
            animation: fadeInOut 2s ease forwards;
          }
        `}
            </style>
        </div>
    );
}
