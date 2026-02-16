import React, { useState } from 'react';
import FilterPanel from '../components/FilterPanel';
import JobCard from '../components/JobCard';
import { Search } from 'lucide-react';

const MOCK_JOBS = [
    {
        id: 1,
        title: 'Evening Cashier',
        shopName: 'Fresh Mart Supermarket',
        shopType: 'Supermarket',
        location: 'Indiranagar',
        shift: 'Evening',
        days: 'Mon-Fri',
        salary: 400,
        distance: 2.5,
    },
    {
        id: 2,
        title: 'Weekend Sales Assistant',
        shopName: 'Trends Clothing',
        shopType: 'Clothing Store',
        location: 'Koramangala',
        shift: 'Flexible',
        days: 'Sat-Sun',
        salary: 600,
        distance: 4.2,
    },
    {
        id: 3,
        title: 'Bakery Helper',
        shopName: 'Oven Fresh',
        shopType: 'Bakery',
        location: 'HSR Layout',
        shift: 'Morning',
        days: 'Daily',
        salary: 350,
        distance: 1.8,
    },
    {
        id: 4,
        title: 'Cafe Server',
        shopName: 'Brew & Sip',
        shopType: 'Cafe',
        location: 'Jayanagar',
        shift: 'Evening',
        days: 'Weekend',
        salary: 500,
        distance: 3.0,
    }
];

const Home = () => {
    const [searchTerm, setSearchTerm] = useState('');

    return (
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
            {/* Search Bar */}
            <div className="mb-10 text-center">
                <h1 className="text-4xl font-extrabold text-gray-900 mb-4 tracking-tight">Find data entry, retail & more <br /><span className="text-olive-500">part-time jobs</span> near you.</h1>
                <p className="text-gray-500 mb-8 text-lg">Earn money while gaining experience. Flexible shifts for students.</p>

                <div className="relative max-w-2xl mx-auto">
                    <input
                        type="text"
                        placeholder="Search for jobs (e.g. 'Cashier', 'HSR Layout')"
                        className="w-full pl-14 pr-4 py-4 rounded-2xl border border-gray-200 shadow-sm focus:border-olive-500 focus:ring-4 focus:ring-olive-500/10 outline-none transition-all text-lg"
                        value={searchTerm}
                        onChange={(e) => setSearchTerm(e.target.value)}
                    />
                    <Search className="absolute left-5 top-4.5 h-6 w-6 text-gray-400" />
                    <button className="absolute right-2.5 top-2.5 bg-olive-500 hover:bg-olive-600 text-white px-6 py-2 rounded-xl font-semibold transition-colors">
                        Search
                    </button>
                </div>
            </div>

            <div className="flex flex-col lg:flex-row gap-8">
                {/* Sidebar Filters */}
                <aside className="w-full lg:w-64 flex-shrink-0">
                    <FilterPanel />
                </aside>

                {/* Main Content */}
                <main className="flex-1">
                    <div className="flex justify-between items-center mb-6">
                        <h2 className="text-xl font-bold text-gray-900">Recommended for You</h2>
                        <span className="text-sm text-gray-500 font-medium bg-gray-100 px-3 py-1 rounded-full">{MOCK_JOBS.length} jobs found</span>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                        {MOCK_JOBS.map((job) => (
                            <JobCard key={job.id} job={job} />
                        ))}
                    </div>
                </main>
            </div>
        </div>
    );
};

export default Home;
