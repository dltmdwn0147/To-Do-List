// 필터 데이터
export const filters = [
    {
        filter_id: 1,
        filter_name: "대학교",
        created_at: "2025-10-01",
    },
    {
        filter_id: 2,
        filter_name: "연구실",
        created_at: "2025-10-01",
    },
    {
        filter_id: 3,
        filter_name: "개인 일정",
        created_at: "2025-10-02",
    },
    {
        filter_id: 4,
        filter_name: "약속",
        created_at: "2025-10-08",
    },
]
// 할 일 데이터
export const todos = [
    {
        todo_id: 1,
        filter_id: 1,
        title: "캡스톤 디자인 회로 설계",
        content : "23동 연구실",
        is_complete: true,
        due_date: "2025-10-05",
        created_at: "2025-10-01",
    },
    {
        todo_id: 2,
        filter_id: 1,
        title: "캡스톤 디자인 회로 해석",
        content : "23동 연구실",
        is_completed: false,
        due_date: "2025-10-10",
        created_at: "2025-10-01",
    },
    {
        todo_id: 3,
        filter_id: 3,
        title: "명절 기념 선물 챙겨드리기",
        content : "본가",
        is_completed: false,
        due_date: "2025-10-04",
        created_at: "2025-10-03",
    },
    {
        todo_id: 4,
        filter_id: 2,
        title: "교수님 메일 드리기",
        content : "연구실",
        is_completed: false,
        due_date: "2025-10-08",
        created_at: "2025-10-07",
    },
    {
        todo_id: 5,
        filter_id: 3,
        title: "집으로 주문한 책상 체크하기",
        content : "본가",
        is_completed: true,
        due_date: "2025-10-09",
        created_at: "2025-10-08",
    },
]

// 관리함 페이지 데이터
export const inbox_data = todos.map(todo => {
    const filter = filters.find(f => f.filter_id === todo.filter_id);
    const formattedDate = new Date(todo.due_date).toLocaleDateString('ko-KR');

    return {
        todo_id: todo.todo_id,
        filter_id: todo.filter_id,
        title: todo.title,
        content: todo.content ? todo.content : null,
        // 서로 다른 필드명을 일관된 is_completed로 정규화
        is_completed: typeof todo.is_completed === 'boolean' ? todo.is_completed : !!todo.is_completed,
        due_date: formattedDate,
        created_at: todo.created_at,
        filter_name: filter ? filter.filter_name : null,
    }
})

// 오늘 페이지 데이터
export const today_data = todos
    .filter(todo => {
        const dueDate = new Date(todo.due_date)
        const today = new Date()
        
        return dueDate.getFullYear() === today.getFullYear() &&
                dueDate.getMonth() === today.getMonth() &&
                dueDate.getDate() === today.getDate();
    })
    .map(todo => {
        const filter = filters.find(f => f.filter_id === todo.filter_id);
        const formattedDate = new Date(todo.due_date).toLocaleDateString('ko-KR');

        return {
            todo_id: todo.todo_id,
            filter_id: todo.filter_id,
            title: todo.title,
            content: todo.content ? todo.content : null,
            is_completed: typeof todo.is_completed === 'boolean' ? todo.is_completed : !!todo.is_completed,
            due_date: formattedDate,
            created_at: todo.created_at,
            filter_name: filter ? filter.filter_name : null,
        }
})

// 다음 페이지 데이터
const today = new Date();  // 현재 날짜 및 시간
const year = today.getFullYear();  // 현재 년도
const monthIndex = today.getMonth(); // 현재 월(0-indexed)

// 다음 달의 0번째 날짜를 구하면 이번 달의 마지막 날짜가 됩니다.
const daysInMonth = new Date(year, monthIndex + 1, 0).getDate();

// 결과 예시: { "2025-10-04": [{...}], "2025-10-05": [{...}] }
const groupedTodos = todos.reduce((acc, todo) => {
    const date = todo.due_date;
    if (!acc[date]) {
        acc[date] = []; // 해당 날짜의 배열이 없으면 새로 생성
    }
    
    // 원본 todo 데이터에 filter_name을 추가하는 등 원하는 형태로 가공합니다.
    const filter = filters.find(f => f.filter_id === todo.filter_id);
    const formattedDate = new Date(todo.due_date).toLocaleDateString('ko-KR');
    
    const processedTodo = {
        ...todo, // 원본 todo의 모든 속성을 복사
        due_date: formattedDate,
        filter_name: filter ? filter.filter_name : null,
    };

    acc[date].push(processedTodo);
    return acc;
}, {});

export const month_data = Array.from({ length: daysInMonth }, (_, i) => {
    const day = i + 1;
    
    // "2025-10-04" 형식의 날짜 문자열을 만듭니다.
    const dateString = `${year}-${String(monthIndex + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    
    // 미리 정리해둔 groupedTodos 객체에서 해당 날짜의 할 일 목록을 찾습니다.
    // 데이터가 있으면 해당 배열을, 없으면 null을 할당합니다.
    const todosForDay = groupedTodos[dateString] || null;

    return {
        date: dateString, // YYYY-MM-DD 형식의 날짜
        todos: todosForDay
    };
});

// 필터 페이지 데이터
export const filter_data = filters.map(filter => {
    const matchTodo = todos
        .filter(todo => todo.filter_id === filter.filter_id)
        .map(todo => {
            return {
                ...todo,
                filter_name: filter.filter_name
            };
        });

    return {
        ...filter,
        todos: matchTodo
    };
});

export const chart_data = filters.map(filter => {
    const todosForFilter = todos.filter(todo => todo.filter_id === filter.filter_id);
    
    const completedTodos = todosForFilter.filter(todo => todo.is_complete || todo.is_completed);

    const completionRate = todosForFilter.length > 0
        ? (completedTodos.length / todosForFilter.length) * 100
        : 0;

    return {
        name: filter.filter_name,
        rate: Math.round(completionRate)
    };
});