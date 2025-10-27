import React, { useState, useRef, useEffect } from "react";

const BurnToken = () => {
const tabs = [
  {
    name: "LP",
    content: [
      "No LP positions found. Ensure you have the correct wallet selected.",
      "Can't find a token you're looking for? It may be in the 'Unknown' tab",
      "This happens when we can't fetch the metadata for the token and hide it to prevent accidental burns."
    ],
  },
  {
    name: "Tokens",
    content: [
      "No tokens found. Ensure you have the correct wallet selected.",
       "Can't find a token you're looking for? It may be in the 'Unknown' tab",
      "This happens when we can't fetch the metadata for the token and hide it to prevent accidental burns."
    ],
  },
  {
    name: "Cleanup",
    content: [
      "No empty token accounts found. All accounts have been cleaned up!",
       "Can't find a token you're looking for? It may be in the 'Unknown' tab",
      "This happens when we can't fetch the metadata for the token and hide it to prevent accidental burns."
    ],
  },
  {
    name: "Unknown",
    content: [
      "No tokens found. Ensure you have the correct wallet selected.",
    
    ],
  },
];


  const [activeTab, setActiveTab] = useState(0);
  const [indicatorStyle, setIndicatorStyle] = useState({});
  const tabRefs = useRef([]);

  useEffect(() => {
    if (tabRefs.current[activeTab]) {
      const tab = tabRefs.current[activeTab];
      setIndicatorStyle({
        width: tab.offsetWidth,
        left: tab.offsetLeft,
      });
    }
  }, [activeTab]);

  return (
    <div className="max-w-[1300px] w-full mx-auto flex flex-col py-4">
      {/* Tabs */}
      <div className="w-fit relative border border-borderTablecolor p-1 rounded-xl">
        <div className="flex relative">
          {tabs.map((tab, index) => (
            <button
              key={index}
              ref={(el) => (tabRefs.current[index] = el)}
              onClick={() => setActiveTab(index)}
              className={`py-2 px-4 text-[16px] font-medium transition-colors duration-300 z-50 ${
                activeTab === index ? "text-textColor3" : "text-gray-600"
              }`}
            >
              {tab.name}
            </button>
          ))}

          {/* Sliding background indicator */}
          <span
            className="absolute bottom-0 h-full bg-[#15324a] transition-all duration-300 rounded-xl z-10"
            style={{
              width: indicatorStyle.width,
              left: indicatorStyle.left,
            }}
          />
        </div>
      </div>

      {/* Tab Content */}
      <div className="mt-6">
        <h2 className="text-textColor4 font-semibold text-2xl mb-4 ">All clean!</h2>
        {tabs[activeTab].content.map((msg, idx) => (
          <p key={idx} className={` text-textColor4 opacity-90 ${idx ===1 ? "mt-4 ":"mt-0"}`}>
            {msg}
          </p>
        ))}
      </div>
    </div>
  );
};

export default BurnToken;
