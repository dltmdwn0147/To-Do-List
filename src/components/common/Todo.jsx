import React from 'react';
// import { useOutletContext } from 'react-router-dom';

import Addtodo from '@common/Addtodo';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

// 나중에 데이터 불러와서 사용할 때는 이미 관리함(날짜가 가까운 순), 오늘(당일 날짜), 다음(날짜별) 별로 데이터가 완성되어 있는 상태로 프론트로 넘어올거라서 코드 구조 조금 변동 있음

const TodayTodo = ({ date, todos }) => {
    // const { handleOpenCompleted } = useOutletContext();

    const todolist = todos ?? [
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
    const filteredTodos = date ? todolist.filter((item) => item.todoDate === date) : todolist;

    return(
        <div className="space-y-4">
            {filteredTodos
                .map((item) => (
                    <div key={item.todo_id} className="border-b pb-2 space-y-2">
                        <div className="flex gap-2 items-center">
                            <Checkbox id={`${item.todo_id}`} className="mt-0.5" />
                            {/* onClick={() => handleOpenCompleted()} */}
                            <div className="font-bold">
                                {item.todoName}
                            </div>
                        </div>
                        <div className="pl-6">{item.todoText}</div>
                        <div className="pl-6">{item.todoDate}</div>
                        <div className="pl-6 flex items-center justify-between">
                            <span>{item.todoFilter}</span>
                            <Button variant="outline">수정</Button>
                        </div>
                    </div>
                ))}
            <Addtodo />
        </div>
    )
}

export default TodayTodo;