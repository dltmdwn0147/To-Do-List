import React from 'react';
import { inbox_data } from '../Data'

import Todo from "@common/Todo"

const Inbox = () => {
    
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center w-[10%] text-2xl p-2 font-bold'>
                관리함
            </div>

            <div className='flex-1 p-2 pr-2 ml-4 overflow-y-auto scrollbar-thin'>
                <Todo data={inbox_data} />
            </div>
        </div>
    )
}

export default Inbox;