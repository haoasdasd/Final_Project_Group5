import { Pie } from "react-chartjs-2";
import {
  Chart as ChartJS,
  ArcElement,
  Tooltip,
  Legend,
} from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

interface Props {
  completed: number;
  processing: number;
  overdue: number;
}

export const TaskStatusChart = ({
  completed,
  processing,
  overdue,
}: Props) => {
  const total = completed + processing + overdue;

  // nếu tổng = 0 thì hiển thị 1 slice "Không có dữ liệu"
  const data = {
    labels: total === 0 
      ? ["Không có dữ liệu"] 
      : ["Hoàn thành", "Đang xử lý", "Quá hạn"],

    datasets: [
      {
        data:
          total === 0
            ? [1] // ép giá trị tối thiểu
            : [completed, processing, overdue],

        backgroundColor:
          total === 0
            ? ["#e5e7eb"] // gray
            : ["#4ade80", "#facc15", "#f87171"],
      },
    ],
  };

  return (
    <div className="bg-white p-4 rounded-xl shadow-md h-[350px] flex flex-col justify-center">
      <h3 className="text-center mb-4 font-medium text-gray-700">
        Biểu đồ trạng thái task
      </h3>

      <div className="flex justify-center">
        <div className="w-64 h-64">
          <Pie data={data} />
        </div>
      </div>
    </div>
  );
};
