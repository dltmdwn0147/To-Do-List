import React from 'react';

import Addtodo from '@common/Addtodo'

const Inbox = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                관리함
            </div>

            <div className='flex-1'>
                <Addtodo />
            </div>
        </div>
    )
}

export default Inbox;