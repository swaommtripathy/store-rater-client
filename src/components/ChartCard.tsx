import { Line } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, PointElement, LineElement, Title, Tooltip, Legend);

export const ChartCard = ({ title, labels, data }: { title: string; labels: string[]; data: number[] }) => {
  const chartData = {
    labels,
    datasets: [
      {
        label: title,
        data,
        fill: true,
        tension: 0.3,
        borderColor: '#6366F1',
        backgroundColor: 'rgba(99,102,241,0.08)',
        pointRadius: 3,
      },
    ],
  };

  const options = {
    responsive: true,
    plugins: { legend: { display: false } },
    scales: {
      x: { grid: { display: false } },
      y: { grid: { color: 'rgba(15,23,42,0.04)' } },
    },
  } as any;

  return (
    <div className="bg-white p-6 rounded-2xl border border-slate-100 shadow-[0_10px_30px_rgba(0,0,0,0.03)]">
      <p className="text-sm font-black text-slate-400 uppercase tracking-wider mb-3">{title}</p>
      <Line data={chartData} options={options} />
    </div>
  );
};

export default ChartCard;
