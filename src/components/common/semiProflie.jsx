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
} from "@ui/alert-dialog.tsx"
import { Button } from "@ui/button.tsx"


const semiProfile = () => {
    return(
        <AlertDialog>
            <AlertDialogTrigger>Open</AlertDialogTrigger>
            <AlertDialogContent>
                <AlertDialogHeader className="border-b pb-10">
                    <AlertDialogTitle className="flex justify-center border-b pb-5 font-extrabold text-2xl">프로필</AlertDialogTitle>
                    <div className="pt-6 space-y-5">
                        <div className="flex items-center gap-5">
                            <AlertDialogDescription className="text-xl text-black font-bold w-1/4">
                                이름
                            </AlertDialogDescription>
                            <AlertDialogDescription className="text-lg text-black">
                                이승주
                            </AlertDialogDescription>
                            <Button variant="outline" className="ml-auto">수정</Button>
                        </div>

                        <div className="flex items-center gap-5">
                            <AlertDialogDescription className="text-xl text-black font-bold w-1/4">
                                이메일
                            </AlertDialogDescription>
                            <AlertDialogDescription className="text-lg text-black">
                                dltmdwn0147@naver.com
                            </AlertDialogDescription>
                            <Button variant="outline" className="ml-auto">수정</Button>
                        </div>
                        
                        <div className="flex items-center gap-5">
                            <AlertDialogDescription className="text-xl text-black font-bold w-1/4">
                                총 작업량
                            </AlertDialogDescription>
                            <AlertDialogDescription className="text-lg text-black">
                                3/10
                            </AlertDialogDescription>
                        </div>
                    </div>
                    </AlertDialogHeader>
                <AlertDialogFooter className="mt-2">
                    <AlertDialogCancel className='w-full'>닫기</AlertDialogCancel>
                </AlertDialogFooter>
            </AlertDialogContent>
        </AlertDialog>
    )
}

export default semiProfile;