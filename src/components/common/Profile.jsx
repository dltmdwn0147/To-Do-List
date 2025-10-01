import React, { useState } from 'react';

import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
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
} from "@/components/ui/alert-dialog"
import { Button } from "@/components/ui/button";

import { CgProfile } from "react-icons/cg"; // 프로필 아이콘
import { IoMdArrowDropdown } from "react-icons/io"; //  프로필 드랍 메뉴 버튼 아이콘

const Profile = () => {
    const [openProfile, setOpenProfile] = useState(false);

    const handleOpenProfile = () => {
        setOpenProfile(openProfile ? false : true);
    }

    return(
        <>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 p-2 mt-2 mb-8 rounded-lg text-xl">
                    <CgProfile /> 프로필 <IoMdArrowDropdown />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>나의 계정</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem onClick={handleOpenProfile}>프로필</DropdownMenuItem>
                    <DropdownMenuItem>로그아웃</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>

            <AlertDialog open={openProfile}>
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
                        <AlertDialogCancel onClick={handleOpenProfile} className='w-full'>닫기</AlertDialogCancel>
                    </AlertDialogFooter>
                </AlertDialogContent>
            </AlertDialog>
        </>
    )
}

export default Profile;