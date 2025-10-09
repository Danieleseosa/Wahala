import React, { useState } from "react";
import wahala from "../assets/Logosystem.png";
import right from "../assets/layout-right.png";
import left from "../assets/ticket-02.png";
import category from "../assets/Category.png";
import notification from "../assets/Notification.png";
import bell from "../assets/bell-01.png";
import Add from "../assets/Plus.png";
import profile from "../assets/Ellipse 1.png";
import { Link } from "react-router-dom";

const NavBar = () => {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const toggleCollapse = () => {
    setIsCollapsed(!isCollapsed);
  };
  return (
    <div className="relative">
      <div
        className={`flex flex-col gap-[20px]  ${
          isCollapsed ? "w-[120px]" : "w-[250px]"
        }  px-[24px] pt-[8px] pb-[48px] bg-[#FFFFFF] border fixed h-screen`}
      >
        <div className="flex items-center justify-between py-[21px]">
          {!isCollapsed && <img src={wahala} alt="" />}
          <div onClick={toggleCollapse} className="cursor-pointer">
            {isCollapsed ? (
              <img src={right} alt="collapsed icon " />
            ) : (
              <img src={left} alt="expand icon" />
            )}
          </div>
        </div>
        <div className="text-start flex flex-col">
          <div className="flex gap-[8px] bg-[#F0F5D7] py-[8px] px-[16px] items-center">
            <img src={category} alt="" />
            {!isCollapsed && (
              <p className="font-normal text-[16px] text-[#8A8A8A]">Overview</p>
            )}
          </div>
          <div className="flex gap-[8px] py-[8px] px-[16px] items-center">
            <img src={notification} alt="" />
            {!isCollapsed && (
              <p className="font-normal text-[16px] text-[#8A8A8A]">Search</p>
            )}
          </div>

          <div className="flex gap-[8px] py-[8px] px-[16px] items-center">
            <img src={bell} alt="" />
            {!isCollapsed && (
              <p className="font-normal text-[16px] text-[#8A8A8A]">
                Notification
              </p>
            )}
          </div>

          <Link to="/create">
            {" "}
            <div className="flex gap-[8px] py-[8px] px-[16px] items-center">
              <img src={Add} alt="" />
              {!isCollapsed && (
                <p className="font-normal text-[16px] text-[#8A8A8A]">
                  Add New Post
                </p>
              )}
            </div>
          </Link>

          <div className="flex gap-[8px] py-[8px] px-[16px] items-center">
            <img src={profile} alt="" />
            {!isCollapsed && (
              <p className="font-normal text-[16px] text-[#8A8A8A]">Profile</p>
            )}
          </div>
        </div>
      </div>

      {/* =========================================== */}
      <div className="flex h-[80px] items-center border border-b-[#CFCFCF] border-x-[White] border-t-[White] bg-[#FFFFFF]">
        <div className="flex ml-[563px] gap-[8px]">
          <p className="p-[10px] font-boldtext-[20px] text-[#515151]">
            Explore
          </p>
          <p className="p-[10px] font-boldtext-[20px] text-[#515151]">
            Solutions
          </p>
          <p className="p-[10px] font-boldtext-[20px] text-[#515151]">
            Heatmaps
          </p>
          <p className="p-[10px] font-boldtext-[20px] text-[#515151]">
            Painindex
          </p>
        </div>
        <div className="flex gap-[12px] rounded-[72px] bg-[#084834] py-[12px] px-[24px] text-[white] w-[210px] justify-center ml-[355px] mr-[48px]">
          <button className="text-[16px] font-medium">Login Account</button>
        </div>
      </div>
    </div>
  );
};

export default NavBar;
