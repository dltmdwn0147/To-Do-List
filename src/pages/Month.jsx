import React, { useRef, useState } from 'react';

import { ArrowUpIcon } from "lucide-react"
import { month_data } from '../Data'
import Todo from "@common/Todo"
import Addtodo from "@common/Addtodo"
import { Button } from "@ui/button"

const Month = () => {
    const scrollContainerRef = useRef(null);
    const [isButtonVisible, setIsButtonVisible] = useState(false);

    const handleScrollToTop = () => {
        if (scrollContainerRef.current) {
            scrollContainerRef.current.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        }
    };

    const handleScroll = () => {
        if (scrollContainerRef.current) {
            const { scrollTop } = scrollContainerRef.current;
            
            if (scrollTop > 200) {
                setIsButtonVisible(true);
            } else {
                setIsButtonVisible(false);
            }
        }
    };

    return(
        <>
            <div className="flex h-full p-2">
                <div className='flex justify-center h-full w-[10%] text-2xl p-2 font-bold'>
                    다음
                </div>

                <div ref={scrollContainerRef} onScroll={handleScroll} className='flex-1 pr-2 ml-4 overflow-y-auto scrollbar-thin'>
                    {month_data.map(dayData => (
                        <div key={dayData.date} className="mb-8">
                            <h3 className="text-xl font-semibold p-2 border-b-2 mb-4">
                                {dayData.date}
                            </h3>
                            {dayData.todos ? (
                                <Todo data={dayData.todos} />
                            ) : (
                                <Addtodo />
                            )}
                        </div>
                    ))}

                    {isButtonVisible && (
                        <div className="flex justify-center mt-4 sticky bottom-4">
                            <Button variant="outline" size="icon" aria-label="Submit" onClick={handleScrollToTop}>
                                <ArrowUpIcon />
                            </Button>
                        </div>
                    )}
                </div>
            </div>
        </>
    )
}

export default Month;

