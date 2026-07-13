import React from "react";
import { Card, CardContent, CardHeader, CardTitle } from "../../../components/ui/card.tsx";
import { BrainCircuit } from "lucide-react";
import { useRouter } from "next/navigation";

const QuizMeCard = () => {
  const router = useRouter();

  return (
    <Card
      className="hover:cursor-pointer group bg-gradient-to-br from-blue-500 to-purple-600 text-white shadow-lg transition-transform transform hover:scale-100 hover:shadow-2xl"
      onClick={() => {
        router.push("/quiz/questionaire");
      }}
    >
      {/* Card Header */}
      <CardHeader className="flex flex-row items-center justify-between pb-2 space-y-0">
        <CardTitle className="text-2xl font-extrabold tracking-wide">
          Quiz Me!
        </CardTitle>
        <div className="bg-white rounded-full p-2">
          <BrainCircuit size={28} strokeWidth={2.5} className="text-blue-600 group-hover:text-purple-600 transition-colors" />
        </div>
      </CardHeader>

      {/* Card Content */}
      <CardContent>
        <p className="text-md font-medium text-white/90 leading-relaxed">
          Challenge yourself with a quiz on a topic of your choice. Test your knowledge now!
        </p>
      </CardContent>
    </Card>
  );
};

export default QuizMeCard;
