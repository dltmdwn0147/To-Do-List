import React from 'react';

import Addfilter from '@common/Addfilter'
import Filtering from '@common/Filtering'

const Filter = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                필터
            </div>
            <Addfilter className='flex-1 ml-4'/>
            <Filtering />
        </div>
    )
}

export default Filter;