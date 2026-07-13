import React from "react";
import QuizMeCard from "./QuizMeCard";
import HistoryCard from "./HistoryCard";
import HotTopicsCard from "./HotTopicsCard";
import RecentActivityCard from "./RecentActivityCard";

const FrontPage = () => {
  return (
    <main className="p-6 mx-auto max-w-7xl">
      {/* Header Section */}
      <div className="flex items-center justify-between mb-6">
        {/* <h2 className="text-3xl font-bold tracking-tight text-gray-800">Dashboard</h2> */}
        <h2 className="text-2xl font-extrabold tracking-wide">
          Create and Start your AI Quiz
        </h2>
      </div>

      {/* Grid for Main Cards */}
      <section>
        <h3 className="text-2xl font-semibold text-gray-700 mb-4">Quick Actions</h3>
        <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-2 lg:grid-cols-2">
          <div className="transition hover:scale-105">
            <QuizMeCard />
          </div>
          <div className="transition hover:scale-105 mt-2">
            <HistoryCard />
          </div>

            {/* <div className="grid gap-6 sm:grid-cols-1 md:grid-cols-1 lg:grid-cols-1">
              <div className="transition hover:scale-105">
                <RecentActivityCard />
              </div>
            </div> */}
        </div>

        <div className="transition hover:scale-100 mt-10">
            <HotTopicsCard />
        </div>
      </section>

    </main>
  );
};

export default FrontPage;
