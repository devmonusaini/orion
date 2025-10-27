import { Trophy, ChevronDown, ChevronLeft, ChevronRight, Search } from "lucide-react";
import React, { useState } from "react";

const leaderboardData = [
  { address: "GrEmDUgqChRbcXT9bcRQQD1GrqvPGoQ5aAx5Hww24ubX", points: "83,000", tx: 83 },
  { address: "AbCdEfGhIjKlMnOpQrStUvWxYz1234567890", points: "75,000", tx: 72 },
  { address: "ZyXwVuTsRqPoNmLkJiHgFeDcBa0987654321", points: "68,500", tx: 65 },
  { address: "SomeOtherAddress1", points: "60,000", tx: 60 },
  { address: "SomeOtherAddress2", points: "55,000", tx: 55 },
  { address: "SomeOtherAddress3", points: "50,000", tx: 52 },
  { address: "SomeOtherAddress4", points: "48,000", tx: 50 },
  { address: "SomeOtherAddress5", points: "45,000", tx: 48 },
  { address: "SomeOtherAddress6", points: "42,000", tx: 45 },
  { address: "SomeOtherAddress7", points: "40,000", tx: 42 },
];

const Leaderboard = () => {
  const [currentPage, setCurrentPage] = useState(1);
  const [rowsPerPage, setRowsPerPage] = useState(5);

  // Calculate pagination
  const totalPages = Math.ceil(leaderboardData.length / rowsPerPage);
  const startIndex = (currentPage - 1) * rowsPerPage;
  const currentRows = leaderboardData.slice(startIndex, startIndex + rowsPerPage);

  const handlePrev = () => setCurrentPage((prev) => Math.max(prev - 1, 1));
  const handleNext = () => setCurrentPage((prev) => Math.min(prev + 1, totalPages));
  const handleRowsChange = (e) => {
    setRowsPerPage(Number(e.target.value));
    setCurrentPage(1); // reset page
  };

  return (
    <div className="max-w-[1300px] w-full mx-auto flex flex-col py-4">
      <h1 className="text-[#fff] text-[24px] leading-[32px] font-semibold">Leaderboard</h1>
      <p className="text-textColor3 text-[14px] leading-5 my-2">
        Leaderboard rankings are determined by points collected through activity
        on the platform. Points are awarded for each action, with rankings
        reflecting overall activity.
      </p>

      {/* Search & Controls */}
      <div className="w-full flex justify-between flex-wrap items-center gap-4 mb-4">
        <div className="max-w-80 w-full bg-[#11133a] border border-borderTablecolor flex items-center gap-2 py-[7px] px-3 rounded-lg">
          <Search size={14} className="text-textColor3" />
          <input
            type="text"
            placeholder="Search address"
            className="text-textColor3 outline-none bg-transparent text-[14px] w-full flex-1 font-light"
          />
        </div>

        <div className="flex items-center gap-3 flex-wrap">
          <p className="text-[14px] text-textColor3">Rows per page:</p>
          <div className="w-16 border border-borderTablecolor px-2 py-0.5 rounded-lg relative">
            <select
              value={rowsPerPage}
              onChange={handleRowsChange}
              className="w-full outline-none bg-transparent text-textColor3 text-[12px] appearance-none pr-4"
            >
              <option value={5} className="bg-background">5</option>
              <option value={10} className="bg-background">10</option>
              <option value={20} className="bg-background">20</option>
            </select>
            <span className="absolute right-2 top-1/2 -translate-y-1/2 pointer-events-none text-textColor3">
              <ChevronDown size={12} />
            </span>
          </div>

          <p className="text-[14px] text-textColor3">
            {startIndex + 1}-{startIndex + currentRows.length} of {leaderboardData.length}
          </p>

          <div className="flex items-center gap-2 text-textColor3">
            <button onClick={handlePrev} disabled={currentPage === 1}>
              <ChevronLeft />
            </button>
            <button onClick={handleNext} disabled={currentPage === totalPages}>
              <ChevronRight />
            </button>
          </div>
        </div>
      </div>

      {/* Leaderboard Table */}
      <div className="overflow-x-auto w-full">
        <div className="overflow-hidden rounded-lg border border-borderTablecolor">
          <table className="w-full text-center border-collapse">
            <thead className="bg-[#1e183c] text-textColor3">
              <tr className="text-[14px] border border-borderTablecolor">
                <th className="px-4 py-2 w-16">#</th>
                <th className="px-4 py-2 text-left">Address</th>
                <th className="px-4 py-2">Points</th>
                <th className="px-4 py-2">Tx Count</th>
              </tr>
            </thead>
            <tbody>
              {currentRows.map((row, index) => (
                <tr key={startIndex + index} className="hover:bg-[#1e183c] text-[14px] border border-borderTablecolor">
                  <td className="px-4 py-2 text-textColor3">
                    {startIndex + index === 0 ? (
                      <Trophy size={14} className="text-[#FFD700] mx-auto" />
                    ) : startIndex + index === 1 ? (
                      <Trophy size={14} className="text-[#C0C0C0] mx-auto" />
                    ) : startIndex + index === 2 ? (
                      <Trophy size={14} className="text-[#c4510f] mx-auto" />
                    ) : (
                      startIndex + index + 1
                    )}
                  </td>
                  <td className="px-4 py-2 break-all text-textColor3 text-left">{row.address}</td>
                  <td className="px-4 py-2 text-textColor3">{row.points}</td>
                  <td className="px-4 py-2 text-textColor3">{row.tx}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;
