import { Bar } from 'react-chartjs-2';
import {
    Chart as ChartJS,
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend,
} from 'chart.js';

ChartJS.register(
    CategoryScale,
    LinearScale,
    BarElement,
    Title,
    Tooltip,
    Legend
);

const SalesChart = ({ data }) => {
    // Data format expected: [{ _id: { month: 1, year: 2023 }, totalSales: 1000 }, ...]

    const formattedData = {
        labels: data.map(item => `${item._id.month}/${item._id.year}`),
        datasets: [
            {
                label: 'Monthly Sales',
                data: data.map(item => item.totalSales),
                backgroundColor: 'rgba(79, 70, 229, 0.6)',
                borderColor: 'rgba(79, 70, 229, 1)',
                borderWidth: 1,
            },
        ],
    };

    const options = {
        responsive: true,
        plugins: {
            legend: {
                position: 'top',
            },
            title: {
                display: true,
                text: 'Monthly Sales Revenue',
            },
        },
    };

    return <Bar options={options} data={formattedData} />;
};

export default SalesChart;
