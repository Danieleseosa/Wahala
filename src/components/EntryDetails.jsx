import React from "react";
import background from "../assets/Background.png";
import dot from "../assets/Frame 2087325182.png";
import rectangle from "../assets/Rectangle 1.png";
import icon from "../assets/icon.png";

const EntryDetails = () => {
  return (
    <div className="w-[630px] borde mx-auto mt-[68px] flex items-start">
      <img src={background} alt="" />
      <div className="flex flex-col items-center text-start pl-[11px]">
        <div className=" flex flex-col gap-[19px] borde">
          <div className="flex justify-between">
            <div className="flex gap-[8px]">
              <p className="font-bold text-[15px] text-[#000000]">
                nerd_talks_show
              </p>
              <p className="rounded-[16px] bg-[#CEE07D] py-[4px] px-[8px] font-normal text-[12px] text-[#000000]">
                Economy
              </p>
              <p className="text-[#999999] text-[15px] font-normal">14h</p>
            </div>

            <div>
              <img src={dot} alt="" />
            </div>
          </div>

          <div className="flex flex-col gap-[8px]">
            <h2 className="text-[#515151] text-[20px] font-semibold">
              Fuel Subsidy Removal - My Daily Struggle
              {/* nesting title here */}
            </h2>
            <p className="text-[#676767] text-[16px] font-normal pr-[70px]">
              Since the fuel subsidy was removed, my transport costs have
              skyrocketed. Getting to work is becoming unbearable and eating
              into my meager salary. How are others coping?
              {/* nesting description here */}
            </p>
          </div>

          <div>
            <img src={rectangle} alt="" />
            {/* nesting media here */}
          </div>

          <div>
            <div className="flex gap-[6px]">
              <img src={icon} alt="" />
              <p>Lagos, Nigeria</p>
            </div>

            <div className="text-white">
                the review count is supposed to be here 
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default EntryDetails;
