import { useState, useEffect, useContext } from 'react';
import api from '../services/api';
import socket from '../services/socket';
import AuthContext from '../context/AuthContext';
import StatCard from '../components/StatCard';
import SalesChart from '../components/SalesChart';
import TopCustomers from '../components/TopCustomers';
import OrdersTable from '../components/OrdersTable';

const Dashboard = () => {
    const { user, logout } = useContext(AuthContext);
    const [revenue, setRevenue] = useState(0);
    const [monthlySales, setMonthlySales] = useState([]);
    const [topCustomers, setTopCustomers] = useState([]);
    const [showAllOrders, setShowAllOrders] = useState(false);
    const [connected, setConnected] = useState(socket.connected);

    const fetchData = async () => {
        try {
            const revenueRes = await api.get('/analytics/revenue');
            setRevenue(revenueRes.data.totalRevenue);

            const salesRes = await api.get('/analytics/monthly-sales');
            setMonthlySales(salesRes.data);

            const customersRes = await api.get('/analytics/top-customers');
            setTopCustomers(customersRes.data);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        }
    };

    useEffect(() => {
        fetchData();

        // Connection status
        const onConnect = () => setConnected(true);
        const onDisconnect = () => setConnected(false);

        socket.on('connect', onConnect);
        socket.on('disconnect', onDisconnect);

        // Real-time listener
        socket.on('newOrder', (order) => {
            console.log('New order received:', order);
            fetchData();
        });

        socket.on('ordersUpdated', (data) => {
            console.log('Database Change Detected:', data);
            fetchData();
        });

        socket.on('ordersDeleted', () => fetchData());

        return () => {
            socket.off('connect', onConnect);
            socket.off('disconnect', onDisconnect);
            socket.off('newOrder');
            socket.off('ordersUpdated');
            socket.off('ordersDeleted');
        };
    }, []);

    const createTestOrder = async () => {
        try {
            await api.post('/orders', {
                product: "Sample Product",
                amount: Math.floor(Math.random() * 500) + 50,
                status: 'completed'
            });
        } catch (error) {
            console.error('Error creating test order:', error);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Navbar */}
            <nav className="bg-white shadow">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between h-16">
                        <div className="flex items-center space-x-4">
                            <h1 className="text-2xl font-bold text-primary">ShopSphere Admin</h1>
                            <div className="flex items-center bg-gray-100 px-3 py-1 rounded-full border border-gray-200">
                                <span className={`h-2 w-2 rounded-full mr-2 ${connected ? 'bg-green-500 animate-pulse' : 'bg-red-500'}`}></span>
                                <span className="text-xs font-semibold text-gray-600 uppercase tracking-tighter">
                                    {connected ? 'Live Data' : 'Offline'}
                                </span>
                            </div>
                        </div>
                        <div className="flex items-center space-x-4">
                            <span className="text-gray-700 hidden sm:inline">Welcome, {user?.name}</span>
                            <button onClick={createTestOrder} className="bg-secondary text-white px-4 py-2 rounded-lg text-sm font-semibold hover:bg-green-600 transition-colors shadow-sm">
                                + Test order
                            </button>
                            <button onClick={logout} className="text-red-500 hover:text-red-700 font-bold ml-2">Logout</button>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Content */}
            <main className="max-w-7xl mx-auto py-6 sm:px-6 lg:px-8">
                <div className="px-4 py-6 sm:px-0">

                    {/* Stat Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                        <StatCard
                            title="Total Revenue"
                            value={`₹${revenue.toLocaleString()}`}
                            color="border-indigo-500"
                            icon={<span className="text-2xl">₹</span>}
                        />
                        {/* Placeholders for other stats if needed */}
                        <StatCard
                            title="Total Orders"
                            value={monthlySales.reduce((acc, curr) => acc + (curr.totalSales || 0), 0) / 50} // Rough estimate
                            color="border-blue-500"
                            icon={<span className="text-2xl">#</span>}
                        />
                        <StatCard
                            title="Active Users"
                            value={topCustomers.length}
                            color="border-green-500"
                            icon={<span className="text-2xl">@</span>}
                        />
                    </div>

                    {/* Charts & Tables */}
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-8">
                        <div className="bg-white p-6 rounded-lg shadow-md">
                            <SalesChart data={monthlySales} />
                        </div>
                        <TopCustomers customers={topCustomers} />
                    </div>

                    {/* All Orders Button & Table */}
                    <div className="mt-8">
                        <div className="flex justify-end mb-4">
                            <button
                                onClick={() => setShowAllOrders(prev => !prev)}
                                className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700 transition duration-150"
                            >
                                {showAllOrders ? 'Hide All Orders' : 'View All Orders'}
                            </button>
                        </div>
                        {showAllOrders && <OrdersTable />}
                    </div>
                </div>
            </main>
        </div>
    );
};

export default Dashboard;
