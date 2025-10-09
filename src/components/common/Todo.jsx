import React from 'react';
// import { useOutletContext } from 'react-router-dom';

import Addtodo from '@common/Addtodo';
import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";

// 나중에 데이터 불러와서 사용할 때는 이미 관리함(날짜가 가까운 순), 오늘(당일 날짜), 다음(날짜별) 별로 데이터가 완성되어 있는 상태로 프론트로 넘어올거라서 코드 구조 조금 변동 있음

const Todo = ({ data }) => {
    // const { handleOpenCompleted } = useOutletContext();
    return(
        <div className="space-y-4">
            {data
                .map((item) => (
                    <div key={item.todo_id} className="border-b pb-2 space-y-2">
                        <div className="flex gap-2 items-center">
                            <Checkbox id={`${item.todo_id}`} className="mt-0.5" />
                            {/* onClick={() => handleOpenCompleted()} */}
                            <div className="font-bold">
                                {item.title}
                            </div>
                        </div>
                        {item.content && <div className="pl-6">{item.content}</div>}
                        <div className="pl-6">{item.due_date}</div>
                        <div className="pl-6 flex items-center justify-between">
                            <span>{item.filter_name}</span>
                            <Button variant="outline">수정</Button>
                        </div>
                    </div>
                ))}
            <Addtodo />
        </div>
    )
}

export default Todo;