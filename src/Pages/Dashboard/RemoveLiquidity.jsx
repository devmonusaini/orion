import { Settings } from "lucide-react";
import React, { useState } from "react";

const RemoveLiquidity = () => {
  const [value, setValue] = useState(0);

  // Button click handler
  const handleButtonClick = (percent) => {
    setValue(Number(percent.toFixed(2))); // keep as float number
  };

  return (
    <div className="max-w-[1000px] w-full mx-auto flex flex-col py-4">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:gap-20 gap-10 ">
        <div className="w-full flex justify-start items-start flex-col ">
          <div className="w-full p-6 rounded-2xl flex flex-col justify-center items-center bg-[#172762] gap-4 overflow-hidden">
            {/* ==== Main Form Content ==== */}
            <div className="w-full flex justify-between items-center ">
              <p className="text-base text-textColor3">Remove Liquidity</p>
              <button className="p-1 text-textColor3 hover:text-textColor4">
                <Settings />
              </button>
            </div>

            <div className="w-full flex flex-col gap-4">
              <div className="w-full flex flex-col gap-1">
                <label className="text-sm text-textColor3">Pool Address</label>
                <input
                  type="text"
                  placeholder="Enter Pool Address"
                  className="w-full rounded-xl bg-inputBg p-2.5 outline-none text-textColor4"
                />
              </div>

              {/* ==== Range Slider ==== */}
              <div className="w-full flex flex-col gap-2 justify-start items-start bg-inputBg rounded-xl p-3">
                <h2 className="text-base text-textColor4 font-semibold">
                  Remove Amount
                </h2>

                <label className="text-7xl text-textColor4 my-5 font-light">
                  <span>{value.toFixed(2)}%</span>
                </label>

                <input
                  type="range"
                  min={0}
                  max={100}
                  step={0.01} // 👈 allows float values like 2.7, 50.67, etc.
                  value={value}
                  onChange={(e) => setValue(Number(e.target.value))}
                  className="w-full h-2 rounded-lg appearance-none  custom-slider"
                  style={{
                    background: `linear-gradient(to right, 
                      #3BD0D8 0%, 
                      #3BD0D8 ${value}%, 
                      #2e3168 ${value}%, 
                      #2e3168 100%)`,
                  }}
                />

                {/* ==== Preset Buttons ==== */}
                <div className="w-full flex justify-between items-center gap-2 my-2">
                  {[25, 50, 75, 100].map((percent) => (
                    <button
                      key={percent}
                      onClick={() => handleButtonClick(percent)}
                      className="px-4 py-1.5 rounded-lg text-base font-medium text-textColor shadow-sm shadow-borderColor bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]"
                    >
                      {percent === 100 ? "Max" : `${percent}%`}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button className="w-full px-6 py-2 text-sm text-textColor rounded-lg hover:opacity-90 shadow-sm shadow-borderColor bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]">
              Remove Liquidity
            </button>
          </div>
        </div>

        {/* ==== Right Side Info ==== */}
        <div>
          <h1 className="text-textColor4 text-2xl leading-[32px] font-semibold">
            How To Remove Liquidity
          </h1>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            Enter the Pool Address where your liquidity is stored.
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            The pool address is the "pair address" listed on your tokens Dexscreener page.
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            Select the amount of liquidity you want to remove using the slider or quick options (25%, 50%, 75%, MAX).
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            Click the “Remove Liquidity” button and approve the transaction in your wallet.
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            Once confirmed, your share of the tokens will be returned to your wallet.
          </p>
        </div>
      </div>
    </div>
  );
};

export default RemoveLiquidity;
