import React from 'react';
import { Outlet } from 'react-router-dom';

import Sidebar from '@layout/Sidebar';
import Header from '@layout/Header';
import Completed from '@common/Completed';

const MainLayout = () => {
    // const [OpenCompleted, setOpenCompleted] = useState(false);

    // const handleOpenCompleted = () => {
    //     setOpenCompleted(OpenCompleted ? false : true);
    //     console.log(OpenCompleted);
    // }

    return(
        <div className="flex h-screen bg-gray-100">
            <div className="w-1/6 bg-shite shodow-md border-r-2">
                <Sidebar />
            </div>
            {/* <div className="absolute z-index ml-2 mb-2 bottom-0"><Completed /></div> */}

            <div className='flex-1 flex flex-col'>
                <header className='bg-white shadow-sm p-4'>
                    <Header />
                </header>

                <main className='flex-1 p-6 overflow-y-auto'>
                    {/* 자식 라우트의 컴포넌트 렌더링 위치 */}
                    <div className="w-full h-full bg-white rounded-lg shadow-md p-4">
                        <Outlet />
                        {/* context={{handleOpenCompleted}} */}
                    </div>
                </main>
            </div>
        </div>
    )
}

export default MainLayout;