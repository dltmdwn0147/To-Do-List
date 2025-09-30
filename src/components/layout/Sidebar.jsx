import React from 'react';
import { NavLink } from 'react-router-dom'; // Link 대신 NavLink를 사용하면 활성화 스타일을 주기 편합니다.

import { CgProfile } from "react-icons/cg"; // 프로필 아이콘
import { IoMdArrowDropdown } from "react-icons/io"; //  프로필 드랍 메뉴 버튼 아이콘
import { RiInbox2Line } from "react-icons/ri"; // 관리함 아이콘
import { IoCalendarNumberSharp } from "react-icons/io5"; // 오늘 아이콘
import { FaCalendarAlt } from "react-icons/fa"; // 다음 아이콘
import { MdKeyboardCommandKey } from "react-icons/md"; // 필터 아이콘
import { TbChartPie2 } from "react-icons/tb"; // 차트 아이콘
import { IoChatbubbles } from "react-icons/io5"; // 챗봇 아이콘

import Profile from "@common/Profile";
import Addtodo from "@common/Addtodo";
import Search from "@common/Search";

const Sidebar = () => {
    // NavLink 활성화 시 적용할 스타일
    const activeStyle = {
        backgroundColor: '#759EFF',
        color: '#4f46e5',
        fontWeight: 'bold',
    };

    return (
        <div className="gap-2 p-2">
            <nav className="flex flex-col space-y-2">
                <Profile />
                <Addtodo />
                <Search />
                <NavLink to="/inbox" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><RiInbox2Line />관리함</NavLink>
                <NavLink to="/today" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><IoCalendarNumberSharp />오늘</NavLink>
                <NavLink to="/month" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><FaCalendarAlt />다음</NavLink>
                <NavLink to="/filter" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><MdKeyboardCommandKey />필터</NavLink>
                <NavLink to="/chart" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><TbChartPie2 />차트</NavLink>
                <NavLink to="/chatbot" style={({ isActive }) => (isActive ? activeStyle : undefined)} className="flex items-center gap-2 p-2 rounded-lg text-xl"><IoChatbubbles />챗봇</NavLink>
            </nav>
        </div>
    );
};

export default Sidebar;