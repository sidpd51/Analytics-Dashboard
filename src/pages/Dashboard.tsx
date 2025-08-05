import { ChartArea } from "@/components/charts/ChartArea";
import { ChartBar } from "@/components/charts/ChartBar";
import { ChartLine } from "@/components/charts/ChartLine";
import { ChartPieDonutText } from "@/components/charts/ChartPieDonutText";
import { ChartRadialStacked } from "@/components/charts/ChartRadialStacked";
import { ChartRadialText } from "@/components/charts/ChartRadialText";

function Dashboard() {
  return (
    <div className="grid grid-cols-3 gap-3 mt-2 grid-rows-4">
      <div className="">
        <ChartPieDonutText />
      </div>
      <div className="">
        <ChartRadialText />
      </div>
      <div className="">
        <ChartRadialStacked />
      </div>
      <div className="">
        <ChartArea />
      </div>
      <div className="">
        <ChartBar />
      </div>
      <div className="">
        <ChartLine />
      </div>
    </div>
  );
}

export default Dashboard