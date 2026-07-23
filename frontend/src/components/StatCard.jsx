const StatCard = ({ title, value, icon, color }) => {
    return (
        <div className={`p-6 rounded-lg shadow-md bg-white border-l-4 ${color}`}>
            <div className="flex items-center justify-between">
                <div>
                    <p className="text-gray-500 text-sm font-medium uppercase">{title}</p>
                    <p className="text-3xl font-bold text-gray-800">{value}</p>
                </div>
                <div className={`p-3 rounded-full ${color.replace('border-', 'bg-').replace('-500', '-100')} text-${color.split('-')[1]}-600`}>
                    {icon}
                </div>
            </div>
        </div>
    );
};

export default StatCard;
