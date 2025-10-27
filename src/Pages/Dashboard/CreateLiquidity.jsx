import {
  ChevronDown,
  CircleAlert,
  Plus,
  Search,
  WalletMinimal,
  X,
} from "lucide-react";
import { useState } from "react";
import coin1 from "../../assets/5426.png";
import coin2 from "../../assets/3408.png";
import coin3 from "../../assets/825.png";
import { useLocation, useNavigate } from "react-router-dom";

const CreateLiquidity = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const [hovered, setHovered] = useState(0);
  const [value, setValue] = useState("");
  const [showPopup, setShowPopup] = useState(false);
  const [activeSelect, setActiveSelect] = useState(""); // "base" or "quote"
  const [selectedBaseToken, setSelectedBaseToken] = useState(null);
  const [selectedQuoteToken, setSelectedQuoteToken] = useState(null);

  const handleTokenSelect = (token) => {
    if (activeSelect === "base") {
      setSelectedBaseToken(token);
    } else if (activeSelect === "quote") {
      setSelectedQuoteToken(token);
    }
    setShowPopup(false); // close popup
  };

  const handleSelectClick = () => {
    setValue((prev) => (prev === "" ? 0 : prev));
  };

  const handleOpenPopup = (type) => {
    setActiveSelect(type);
    setShowPopup(true);
  };

  const tokens = [
    { name: "SOL", img: coin1 },
    { name: "USDC", img: coin2 },
    { name: "USDT", img: coin3 },
  ];

  return (
    <div className="relative max-w-[1000px]  mx-auto flex flex-col py-4">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:gap-20 gap-10">
        {/* Left section */}
        <div className="w-full flex flex-col items-start">
          <h1 className="text-textColor4 text-3xl font-semibold leading-[32px]">
            Initialize Liquidity
          </h1>

          <div className="w-full mt-10 p-6 rounded-2xl flex flex-col justify-center items-center bg-[#172762] gap-4 ">
            {/* Header with buttons */}
            <div className="w-full flex justify-between items-center">
              <p className="text-base text-textColor3">Initial liquidity</p>
              <div className="bg-inputBg rounded-xl flex p-1 gap-1">
                <button
        onClick={() => navigate("/create-liquidity")}
        className={`p-1 px-3 text-xs rounded-xl text-textColor3 ${
          location.pathname === "/create-liquidity"
            ? "bg-[#15324a] "
            : ""
        }`}
      >
        CPMM
      </button>

      <button
        onClick={() => navigate("/create-v4-liquidity")}
        className={`p-1 px-3 text-xs rounded-xl  text-textColor3 ${
          location.pathname === "/create-v4-liquidity"
       ? "bg-[#15324a] "
            : ""
        }`}
      >
        AMM v4
      </button>
              </div>
            </div>

            {/* Token Box */}
            <div className="w-full flex justify-center items-center flex-col gap-2">
              {/* Base Token Box */}
              <div className="w-full flex flex-col rounded-xl overflow-hidden">
                <div className="w-full flex justify-between items-center p-2 bg-[#17174d]">
                  <p className="text-xs text-textColor3">Base Token</p>

                  <div className="flex items-center gap-2">
                    <WalletMinimal
                      size={12}
                      className="opacity-80 text-[rgba(171,196,255,.5)]"
                    />
                    <div className="text-sm underline text-[rgba(171,196,255,.5)] cursor-pointer">
                      0
                    </div>
                    <button className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]">
                      50%
                    </button>
                    <button className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]">
                      Max
                    </button>
                  </div>
                </div>

                <div className="w-full bg-inputBg p-2 px-4 flex justify-between items-center gap-2">
                  <button
                    onClick={() => handleOpenPopup("base")}
                    className="bg-[#17174d] px-3 py-3 text-sm flex justify-center items-center gap-2 rounded-xl text-textColor3 text-nowrap"
                  >
                    {selectedBaseToken ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={selectedBaseToken.img}
                          alt={selectedBaseToken.name}
                          className="w-5 h-5 rounded-full"
                        />
                        <span>{selectedBaseToken.name}</span>
                      </div>
                    ) : (
                      "Select Token"
                    )}
                    <ChevronDown size={14} />
                  </button>

                  <input
                    type="number"
                    className="text-lg outline-none bg-transparent text-right text-textColor4"
                    // value={value}
                    // onChange={(e) => setValue(e.target.value)}
                  />
                </div>
              </div>

              {/* Plus Sign */}
              <div className="w-fit text-3xl bg-textColor4 opacity-60 rounded-full text-inputBg flex justify-center items-center">
                <Plus />
              </div>

              {/* Quote Token Box */}
              <div className="w-full flex flex-col rounded-xl overflow-hidden">
                <div className="w-full flex justify-between items-center p-2 bg-[#17174d]">
                  <p className="text-xs text-textColor3">Quote Token</p>

                  <div className="flex items-center gap-2">
                    <WalletMinimal
                      size={12}
                      className="opacity-80 text-[rgba(171,196,255,.5)]"
                    />
                    <div className="text-sm underline text-[rgba(171,196,255,.5)] cursor-pointer">
                      0
                    </div>
                    <button
                      onClick={handleSelectClick}
                      className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]"
                    >
                      50%
                    </button>
                    <button
                      onClick={handleSelectClick}
                      className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]"
                    >
                      Max
                    </button>
                  </div>
                </div>

                <div className="w-full bg-inputBg p-2 px-4 flex justify-between items-center gap-2">
                  <button
                    onClick={() => handleOpenPopup("quote")}
                    className="bg-[#17174d] px-3 py-3 text-sm flex justify-center items-center gap-2 rounded-xl text-textColor3 text-nowrap"
                  >
                    {selectedQuoteToken ? (
                      <div className="flex items-center gap-2">
                        <img
                          src={selectedQuoteToken.img}
                          alt={selectedQuoteToken.name}
                          className="w-5 h-5 rounded-full"
                        />
                        <span>{selectedQuoteToken.name}</span>
                      </div>
                    ) : (
                      "Select Token"
                    )}
                    <ChevronDown size={14} />
                  </button>

                  <input
                    type="number"
                    className="text-lg outline-none bg-transparent text-right text-textColor4"
                    value={value}
                    onChange={(e) => setValue(e.target.value)}
                  />
                </div>
              </div>
            </div>

            {/* Footer Inputs */}
            <div className="relative w-full flex flex-col mt-4">
                 <label className="text-sm text-textColor3 flex items-center gap-2 ">
        Intial price
        <div
          onMouseEnter={() => setHovered(1)}
          onMouseLeave={() => setHovered(0)}
          className="relative cursor-pointer"
        >
          <CircleAlert size={14} />

          {/* Tooltip Popup */}
          {hovered === 1 && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-max max-w-xs bg-[#fff] text-[#000] text-xs p-2 rounded shadow-lg z-50">
             Initial price is set by the ratio of tokens deposited for initial liquidity.                 {/* Arrow using before */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#fff]"></div>
            </div>
          )}
        </div>
      </label>
              <div className="bg-[#141042] rounded-xl py-2 px-3 mt-1 w-full flex justify-end items-center gap-2">
                {/* {selectedBaseToken && (
                  <img
                    src={selectedBaseToken.img}
                    alt={selectedBaseToken.name}
                    className="w-5 h-5 rounded-full"
                  />
                )} */}
                <span className="text-textColor3">
                  {selectedBaseToken ? selectedBaseToken.name : "---"} /{" "}
                  {selectedQuoteToken ? selectedQuoteToken.name : "---"}
                </span>
                {/* {selectedQuoteToken && (
                  <img
                    src={selectedQuoteToken.img}
                    alt={selectedQuoteToken.name}
                    className="w-5 h-5 rounded-full"
                  />
                )} */}
              </div>
            </div>

            {/* Fee Tier */}
            <div className="relative w-full flex flex-col mt-2">
          <label className="text-sm text-textColor3 flex items-center gap-2 ">
        Fee Tier
        <div
          onMouseEnter={() => setHovered(2)}
          onMouseLeave={() => setHovered(0)}
          className="relative cursor-pointer"
        >
          <CircleAlert size={14} />

          {/* Tooltip Popup */}
          {hovered === 2 && (
            <div className="absolute left-1/2 -translate-x-1/2 bottom-full mb-3 w-max max-w-xs bg-[#fff] text-[#000] text-xs p-2 rounded shadow-lg z-50">
              Liquidity providers earn 84% of the trading fees for every swap in the pool and 16% goes to Raydium. Red tiers are already in use for this token pair

              {/* Arrow using before */}
              <div className="absolute top-full left-1/2 -translate-x-1/2 w-0 h-0 border-l-[6px] border-r-[6px] border-t-[6px] border-l-transparent border-r-transparent border-t-[#fff]"></div>
            </div>
          )}
        </div>
      </label>
              <select
                defaultValue="1.25"
                className="bg-[#141042] rounded-xl py-3 px-3 mt-1 w-full text-textColor3 outline-none appearance-none pr-8"
              >
                <option value="1.25">1.25%</option>
                <option value="1.50">1.50%</option>
                <option value="1.75">1.75%</option>
              </select>
            </div>

            <button className="w-full mt-4 px-6 py-2 text-sm text-textColor rounded-lg hover:opacity-90 shadow-sm shadow-borderColor bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]">
            Initialize Liquidity Pool
            </button>
          </div>
        </div>

        {/* Right section */}
        <div>
          <h1 className="text-textColor4 text-2xl font-semibold leading-[32px]">
            How To Create a Liquidity Pool
          </h1>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
            Enter the amount tokens you would like to include in your liquidity pool. (Recommended 95% or more)
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
           Select a Quote token, SOL recommended.
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
          Enter the amount of SOL you would like to pair with your token. (Recommended 10+ SOL)
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
          Select your LP fees. Liquidity providers earn 84% of the trading fees for every swap in the pool and 16% goes to Raydium. (Recommended 0.25%)
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
          Click “Initialize Liquidity Pool” and approve transaction. The cost to create a liquidity pool is .5 SOL.
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
         In return, you will receive Liquidity pool tokens. To burn liquidity so it shows locked, head to <button onClick={()=>navigate("/burn-token")} className="text-textColor"> Burn Token</button>
          </p>
          <p className="text-textColor4 font-light mt-4 opacity-90 text-base">
          Note: The amount of SOL you enter as your starting LP determines the starting price of your token.
          </p>
        </div>
      </div>


      {/* Popup Modal */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-2">
          <div className="bg-[#172762] w-[400px] max-h-[80vh] rounded-2xl p-6 overflow-y-auto shadow-lg relative">
            <div className="flex justify-between items-center mb-4">
              <p className="text-base text-textColor3">
                Select {activeSelect === "base" ? "Base" : "Quote"} Token
              </p>
              <button
                onClick={() => setShowPopup(false)}
                className="p-1 text-textColor3 hover:text-textColor4"
              >
                <X />
              </button>
            </div>

            <div className="w-full rounded-xl bg-inputBg px-3 py-3 flex justify-between items-center">
              <input
                type="text"
                className="text-sm text-textColor4 bg-transparent outline-none placeholder:text-textColor3 flex-1"
                placeholder="Search name or mint address"
              />
              <button className="text-textColor4">
                <Search size={16} />
              </button>
            </div>

            {/* Popular Tokens */}
            <div className="w-full flex flex-col gap-2 mt-4">
              <p className="text-sm text-gray-400">Popular tokens</p>
              <div className="w-full flex justify-between items-center gap-2 flex-wrap">
                {tokens.map((coin) => (
                  <button
                    key={coin.name}
                    onClick={() => handleTokenSelect(coin)}
                    className="w-fit border border-borderTablecolor py-1 px-2 rounded-sm flex justify-center items-center gap-2 text-textColor3 hover:bg-[#1c2b6a]"
                  >
                    <img
                      src={coin.img}
                      alt={coin.name}
                      className="w-4 h-4 rounded-full"
                    />
                    {coin.name}
                  </button>
                ))}
              </div>
              <div className="w-full min-h-[200px] border-t border-borderTablecolor mt-5 pt-5">
                {" "}
                <table className="w-full text-xs text-textColor3">
                  {" "}
                  <thead>
                    {" "}
                    <tr className="text-left">
                      {" "}
                      <th className="py-1 w-1/2">Token</th>{" "}
                      <th className="py-1 w-1/2 text-right">
                        {" "}
                        Balance / Address{" "}
                      </th>{" "}
                    </tr>{" "}
                  </thead>{" "}
                  <tbody>
                    {" "}
                    <tr className="border-t border-borderTablecolor">
                      {" "}
                      <td className="py-1">SOL</td>{" "}
                      <td className="py-1 text-right">100.50</td>{" "}
                    </tr>{" "}
                  </tbody>{" "}
                </table>{" "}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateLiquidity;
