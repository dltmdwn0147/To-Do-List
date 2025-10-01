import {
    AlertDialog,
    AlertDialogAction,
    AlertDialogCancel,
    AlertDialogContent,
    AlertDialogDescription,
    AlertDialogFooter,
    AlertDialogHeader,
    AlertDialogTitle,
    AlertDialogTrigger,
} from "@/components/ui/alert-dialog.tsx"
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"
import { DatePickerDemo } from "@/components/ui/datepicker"
import { Input } from "@/components/ui/input"

import { GoPlus } from "react-icons/go"; //  작업 추가 아이콘

const Addtodo = () => {
    return (
        <>
            <AlertDialog>
                <AlertDialogTrigger className="flex items-center gap-2 p-2 rounded-lg text-xl"><GoPlus /> 작업 추가</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle></AlertDialogTitle>
                        <AlertDialogDescription>
                            <Input type="email" placeholder="작업 이름" className="h-[50px] font-bold placeholder:text-lg"/>
                        </AlertDialogDescription>
                        <AlertDialogDescription>
                            <Input type="email" placeholder="작업 설명" />
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <div className="flex gap-4">
                        <DatePickerDemo />
                        <Select>
                            <SelectTrigger className="w-[90px]">
                                <SelectValue placeholder="Theme" />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectItem value="light">대학교</SelectItem>
                            </SelectContent>
                        </Select>
                    </div>

                    <AlertDialogFooter>
                        <AlertDialogCancel>취소</AlertDialogCancel>
                        <AlertDialogAction>작업 추가</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default Addtodo;