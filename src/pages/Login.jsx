import React from 'react';
import { useNavigate } from 'react-router-dom';
import { GraduationCap, Store } from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();

    const handleLogin = (role) => {
        login(role);
        if (role === 'student') {
            navigate('/jobs');
        } else {
            navigate('/retailer');
        }
    };

    return (
        <div className="min-h-screen bg-white flex flex-col justify-center py-12 sm:px-6 lg:px-8 relative overflow-hidden">
            {/* Background blobs */}
            <div className="absolute top-0 right-0 -mr-20 -mt-20 w-80 h-80 rounded-full bg-olive-50 blur-3xl opacity-50"></div>
            <div className="absolute bottom-0 left-0 -ml-20 -mb-20 w-80 h-80 rounded-full bg-blue-50 blur-3xl opacity-50"></div>

            <div className="sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="flex justify-center mb-6">
                    <div className="bg-olive-100 p-3 rounded-2xl">
                        <GraduationCap className="h-10 w-10 text-olive-600" />
                    </div>
                </div>
                <h2 className="mt-2 text-center text-3xl font-extrabold text-gray-900 tracking-tight">
                    StudentWorks
                </h2>
                <p className="mt-2 text-center text-sm text-gray-500">
                    Connect, work, and earn while you learn.
                </p>
            </div>

            <div className="mt-8 sm:mx-auto sm:w-full sm:max-w-md relative z-10">
                <div className="bg-white py-8 px-4 shadow-xl shadow-gray-200/50 sm:rounded-2xl sm:px-10 space-y-4 border border-gray-100">
                    <div
                        onClick={() => handleLogin('student')}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-olive-500 hover:bg-olive-50/30 transition-all cursor-pointer group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="bg-olive-100 p-3 rounded-full group-hover:bg-olive-200 transition-colors">
                                <GraduationCap className="h-6 w-6 text-olive-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">I am a Student</h3>
                                <p className="text-sm text-gray-500">Find part-time jobs nearby</p>
                            </div>
                        </div>
                    </div>

                    <div
                        onClick={() => handleLogin('retailer')}
                        className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:border-gray-900 hover:bg-gray-50 transition-all cursor-pointer group"
                    >
                        <div className="flex items-center gap-4">
                            <div className="bg-gray-100 p-3 rounded-full group-hover:bg-gray-200 transition-colors">
                                <Store className="h-6 w-6 text-gray-600" />
                            </div>
                            <div>
                                <h3 className="text-lg font-bold text-gray-900">I am a Retailer</h3>
                                <p className="text-sm text-gray-500">Post jobs and hire students</p>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Login;
