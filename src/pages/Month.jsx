import React from 'react';

import Todo from "@common/Todo"

const Month = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                다음
            </div>

            <div className='flex-1 p-2 pr-2 ml-4 overflow-y-auto scrollbar-thin'>
                <Todo />
            </div>
        </div>
    )
}

export default Month;