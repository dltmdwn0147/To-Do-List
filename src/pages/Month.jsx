import React from 'react';
import { month_data } from '../Data'

import Todo from "@common/Todo"

const Month = () => {
    const getLastDayOfCurrentMonth = () => {
        const today = new Date();
        const year = today.getFullYear();
        const month = today.getMonth();

        // month + 1로 다음 달을 지정하고, 0일을 넣으면 이번 달 마지막 날짜가 됩니다.
        const lastDayOfMonth = new Date(year, month + 1, 0);
        return lastDayOfMonth.getDate();
    }
    
    console.log(getLastDayOfCurrentMonth());


    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                다음
            </div>

            <div className='flex-1 p-2 pr-2 ml-4 overflow-y-auto scrollbar-thin'>
                <Todo data={month_data}/>
            </div>
        </div>
    )
}

export default Month;