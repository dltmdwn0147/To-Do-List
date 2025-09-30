import {
    DropdownMenu,
    DropdownMenuContent,
    DropdownMenuItem,
    DropdownMenuLabel,
    DropdownMenuSeparator,
    DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"

import { CgProfile } from "react-icons/cg"; // 프로필 아이콘
import { IoMdArrowDropdown } from "react-icons/io"; //  프로필 드랍 메뉴 버튼 아이콘

const Profile = () => {
    return(
        <>
            <DropdownMenu>
                <DropdownMenuTrigger className="flex items-center gap-2 p-2 mt-2 mb-8 rounded-lg text-xl">
                    <CgProfile /> 프로필 <IoMdArrowDropdown />
                </DropdownMenuTrigger>
                <DropdownMenuContent>
                    <DropdownMenuLabel>나의 계정</DropdownMenuLabel>
                    <DropdownMenuSeparator />
                    <DropdownMenuItem>프로필</DropdownMenuItem>
                    <DropdownMenuItem>로그아웃</DropdownMenuItem>
                </DropdownMenuContent>
            </DropdownMenu>
        </>
    )
}

export default Profile;