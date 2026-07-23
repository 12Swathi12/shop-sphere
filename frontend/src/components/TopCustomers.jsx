const TopCustomers = ({ customers }) => {
    return (
        <div className="bg-white p-6 rounded-lg shadow-md">
            <h3 className="text-lg font-bold mb-4 text-gray-800">Top 5 Customers</h3>
            <div className="overflow-x-auto">
                <table className="min-w-full text-left text-sm whitespace-nowrap">
                    <thead className="uppercase tracking-wider border-b-2 dark:border-neutral-600 bg-gray-50">
                        <tr>
                            <th scope="col" className="px-6 py-4">Name</th>
                            <th scope="col" className="px-6 py-4">Email</th>
                            <th scope="col" className="px-6 py-4 text-center">Orders</th>
                            <th scope="col" className="px-6 py-4 text-right">Total Spent</th>
                        </tr>
                    </thead>
                    <tbody>
                        {customers.map((customer) => (
                            <tr key={customer._id} className="border-b dark:border-neutral-600 hover:bg-gray-100 transition duration-150">
                                <td className="px-6 py-4 font-medium">{customer.name}</td>
                                <td className="px-6 py-4 text-gray-500">{customer.email}</td>
                                <td className="px-6 py-4 text-center">{customer.orderCount}</td>
                                <td className="px-6 py-4 text-right font-bold text-green-600">₹{customer.totalSpending.toFixed(2)}</td>
                            </tr>
                        ))}
                        {customers.length === 0 && (
                            <tr>
                                <td colSpan="4" className="text-center py-4">No data available</td>
                            </tr>
                        )}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default TopCustomers;
