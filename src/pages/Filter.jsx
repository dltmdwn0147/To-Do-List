import React from 'react';

import Todo from '@common/Todo';
import Addtodo from '@common/Addtodo';
import Addfilter from '@common/Addfilter';
import { filter_data } from '../Data'

import { AiOutlineNumber } from "react-icons/ai";

const Filter = () => {
    return(
        <div className="flex h-full p-2">
            <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                필터
            </div>

            <div className='flex-1 pr-2 ml-4 overflow-y-auto scrollbar-thin'>
                {filter_data.map(data => (
                    <div key={data.filter_id} className="mb-8">
                        <div className="flex gap-2 items-center text-xl font-semibold p-2 border-b-2 mb-4">
                            <AiOutlineNumber /> {data.filter_name}
                        </div>
                        {data.todos ? (
                            <Todo data={data.todos} />
                        ) : (
                            <Addtodo />
                        )}
                    </div>
                ))}
                <Addfilter />
            </div>
        </div>
    )
}

export default Filter;