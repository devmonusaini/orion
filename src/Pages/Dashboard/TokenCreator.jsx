import { Upload } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";
const TokenCreator = () => {
  const [activeIndex, setActiveIndex] = useState(null);
  const [preview, setPreview] = useState(null);
  const [isOn1, setIsOn1] = useState(true);
  const [isOn2, setIsOn2] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const [value, setValue] = useState("");
  const inputRef = useRef(null);
  const handleFileChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const imageUrl = URL.createObjectURL(file);
      setPreview(imageUrl);
    }
  };

  // Handle click outside input
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (inputRef.current && !inputRef.current.contains(e.target)) {
        if (!value) setIsActive(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, [value]);

  const faqs = [
    {
      question: "What is the Solona Token Creator?",
      answer:
        "The Orion Tools Solana Token Creator is an advanced Smart Contract empowering users to effortlessly generate customized SPL Tokens (Solana tokens), specifically tailored to their preferences in terms of supply, name, symbol, description, and image on the Solana Chain. Making tokens is super quick and cheap with our easy process.",
    },
    {
      question: "It is safe to Create Solana Tokens here?",
      answer:
        "Yes, our tools is completely safe. It is a dApp that creates your token, giving you and only you the mint and freeze Authority (the control of a SPL Token). Our dApp is audited and used by hundred of users every month.",
    },
    {
      question: "How musch time will the  Solana Token Create Take?",
      answer:
        "The time of your Token Creation depends on the TPS Status of Solana. It usually takes just a few seconds so do not worry. If you have any issue please contact us",
    },
    {
      question: "Hom much does it cost?",
      answer:
        "The token creation currently costs 0.3 Sol, it includes all fees necessary for the Token Creation in Solana mainnet.",
    },
    {
      question: "Which wallet can i use?",
      answer:
        "You can use any Solana Wallet as Phantom, Solflare, Backpack, etc.",
    },
    {
      question: "How many tokens can i create for each decimal amount?",
      answer: [
        "Here is the max amount of tokens you can create for each decimal range.",

        "0 to 4 - 1,844,674,407,370,955",
        "5 to 7 - 1,844,674,407,370",
        "8 - 184,467,440,737",
        "9 - 18,446,744,073",
      ],
    },
  ];

  const toggleFAQ = (index) => {
    setActiveIndex(activeIndex === index ? null : index);
  };
  return (
    <div className="max-w-[1000px] w-full mx-auto flex flex-col py-4">
      <div className="w-full grid grid-cols-1 md:grid-cols-2 lg:gap-20 gap-10 ">
        <div className="w-full flex justify-start items-start flex-col ">
          <h1 className="text-textColor4 text-3xl  leading-[32px] font-semibold">
            Solana Token Creator
          </h1>
          <p className=" text-textColor4 opacity-90  my-4 text-base">
            The perfect tool to create Solana SPL tokens. Simple, user friendly,
            and fast.
          </p>
          <div className=" w-full mt-10 p-6 rounded-2xl flex flex-col justify-center items-center bg-[#172762] gap-4  overflow-hidden ">
            {/* ==== Decorative Borders ==== */}

            {/* ==== Main Form Content ==== */}
            <div className="w-full grid grid-cols-2 gap-4">
              <div className="w-full flex flex-col gap-1">
                <label className="text-sm text-textColor4">Name</label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-inputBg p-1.5 outline-none text-textColor4"
                />
              </div>
              <div className="w-full flex flex-col gap-1">
                <label className="text-sm text-textColor4">Symbol</label>
                <input
                  type="text"
                  className="w-full rounded-xl bg-inputBg p-1.5 outline-none text-textColor4"
                />
              </div>
            </div>

            <div className="w-full grid grid-cols-2 gap-4">
              <div className="w-full flex flex-col gap-2">
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-textColor4">Decimals</label>
                  <input
                    type="text"
                    className="w-full rounded-xl bg-inputBg p-1.5 outline-none text-textColor4"
                  />
                </div>
                <div className="flex flex-col gap-1">
                  <label className="text-sm text-textColor4">Supply</label>
                  <input
                    type="text"
                    className="w-full rounded-xl bg-inputBg p-1.5 outline-none text-textColor4"
                  />
                </div>
              </div>

              <div className="w-full flex flex-col gap-1">
                <label className="text-sm text-textColor4">Image</label>
                <div className="w-full h-full relative rounded-xl bg-inputBg border border-borderTablecolor p-2 shadow-inner overflow-hidden">
                  {/* Hidden file input */}
                  <input
                    type="file"
                    accept="image/*"
                    onChange={handleFileChange}
                    className="absolute inset-0 opacity-0 cursor-pointer z-10"
                  />
                  {/* Upload icon */}
                  <div className="w-full h-full flex justify-center items-center gap-2 text-textColor4 pointer-events-none">
                    <Upload size={22} />
                  </div>
                  {/* Centered preview image */}
                  {preview && (
                    <img
                      src={preview}
                      alt="Preview"
                      className="w-24 h-20 object-cover rounded-lg border border-gray-600 absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 shadow-lg"
                    />
                  )}
                </div>
              </div>
            </div>

            <div className="w-full flex flex-col gap-1">
              <label className="text-sm text-textColor4">Description</label>
              <textarea
                rows={3}
                className="w-full rounded-xl bg-inputBg p-1.5 outline-none text-textColor4"
              />
            </div>
            <div className="w-full  grid grid-cols-2  gap-2">
              <div className="w-full flex justify-between items-start flex-col gap-2 ">
                <h5 className="w-full text-base font-medium text-textColor4">
                  Revoke Freeze (required)
                </h5>
                <p className="w-full text-sm text-textColor3">
                  Revoke Freeze allows you to create a liquidity pool
                </p>
                <div className="w-full flex justify-start items-center flex-row gap-2 select-none">
                  {/* Toggle Button */}
                  <button
                    type="button"
                    // onClick={() => setIsOn((prev) => !prev)}
                    className={`relative w-[44px] h-6 rounded-full transition-all duration-500 
          ${
            isOn1
              ? "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
              : "bg-background"
          }
        `}
                  >
                    <span
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-500
            ${isOn1 ? "translate-x-5" : "translate-x-0"}
          `}
                    ></span>
                  </button>

                  {/* Text (not selectable) */}
                  <p className="text-sm text-textColor3 font-medium select-none">
                    (0.1 SOL)
                  </p>
                </div>
              </div>
              <div className="w-full flex justify-between items-start flex-col gap-2 ">
                <h5 className="w-full text-base font-medium text-textColor4">
                  Revoke Mint
                </h5>
                <p className="w-full text-sm text-textColor3">
                  Mint Authority allows you to increase tokens supply
                </p>
                <div className="flex justify-start items-center flex-row gap-2 select-none">
                  {/* Toggle Button */}
                  <button
                    type="button"
                    onClick={() => setIsOn2((prev) => !prev)}
                    className={`relative w-[44px] h-6 rounded-full transition-all duration-500 
          ${
            isOn2
              ? "bg-sky-400 shadow-[0_0_10px_rgba(56,189,248,0.8)]"
              : "bg-inputBg"
          }
        `}
                  >
                    <span
                      className={`absolute top-1 left-1 w-4 h-4 bg-white rounded-full shadow-md transform transition-transform duration-500
            ${isOn2 ? "translate-x-5" : "translate-x-0"}
          `}
                    ></span>
                  </button>

                  {/* Text (not selectable) */}
                  <p className="text-base text-textColor3 font-medium select-none">
                    (0.1 SOL)
                  </p>
                </div>
              </div>
            </div>

            <button className="w-full px-6 py-2 text-sm text-textColor rounded-lg  hover:opacity-90 shadow-sm shadow-borderColor  bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))] ">
              Select Wallet
            </button>
            <p className="w-full text-center text-textColor3 text-sm">
              Total cost: 0.50 SOL
            </p>
          </div>
          <div className=" w-full mt-10 p-6 rounded-2xl flex flex-col justify-center items-center bg-[#172762] gap-4 shadow-xl inset-shadow-purple-500 ring-2 overflow-hidden">
            <div className="w-full flex justify-start items-start flex-col gap-2">
              <h5 className="text-lg font-semibold text-textColor4">
                Revoke Mint Authority
              </h5>
              <p className="text-sm opacity-90 text-textColor4">
                Revoking mint authority ensures that there can be no more tokens
                minted than the total supply. This provides security and peace
                of mind to buyers. The cost is 0.1 SOL
              </p>
            </div>
            <div
              ref={inputRef}
              className="relative w-full  rounded-xl outline-none  bg-inputBg transition-all duration-300 p-3 flex items-center"
            >
              {/* Label */}
              <label
                className={`absolute left-4  transition-all duration-300 pointer-events-none text-textColor3 ${
                  isActive || value ? "top-1 text-xs " : "top-4 text-sm "
                }`}
              >
                Enter Value
              </label>

              {/* Input */}
              <input
                type="text"
                value={value}
                onChange={(e) => setValue(e.target.value)}
                onFocus={() => setIsActive(true)}
                className="w-full bg-transparent outline-none text-white mt-2"
              />

              {/* Arrow Button */}
              <button
                type="button"
                onClick={() => setIsActive(!isActive)}
                className="ml-2 text-gray-400 hover:text-sky-400 transition-all"
              >
                {isActive ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </button>
            </div>
            <button className="w-full px-6 py-2 text-sm text-textColor rounded-lg  hover:opacity-90 shadow-sm shadow-borderColor  bg-[linear-gradient(162deg,var(--bg-board-color)_28.7%,var(--bg-board-color-2,rgba(59,208,216,.2)))] ">
              Select Wallet
            </button>
          </div>
        </div>
        <div className="">
          <div>
            <h1 className="text-textColor4 text-2xl  leading-[32px] font-semibold">
              Create Solana Token
            </h1>
            <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
              Effortlessly create your Solana SPL Token with our 7+1 step
              process – no coding required.
            </p>
            <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
              Customize your Solana Token exactly the way you envision it. Less
              than 5 minutes, at an affordable cost.
            </p>
          </div>
          <div>
            <h1 className="text-textColor4 text-2xl  leading-[32px] font-semibold mt-6 mb-3">
              Create Solana Token
            </h1>
            <div className="flex justify-start items-start gap-2 flex-col">
              <p className="text-textColor4 font-light opacity-90 text-sm">
                {" "}
                1. Connect your Solana wallet.
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                2. Specify the desired name for your Token
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                3. Indicate the symbol (max 8 characters).
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                4. Select the decimals quantity (default recommended 6 for all
                tokens)
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                5. Provide a brief description for your SPL Token.
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                6. Upload the image for your token (PNG).
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                7. Determine the Supply of your Token.
              </p>

              <p className="text-textColor4 font-light opacity-90 text-sm">
                8. Click on create, accept the transaction and wait until your
                tokens ready.
              </p>
            </div>
          </div>
          <div className="mt-4">
            <h1 className="text-textColor4 text-2xl  leading-[32px] font-semibold">
              Revoke Mint Authority:
            </h1>
            <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
              Revoking mint authority ensures that there can be no more tokens
              minted than the total supply. This provides security and peace of
              mind to buyers. The cost is 0.1 SOL
            </p>
            <p className="text-textColor4 font-light mt-6 opacity-90 text-sm">
              Once the creation process starts, it will only take a few seconds!
              Once complete, you will receive the total supply of the token in
              your wallet.
            </p>
            <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
              With our user-friendly platform, managing your tokens is simple
              and affordable.{" "}
            </p>
            <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
              You can choose to revoke mint authority later if you choose
            </p>
          </div>
        </div>
      </div>
      <div className="w-full  mt-20  ">
        <h2 className="text-3xl font-semibold text-textColor4 mb-6 text-left">
          Frequently Asked Questions
        </h2>

        <div className="flex flex-col gap-4">
          {faqs.map((faq, index) => (
            <div
              key={index}
              className="overflow-hidden border-b-2 border-borderTablecolor transition-all duration-500"
            >
              {/* Question Row */}
              <button
                onClick={() => toggleFAQ(index)}
                className="w-full flex justify-between items-center text-left text-base py-4 text-textColor4 font-medium focus:outline-none"
              >
                <span>{faq.question}</span>
                <span
                  className={`transition-transform duration-300 ${
                    activeIndex === index ? "rotate-90 " : ""
                  }`}
                >
                  <ChevronDown size={22} />
                </span>
              </button>

              {/* Animated Answer */}
              <div
                className={`transition-all duration-500 ease-in-out transform ${
                  activeIndex === index
                    ? "max-h-40 translate-y-0 opacity-100"
                    : "max-h-0 -translate-y-2 opacity-0"
                } overflow-hidden `}
              >
                <p className="text-gray-300 pb-4">{faq.answer}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
      <div className="w-full  mt-20  ">
        <h2 className="text-3xl font-semibold text-textColor4 mb-6 text-left">
          Solana SPL Token Creator
        </h2>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
          If you're seeking a convenient and effective method for generating SPL
          tokens on the Solana blockchain, our online SPL token creator offers
          an ideal solution. Our platform is user-friendly and intuitive,
          enabling users to tailor and launch their tokens within minutes.
        </p>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
          Our SPL token creator eliminates the need for expertise in blockchain
          technology; anyone can effortlessly create and manage their tokens.
          Additionally, we prioritize high security and privacy for our users.
          All transactions and token information benefit from protection through
          our on-chain smart contract, ensuring the security of your assets
          throughout and after the process.
        </p>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
          Our goal is to provide users with a seamless and efficient experience
          in crafting SPL tokens on the Solana blockchain. Through our online
          creator, you can personalize your tokens with unique logos,
          descriptions, and issuance details, making them distinct and
          reflective of your brand or project.
        </p>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
          All transactions are final. We do not issue refunds. Please
          double-check before you create your token.
        </p>
      </div>
        <div className="w-full  mt-20  ">
        <h2 className="text-3xl font-semibold text-textColor4 mb-6 text-left">
         Why Create Solana Tokens using Orion
        </h2>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
         Whether you're a seasoned developer or just starting out, our SPL Token Creator software is tailor-made for you. Experience the ease of quickly and securely generating tokens, saving valuable time and resources. What sets us apart is our unwavering commitment to exceptional support.
        </p>
        <p className="text-textColor4 font-light mt-3 opacity-90 text-sm">
   Our dedicated team of experts is available 24/7 to address any inquiries or challenges you may encounter. Start your journey of creating and managing SPL tokens on Solana today with confidence, knowing that our reliable and secure online creator offers an unparalleled experience. You won't find a more user-friendly and efficient solution elsewhere!
        </p>
     
      </div>
   
    </div>
  );
};

export default TokenCreator;
