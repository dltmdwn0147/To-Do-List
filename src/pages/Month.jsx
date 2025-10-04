import React from 'react';

import Todo from "@common/Todo"

const Month = () => {
    const todolist = [
        {
            todo_id: 1,
            todoName: "할 일 이름 1",
            todoText: "할 일 설명 1",
            todoDate: "2025. 10. 1.",
            todoFilter: "대학교",
            is_Completed: false
        },
        {
            todo_id: 2,
            todoName: "할 일 이름 2",
            todoText: "할 일 설명 2",
            todoDate: "2025. 10. 2.",
            todoFilter: "대학교",
            is_Completed: false
        },
        {
            todo_id: 3,
            todoName: "할 일 이름 3",
            todoText: "할 일 설명 3",
            todoDate: "2025. 10. 2.",
            todoFilter: "대학교",
            is_Completed: false
        },
        {
            todo_id: 4,
            todoName: "할 일 이름 4",
            todoText: "할 일 설명 4",
            todoDate: "2025. 10. 3.",
            todoFilter: "대학교",
            is_Completed: false
        },
        {
            todo_id: 5,
            todoName: "할 일 이름 5",
            todoText: "할 일 설명 5",
            todoDate: "2025. 10. 5.",
            todoFilter: "대학교",
            is_Completed: false
        }
    ]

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
                <Todo />
            </div>
        </div>
    )
}

export default Month;