import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

import Login from '@pages/Login';
import Inbox from '@pages/Inbox';
import Today from '@pages/Today';
import Month from '@pages/Month';
import Chart from '@pages/Chart';
import Chatbot from '@pages/Chatbot';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route index path="/" element={<Login />}></Route>
        <Route index path="/inbox" element={<Inbox />}></Route>
        <Route index path="/today" element={<Today />}></Route>
        <Route index path="/month" element={<Month />}></Route>
        <Route index path="/chart" element={<Chart />}></Route>
        <Route index path="/chatbot" element={<Chatbot />}></Route>
      </Routes>
    </BrowserRouter>
  )
}

export default App