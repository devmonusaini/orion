import { ChevronDown, ArrowUpDown, Search, Settings, X, ArrowUp, ArrowDown } from "lucide-react";
import { useState, useEffect } from "react";
import coin1 from "../../assets/5426.png";
import coin2 from "../../assets/3408.png";
import coin3 from "../../assets/825.png";

const SwapToken = () => {
  const [baseValue, setBaseValue] = useState("");
  const [quoteValue, setQuoteValue] = useState("");
  const [activeSelect, setActiveSelect] = useState(""); // "base" or "quote"
  const [selectedBaseToken, setSelectedBaseToken] = useState(null);
  const [selectedQuoteToken, setSelectedQuoteToken] = useState(null);
  const [showPopup, setShowPopup] = useState(false);
  const [isSwapped, setIsSwapped] = useState(false); // Track swap direction

  const rates = {
    SOL: { USDT: 181.67651, USDC: 181.88917 },
    USDT: { SOL: 0.00539, USDC: 0.98879 },
    USDC: { SOL: 0.00539, USDT: 1.01127 },
  };

  const tokens = [
    { name: "SOL", img: coin1 },
    { name: "USDC", img: coin2 },
    { name: "USDT", img: coin3 },
  ];

  const convertValue = (from, to, amount) => {
    if (!from || !to || !rates[from.name]?.[to.name]) return "";
    const rate = rates[from.name][to.name];
    const converted = parseFloat(amount || 0) * rate;
    return converted ? converted.toFixed(4) : "";
  };

  useEffect(() => {
    if (baseValue && selectedBaseToken && selectedQuoteToken) {
      setQuoteValue(
        convertValue(selectedBaseToken, selectedQuoteToken, baseValue)
      );
    }
  }, [selectedBaseToken, selectedQuoteToken, baseValue]);

  const handleTokenSelect = (token) => {
    if (activeSelect === "base") {
      setSelectedBaseToken(token);
    } else if (activeSelect === "quote") {
      setSelectedQuoteToken(token);
    }
    setShowPopup(false);
    setIsSwapped((prev) => !prev);
  };

  const handleBaseChange = (e) => {
    const val = e.target.value;
    setBaseValue(val);
    setQuoteValue(convertValue(selectedBaseToken, selectedQuoteToken, val));
  };

  const handleQuoteChange = (e) => {
    const val = e.target.value;
    setQuoteValue(val);
    if (selectedQuoteToken && selectedBaseToken) {
      const rate = rates[selectedQuoteToken.name]?.[selectedBaseToken.name];
      const converted = parseFloat(val || 0) * rate;
      setBaseValue(converted ? converted.toFixed(4) : "");
    } else {
      setBaseValue("");
    }
  };

  const handleOpenPopup = (type) => {
    setActiveSelect(type);
    setShowPopup(true);
  };

  // 🔄 Swap base and quote tokens + active class
  const handleSwapTokens = () => {
    const tempBase = selectedBaseToken;
    const tempQuote = selectedQuoteToken;
    const tempValue = baseValue;

    setSelectedBaseToken(tempQuote);
    setSelectedQuoteToken(tempBase);
    setBaseValue(quoteValue);
    setQuoteValue(tempValue);

    // Swap active highlight as well
    setActiveSelect((prev) => (prev === "base" ? "quote" : "base"));
  };

  return (
    <div className="relative max-w-[1000px] mx-auto flex flex-col py-4">
      <div className="w-full flex justify-center items-center">
        <div className="w-full flex flex-col items-start">
          <div className="w-full mt-10 p-6 rounded-2xl flex flex-col justify-center items-center bg-[#172762] gap-4">
            {/* Header */}
            <div className="w-full flex justify-between items-center">
              <p className="text-base text-textColor3">Swap</p>
              <button className="p-1 text-textColor3 hover:text-textColor4">
                <Settings />
              </button>
            </div>

            {/* Token Boxes */}
            <div className="w-full flex justify-center items-center flex-col gap-3 relative">
              {/* Sell Token */}
              <div
                className={`w-full flex flex-col rounded-xl bg-inputBg transition-all duration-200 border-2 ${
                  activeSelect === "base"
                    ? " border-[#5b7bff] shadow-[0_0_12px_#5b7bff80]"
                    : "border border-transparent"
                }`}
              >
                <div className="w-full flex justify-between items-center p-3">
                  <p className="text-base text-textColor3">Sell</p>
                  <div className="flex items-center gap-2">
                    {" "}
                    <div className="text-sm underline text-[rgba(171,196,255,.5)] cursor-pointer">
                      {" "}
                      0{" "}
                    </div>{" "}
                    <button
    
                      className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]"
                    >
                      {" "}
                      Max{" "}
                    </button>{" "}
                  </div>
                </div>

                <div className="w-full p-2 px-4 flex justify-center items-center gap-2">
                  <input
                    type="number"
                    className="w-[70%] text-lg outline-none bg-transparent text-left text-textColor4"
                    value={baseValue}
                    placeholder="0"
                    onChange={handleBaseChange}
                  />
                  <button
                    onClick={() => handleOpenPopup("base")}
                    className="px-3 py-3 w-fit text-sm flex justify-center items-center gap-2 rounded-xl text-nowrap bg-[#17174d] text-textColor3 hover:bg-[#1f2b7b]"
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
                </div>
              </div>

              {/* Swap Button (↕️) */}
              <button
                onClick={handleSwapTokens}
                className="absolute top-[46%] left-[46%] text-2xl bg-textColor4 p-2 opacity-95 rounded-full text-inputBg flex justify-center items-center hover:scale-110 transition"
              >
                {isSwapped ? <ArrowUp /> : <ArrowDown />}
              </button>

              {/* Buy Token */}
              <div
                className={`w-full flex flex-col rounded-xl bg-inputBg transition-all duration-200 border-2 ${
                  activeSelect === "quote"
                    ? " border-[#5b7bff] shadow-[0_0_12px_#5b7bff80]"
                    : " border-transparent shadow-[0_0_12px_#5b7bff80] "
                }`}
              >
                <div className="w-full flex justify-between items-center p-2">
                  <p className="text-base text-textColor3">Buy</p>
                  <div className="flex items-center gap-2">
                    {" "}
                    <div className="text-sm underline text-[rgba(171,196,255,.5)] cursor-pointer">
                      {" "}
                      0{" "}
                    </div>{" "}
                    <button
                 
                      className="opacity-80 px-2 py-1 text-xs text-textColor rounded-lg shadow-sm shadow-borderColor hover:opacity-70 bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]"
                    >
                      {" "}
                      Max{" "}
                    </button>{" "}
                  </div>
                </div>

                <div className="w-full p-2 px-4 flex justify-start items-center gap-2">
                  <input
                    type="number"
                    className="w-[70%] text-lg outline-none bg-transparent text-left text-textColor4"
                    value={quoteValue}
                    placeholder="0"
                    onChange={handleQuoteChange}
                  />
                  <button
                    onClick={() => handleOpenPopup("quote")}
                    className="px-3 py-3 w-fit text-sm flex justify-center items-center gap-2 rounded-xl text-nowrap bg-[#17174d] text-textColor3 hover:bg-[#1f2b7b]"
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
                </div>
              </div>
            </div>

            <button className="w-full mt-4 px-6 py-2 text-sm text-textColor rounded-lg hover:opacity-90 shadow-sm shadow-borderColor bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))]">
              Swap
            </button>
          </div>
        </div>
      </div>

      {/* Popup */}
      {showPopup && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-2">
          <div className="bg-[#172762] w-[400px] max-h-[80vh] rounded-2xl p-6 overflow-y-auto shadow-lg relative">
            <div className="flex justify-between items-center mb-4">
              <p className="text-base text-textColor3">
                Select {activeSelect === "base" ? "Sell" : "Buy"} Token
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

            <div className="w-full flex flex-col gap-2 mt-4">
              <p className="text-sm text-gray-400">Popular Tokens</p>
              <div className="w-full flex justify-between items-center gap-2 flex-wrap">
                {tokens.map((coin) => (
                  <button
                    key={coin.name}
                    onClick={() => handleTokenSelect(coin)}
                    className={`w-fit border border-borderTablecolor py-1 px-2 rounded-sm flex justify-center items-center gap-2 text-textColor3 hover:bg-[#1c2b6a] ${
                      (selectedBaseToken?.name === coin.name &&
                        activeSelect === "base") ||
                      (selectedQuoteToken?.name === coin.name &&
                        activeSelect === "quote")
                        ? "border-[#5b7bff] bg-[#1f2b7b]"
                        : ""
                    }`}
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

export default SwapToken;
