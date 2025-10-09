import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from '@pages/Login';
import Inbox from '@pages/Inbox';
import Today from '@pages/Today';
import Month from '@pages/Month';
import Filter from '@pages/Filter';
import Chart from '@pages/Chart';
import Chatbot from '@pages/Chatbot';
import MainLayout from '@layout/MainLayout';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        {/* <Route index path="/" element={<Login />}></Route> */}

        <Route element={<MainLayout />}>
          <Route index path="/" element={<Inbox />}></Route>
          <Route index path="/today" element={<Today />}></Route>
          <Route index path="/month" element={<Month />}></Route>
          <Route index path="/filter" element={<Filter />}></Route>
          <Route index path="/chart" element={<Chart />}></Route>
          <Route index path="/chatbot" element={<Chatbot />}></Route>
        </Route>

        <Route path='*' element={<div>페이지를 찾을 수 없습니다.</div>} />
      </Routes>
    </BrowserRouter>
  )
}

export default App