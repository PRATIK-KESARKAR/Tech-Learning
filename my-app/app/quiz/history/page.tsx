"use client";
import HistoryComponent from "../_components/HistoryComponent.tsx";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card.tsx";
import React from "react";
import Link from "next/link";
import { buttonVariants } from "../../../components/ui/button.tsx";
import { LucideLayoutDashboard } from "lucide-react";
import { useUser } from "@clerk/nextjs";
import { getGameHistory } from "../../actions/getGamesHistory.tsx";

type Props = {};

const History = async (props: Props) => {
  const { user } = useUser();
  const userEmail = user?.emailAddresses[0]?.emailAddress;

  return (
    <div className="min-h-screen bg-blue-100 flex items-center justify-center">
      <div className="w-[900px] shadow-xl">
        <Card>
          <CardHeader>
            <div className="flex items-center justify-between">
              <CardTitle className="text-2xl font-bold">History</CardTitle>
              <Link className={buttonVariants()} href="/quiz">
                <LucideLayoutDashboard className="mr-2" />
                Back to Dashboard
              </Link>
            </div>
          </CardHeader>
          <CardContent className="max-h-[60vh] overflow-scroll">
            <HistoryComponent limit={10} userEmail={userEmail} />
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default History;
