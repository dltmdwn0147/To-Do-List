import React, { Suspense, lazy } from 'react';

// ApexCharts 라이브러리를 동적으로 import하여 초기 로딩 성능을 최적화합니다.
const Chart = lazy(() => import('react-apexcharts'));

// 기본 선 그래프를 렌더링하는 React 컴포넌트
const PeriodChart = () => {

    // 1. 차트에 표시될 실제 데이터입니다.
    // name: 범례(legend)에 표시될 선의 이름
    // data: y축에 해당하는 값들의 배열
    const series = [
        {
            name: "해야 할 일",
            data: [1, 3, 2, 2, 1, 0, 1]
        },
        {
            name: "완료 할 일",
            data: [0, 1, 1, 2, 0, 0, 1]
        }
    ];

    // 2. 차트의 모든 시각적/기능적 설정을 담는 객체입니다.
    const options = {
        // 차트 기본 설정
        chart: {
            height: 350,
            type: 'line', // 차트 타입을 'line'으로 지정
            zoom: {
                enabled: false // 확대/축소 기능 비활성화
            },
            toolbar: {
                show: false // 다운로드, 확대 등 툴바 표시
            }
        },
        // 데이터 포인트에 대한 설정
        dataLabels: {
            enabled: false // 각 데이터 점 위에 값 표시 비활성화
        },
        // 선의 스타일 설정
        stroke: {
            curve: 'smooth' // 선을 직선('straight') 또는 부드러운 곡선('smooth')으로 설정
        },
        // // 차트 제목
        // title: {
        //     text: '날짜 별 완료율',
        //     align: 'center',
        //     offsetY: -5,         // 위에서 5px만큼 아래로 이동
        //     style: {
        //         fontSize: '20px',
        //         fontWeight: 'bold',
        //         color: 'black'
        //     }
        // },
        // 차트 배경 그리드
        grid: {
            row: {
                colors: ['#f3f3f3', 'transparent'], // 그리드 행 배경색을 교차로 설정
                opacity: 0.5
            },
        },
        // x축 설정
        xaxis: {
            // x축의 각 데이터 포인트에 해당하는 라벨
            categories: ['월', '화', '수', '목', '금', '토', '일'],
        }
    };

    return (
        <div>
            {/* Suspense는 Chart 컴포넌트가 로딩될 때까지 fallback UI를 보여줍니다. */}
            <Suspense fallback={<div>차트 로딩 중...</div>}>
                <Chart
                    options={options}
                    series={series}
                    type="line"
                    width="150%"
                    height={350}
                />
            </Suspense>
        </div>
    );
};

export default PeriodChart;