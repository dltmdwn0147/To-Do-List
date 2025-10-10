import React from 'react';

import FilterChart from '@charts/FilterChart';
import PeriodChart from '@charts/PeriodChart';

const Chart = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                차트
            </div>

            <div className='flex justify-center items-center gap-40 flex-1 ml-4'>
                <div className="">
                    <PeriodChart className="w-full"/>
                    <div className="font-bold text-xl justify-center">
                        날짜 별 완료율
                    </div>
                </div>
                <div>
                    <FilterChart />
                    <div>
                        필터 별 완료율
                    </div>
                </div>
            </div>
        </div>
    )
}

export default Chart;