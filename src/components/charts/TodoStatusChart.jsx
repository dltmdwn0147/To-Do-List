// src/components/charts/TodoStatusChart.tsx

import Chart from 'react-apexcharts';
// import { ApexOptions } from 'apexcharts';

// 자바스크립트 사용자는 이 줄을 삭제하거나, 
// 단순히 const options = { ... } 로 작성하면 됩니다.
const options = {
    // 차트의 라벨을 설정합니다. 데이터 순서와 일치해야 합니다.
    labels: ['완료된 할 일', '남은 할 일'],
    
    // 차트의 색상을 설정합니다.
    colors: ['#00E396', '#FF4560'],

    // 차트가 반응형으로 동작하도록 설정합니다.
    responsive: [{
        breakpoint: 480,
        options: {
        chart: {
            width: 200
        },
        legend: {
            position: 'bottom'
        }
        }
    }]
};

// 실제 차트에 표시될 데이터입니다.
// 나중에는 이 부분을 Supabase에서 가져온 실제 데이터로 교체하게 됩니다.
const series = [12, 8]; // 예: 완료 12개, 미완료 8개

const TodoStatusChart = () => {
    return (
        <div className="donut-chart">
        <Chart
            options={options}
            series={series}
            type="donut" // 차트 종류를 '도넛'으로 지정
            width="380" // 차트 너비
        />
        </div>
    );
};

export default TodoStatusChart;