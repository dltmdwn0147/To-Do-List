// shadcn의 Command 사용, 검색 기능
import { Command, 
        CommandEmpty, 
        CommandGroup, 
        CommandInput, 
        CommandItem, 
        CommandList, 
        CommandSeparator 
        } from "@ui/command.tsx"
// shadcn의 Dialog 사용, 창 띄우기
import { Dialog, 
        DialogContent, 
        DialogDescription, 
        DialogHeader, 
        DialogTitle, 
        DialogTrigger, 
        } from "@ui/dialog.tsx"


import { CiSearch } from "react-icons/ci"; //  검색 아이콘

const Search = () => {
    return(
        <Dialog>
            <DialogTrigger className="flex items-center gap-2 p-2 rounded-lg text-xl"><CiSearch /> 검색</DialogTrigger>
            <DialogContent className="p-2">
            <Command>
                    <CommandInput placeholder="검색할 키워드를 입력하시오." />
                    <CommandList>
                        <CommandEmpty>No results found.</CommandEmpty>
                        <CommandGroup heading="작업">
                        <CommandItem>Calendar</CommandItem>
                        <CommandItem>Search Emoji</CommandItem>
                        <CommandItem>Calculator</CommandItem>
                        </CommandGroup>
                        <CommandSeparator />
                        <CommandGroup heading="필터">
                        <CommandItem>Profile</CommandItem>
                        <CommandItem>Billing</CommandItem>
                        <CommandItem>Settings</CommandItem>
                        </CommandGroup>
                    </CommandList>
                </Command>
            </DialogContent>
        </Dialog>
    )
}

export default Search;