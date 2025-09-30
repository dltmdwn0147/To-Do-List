import React from 'react';
import { Outlet } from 'react-router-dom';
import Sidebar from '@layout/Sidebar';
import Header from '@layout/Header';

const MainLayout = () => {
    return(
        <div className="flex h-screen bg-gray-100">
            <div className="w-1/6 bg-shite shodow-md border-r-2">
                <Sidebar />
            </div>

            <div className='flex-1 flex flex-col'>
                <header className='bg-white shadow-sm p-4'>
                    <Header />
                </header>

                <main className='flex-1 p-6 overflow-y-auto'>
                    {/* 자식 라우트의 컴포넌트 렌더링 위치 */}
                    <div className="w-full h-full bg-white rounded-lg shadow-md p-4">
                        <Outlet />
                    </div>
                </main>
            </div>
        </div>
    )
}

export default MainLayout;