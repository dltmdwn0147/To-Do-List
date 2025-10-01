import { Button } from "@/components/ui/button"

const Completed = () => {
    return(
        <div className="flex gap-4 items-center bg-black pl-4 pr-2 rounded-lg h-[50px]">
            <div className='text-white'>
                1개의 작업이 완료됐습니다.
            </div>
            
            <Button variant="destructive" className="text-black font-extrabold">실행 취소</Button>
        </div>
    )
}

export default Completed;