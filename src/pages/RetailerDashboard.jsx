import React from 'react';
import { Plus, Users, ShoppingBag, TrendingUp } from 'lucide-react';
import { Link } from 'react-router-dom';

const RetailerDashboard = () => {
    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Header */}
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-2xl font-bold text-gray-900">Dashboard</h1>
                    <p className="text-gray-500">Welcome back, Fresh Mart Supermarket</p>
                </div>
                <Link
                    to="/retailer/post-job"
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg font-medium hover:bg-blue-700 transition-colors flex items-center gap-2 shadow-md"
                >
                    <Plus className="h-5 w-5" />
                    Post New Job
                </Link>
            </div>

            {/* Stats Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-blue-100 rounded-lg">
                            <ShoppingBag className="h-6 w-6 text-blue-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Active Jobs</p>
                            <h3 className="text-2xl font-bold text-gray-900">3</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-indigo-100 rounded-lg">
                            <Users className="h-6 w-6 text-indigo-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Total Applicants</p>
                            <h3 className="text-2xl font-bold text-gray-900">12</h3>
                        </div>
                    </div>
                </div>
                <div className="bg-white p-6 rounded-xl border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-4">
                        <div className="p-3 bg-green-100 rounded-lg">
                            <TrendingUp className="h-6 w-6 text-green-600" />
                        </div>
                        <div>
                            <p className="text-sm text-gray-500">Views Today</p>
                            <h3 className="text-2xl font-bold text-gray-900">45</h3>
                        </div>
                    </div>
                </div>
            </div>

            {/* Active Jobs List */}
            <div className="bg-white rounded-xl border border-gray-100 shadow-sm overflow-hidden">
                <div className="p-6 border-b border-gray-100">
                    <h2 className="text-lg font-bold text-gray-900">Active Listings</h2>
                </div>
                <div className="divide-y divide-gray-100">
                    {[1, 2, 3].map((job) => (
                        <div key={job} className="p-6 hover:bg-gray-50 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                            <div>
                                <h3 className="font-semibold text-gray-900">Evening Cashier</h3>
                                <p className="text-sm text-gray-500">Posted 2 days ago • 4 Applicants</p>
                                <div className="flex gap-2 mt-2">
                                    <span className="px-2 py-1 bg-green-100 text-green-700 text-xs font-medium rounded-full">Active</span>
                                    <span className="px-2 py-1 bg-gray-100 text-gray-600 text-xs font-medium rounded-full">Evening Shift</span>
                                </div>
                            </div>
                            <div className="flex gap-3">
                                <button className="text-gray-600 hover:text-blue-600 font-medium text-sm">Edit</button>
                                <button className="bg-white border border-gray-300 text-gray-700 px-4 py-2 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors">
                                    View Applicants
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </div>
    );
};

export default RetailerDashboard;
