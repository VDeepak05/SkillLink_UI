import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { GraduationCap, Store, Sun, Moon } from "lucide-react";
import { useAuth } from "../context/AuthContext";
import { motion } from "framer-motion";
import JobHunt from "../images/JobHunt.svg";

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const [darkMode, setDarkMode] = useState(true);

    // Load saved theme
    useEffect(() => {
        const savedTheme = localStorage.getItem("theme");

        if (savedTheme === "light") {
            setDarkMode(false);
        } else {
            setDarkMode(true);
        }
    }, []);

    const toggleTheme = () => {
        const newMode = !darkMode;
        setDarkMode(newMode);
        localStorage.setItem("theme", newMode ? "dark" : "light");
    };

    const handleLogin = (role) => {
        login(role);
        navigate(role === "student" ? "/jobs" : "/retailer");
    };

    return (
        <div
            className={`min-h-screen transition-all duration-700 
      flex items-center justify-center px-6 relative overflow-hidden
      ${darkMode
                    ? "dark-animated-gradient"
                    : "bg-gradient-to-br from-emerald-50 via-white to-green-100"
                }`}
        >
            {/* 🌙 Toggle Button */}
            <button
                onClick={toggleTheme}
                className={`absolute top-6 right-6 z-50 
                   backdrop-blur-xl 
                   p-3 rounded-full 
                   border transition-all duration-300 hover:scale-110
                   ${darkMode
                        ? "bg-white/10 border-white/20"
                        : "bg-white/70 border-gray-300"
                    }`}
            >
                {darkMode ? (
                    <Sun className="text-yellow-400" size={20} />
                ) : (
                    <Moon className="text-slate-800" size={20} />
                )}
            </button>

            <div className="relative z-10 max-w-6xl w-full flex flex-col md:flex-row items-center justify-between gap-16">

                {/* LEFT SIDE */}
                <motion.div
                    initial={{ x: -80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex-1 text-center md:text-left"
                >
                    <motion.img
                        src={JobHunt}
                        alt="Student working"
                        className="w-80 md:w-96 mx-auto md:mx-0"
                        animate={{ y: [0, -12, 0] }}
                        transition={{ duration: 5, repeat: Infinity }}
                    />

                    <h1
                        className={`text-4xl md:text-5xl font-extrabold mt-6 transition-colors duration-500 ${darkMode ? "text-white" : "text-gray-900"
                            }`}
                    >
                        StudentWorks
                    </h1>

                    <p
                        className={`mt-4 text-lg transition-colors duration-500 ${darkMode ? "text-gray-300" : "text-gray-600"
                            }`}
                    >
                        Connect, work, and earn while you learn.
                    </p>
                </motion.div>

                {/* RIGHT SIDE - CARD */}
                <motion.div
                    initial={{ x: 80, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ duration: 1 }}
                    className="flex-1 max-w-md w-full"
                >
                    <motion.div
                        animate={{ y: [0, -6, 0] }}
                        transition={{ duration: 6, repeat: Infinity }}
                        className={`relative backdrop-blur-2xl rounded-3xl p-10 
                       border shadow-xl space-y-6 transition-all duration-500
                       ${darkMode
                                ? "bg-white/10 border-white/20"
                                : "bg-white/80 border-gray-200"
                            }`}
                    >
                        {/* Student Option */}
                        <div
                            onClick={() => handleLogin("student")}
                            className={`flex items-center gap-4 p-5 
                         rounded-2xl hover:scale-105
                         transition-all duration-300 cursor-pointer
                         ${darkMode
                                    ? "bg-white/5 border border-white/10 hover:border-emerald-400"
                                    : "bg-white border border-gray-200 hover:border-emerald-400"
                                }`}
                        >
                            <div
                                className={`p-3 rounded-full ${darkMode
                                        ? "bg-emerald-500/20"
                                        : "bg-emerald-100"
                                    }`}
                            >
                                <GraduationCap
                                    className={`h-6 w-6 ${darkMode ? "text-emerald-400" : "text-emerald-600"
                                        }`}
                                />
                            </div>

                            <div>
                                <h3
                                    className={`text-lg font-bold transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    I am a Student
                                </h3>
                                <p
                                    className={`text-sm transition-colors duration-300 ${darkMode ? "text-gray-300" : "text-gray-500"
                                        }`}
                                >
                                    Find part-time jobs nearby
                                </p>
                            </div>
                        </div>

                        {/* Retailer Option */}
                        <div
                            onClick={() => handleLogin("retailer")}
                            className={`flex items-center gap-4 p-5 
                         rounded-2xl hover:scale-105
                         transition-all duration-300 cursor-pointer
                         ${darkMode
                                    ? "bg-white/5 border border-white/10 hover:border-emerald-400"
                                    : "bg-white border border-gray-200 hover:border-emerald-400"
                                }`}
                        >
                            <div
                                className={`p-3 rounded-full ${darkMode
                                        ? "bg-emerald-500/20"
                                        : "bg-emerald-100"
                                    }`}
                            >
                                <Store
                                    className={`h-6 w-6 ${darkMode ? "text-emerald-400" : "text-emerald-600"
                                        }`}
                                />
                            </div>

                            <div>
                                <h3
                                    className={`text-lg font-bold transition-colors duration-300 ${darkMode ? "text-white" : "text-gray-900"
                                        }`}
                                >
                                    I am a Retailer
                                </h3>
                                <p
                                    className={`text-sm transition-colors duration-300 ${darkMode ? "text-gray-300" : "text-gray-500"
                                        }`}
                                >
                                    Post jobs and hire students
                                </p>
                            </div>
                        </div>

                    </motion.div>
                </motion.div>

            </div>
        </div>
    );
};

export default Login;