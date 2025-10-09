import React from 'react';
import { month_data } from '../Data'

import Todo from "@common/Todo"
import Addtodo from "@common/Addtodo"

const Month = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                다음
            </div>
            
            <div className='flex-1 overflow-y-auto scrollbar-thin pr-2'>
                {month_data.map(dayData => (
                    <div key={dayData.date} className="mb-8"> {/* 각 날짜 섹션 사이에 간격을 줍니다. */}
                        
                        {/* 날짜를 제목으로 표시합니다. */}
                        <h3 className="text-xl font-semibold p-2 border-b-2 mb-4">
                            {dayData.date}
                        </h3>
                        {dayData.todos ? (
                            <Todo data={dayData.todos} />
                        ) : (
                            <Addtodo />
                        )}
                    </div>
                ))}
            </div>
        </div>
    )
}

export default Month;