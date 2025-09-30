import Addtodo from '@common/Addtodo'
import { Checkbox } from "@/components/ui/checkbox"
import { Button } from "@/components/ui/button"

const TodayTodo = ({ date, todos }) => {
    const todolist = todos ?? [
        {
        todo_id: 1,
        todoName: "할 일 이름 1",
        todoText: "할 일 설명 1",
        todoDate: "2025. 10. 1.",
        todoFilter: "대학교"
        },
        {
            todo_id: 2,
            todoName: "할 일 이름 2",
            todoText: "할 일 설명 2",
            todoDate: "2025. 10. 2.",
            todoFilter: "대학교"
        },
        {
            todo_id: 3,
            todoName: "할 일 이름 3",
            todoText: "할 일 설명 3",
            todoDate: "2025. 10. 2.",
            todoFilter: "대학교"
        },
        {
            todo_id: 4,
            todoName: "할 일 이름 4",
            todoText: "할 일 설명 4",
            todoDate: "2025. 10. 3.",
            todoFilter: "대학교"
        }
    ]

    const filteredTodos = date ? todolist.filter((item) => item.todoDate === date) : todolist;


    return(
        <div className="space-y-4">
            {filteredTodos
                .map((item) => (
                    <div key={item.todo_id} className="border-b pb-2 space-y-2">
                        <div className="flex gap-2 items-center">
                            <Checkbox id={`${item.todo_id}`} className="mt-0.5"/>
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
                ))
            }
            <Addtodo />
        </div>
    )
}

export default TodayTodo;