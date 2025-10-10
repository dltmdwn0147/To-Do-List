import React, { Suspense, lazy } from 'react';
import { chart_data } from '../../Data'

const Chart = lazy(() => import('react-apexcharts'));
const FilterChart = () => {
    const series = chart_data.map(data => data.rate);
    const labels = chart_data.map(data => data.name);
    
    const options = {
        chart: {
            height: 350,
            type: 'radialBar',
        },
        plotOptions: {
            radialBar: {
                hollow: {  // 도넛 차트의 중간의 빈 공간
                    margin: 0,
                    size: '60%',  // 구멍 크기
                    background: '#fff',  // 배경색
                    imageOffsetX: 0,
                    imageOffsetY: 0,
                    position: 'front',
                },
                track: {  // 트랙 게이지, 실제 데이터 값
                    background: '#fff',  // 트랙 배경색
                    strokeWidth: '100%',  // 트랙 두께
                    margin: 0, 
                    // dropShadow: {  // 그림자 효과
                    //     enabled: true,
                    //     top: -3,
                    //     left: 0,
                    //     blur: 4,
                    //     opacity: 0.35
                    // }
                },
                dataLabels: {  // 데이터 정보 이름표
                    show: true,
                    name: {  // 'Basketball' 라벨
                        offsetY: -10,
                        show: true,
                        color: '#888',
                        fontSize: '17px'
                    },
                    value: {  // '67' 라벨
                        formatter: function(val) {
                            return parseInt(val);
                        },
                        color: '#111',
                        fontSize: '36px',
                        show: true,
                    }
                }
            }
        },
        // 각 데이터(series)에 해당하는 라벨
        labels: labels,
        stroke: {
            lineCap: 'round'
        },
        // title: {
        //     text: '필터 별 완료율',
        //     align: 'center',
        //     offsetY: -10,         // 위에서 5px만큼 아래로 이동
        //     style: {
        //         fontSize: '20px',
        //         fontWeight: 'bold',
        //         color: 'black'
        //     }
        // },
    };

    return (
        <div>
            {/* Suspense를 사용하여 차트 컴포넌트가 로드될 때까지 fallback UI를 보여줍니다. */}
            <Suspense fallback={<div>차트 로딩 중...</div>}>
                <Chart
                    options={options}
                    series={series}
                    type="radialBar"
                    width="100%"
                    height={380}
                />
            </Suspense>
        </div>
    );
};

export default FilterChart;