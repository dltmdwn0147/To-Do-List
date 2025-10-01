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
import { Input } from "@/components/ui/input"
import { GoPlus } from "react-icons/go"; //  필터 추가 아이콘

const Addfilter = () => {
    return(
        <>
            <AlertDialog>
                <AlertDialogTrigger className="flex items-center gap-2 p-2 rounded-lg text-xl"><GoPlus /> 필터 추가</AlertDialogTrigger>
                <AlertDialogContent>
                    <AlertDialogHeader>
                        <AlertDialogTitle></AlertDialogTitle>
                        <AlertDialogDescription>
                            <Input type="email" placeholder="필터 이름" className="h-[50px] font-bold placeholder:text-lg"/>
                        </AlertDialogDescription>
                    </AlertDialogHeader>

                    <AlertDialogFooter>
                        <AlertDialogCancel>취소</AlertDialogCancel>
                        <AlertDialogAction>필터 추가</AlertDialogAction>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default Addfilter;