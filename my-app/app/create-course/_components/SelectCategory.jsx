// SelectCategory.jsx

import React, { useContext } from "react";
import CategoryList from "../../_shared/CategoryList";
import Image from "next/image";
import UserInputContext from "../../../app/_context/UserInputContext";

function SelectCategory() {
  const [userCourseInput, setUserCourseInput] = useContext(UserInputContext);

  const handleCategoryChange = (category) => {
    setUserCourseInput((prev) => ({
      ...prev,
      category: category,
    }));
  };

  return (
    <div className="px-10 md:px-20 custom-scrollbar">
      <h2 className="mx-10 my-5 font-semibold text-2xl text-blue-600 text-center">
        Select the Course Category
      </h2>

      <div className="flex flex-wrap justify-center gap-6 px-5 md:px-10">
        {CategoryList.map((item, index) => (
          <div
            key={index}
            className={`flex flex-col p-5 border rounded-2xl w-[200px] h-[300px] items-center justify-center cursor-pointer transform transition-transform duration-300 hover:shadow-blue-600 hover:scale-105 hover:shadow-xl ${
              item.name === userCourseInput.category
                ? "border-blue-600 bg-blue-50 shadow-lg"
                : "border-gray-200"
            }`}
            onClick={() => handleCategoryChange(item.name)}
          >
            <Image
              src={item.icon}
              width={300}
              height={300}
              alt={`${item.name} Icon`}
              className="w-44 h-44 object-contain mb-4"
            />
            <h2 className="pt-2 text-center font-serif font-medium text-blue-600 md:text-base">
              {item.name}
            </h2>
          </div>
        ))}
      </div>
    </div>
  );
}

export default SelectCategory;
