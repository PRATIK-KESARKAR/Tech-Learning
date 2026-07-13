import React from "react";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "../../../components/ui/select";
import { Input } from "../../../components/ui/input";
import UserInputContext from '../../../app/_context/UserInputContext';
import { useContext } from "react";

function SelectOption() {

  const [userCourseInput, setUserCourseInput] = useContext(UserInputContext);

  const handleInputChange = (fieldName, value) => {
    setUserCourseInput((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  return (
    <div className="px-10 md:px-20 mx:44px">
      <div className="grid grid-cols-2 gap-10 text-white">
        <div>
          <label className="text-sm text-white">📈Select Difficulty Level</label>
          <Select onValueChange={(value)=>handleInputChange("difficultyLevel",value)} defaultValue={userCourseInput.difficultyLevel}>
            <SelectTrigger className="">
              <SelectValue className="text-white" placeholder="Choose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="Beginner">Beginner</SelectItem>
              <SelectItem value="Intermediator">Intermediator</SelectItem>
              <SelectItem value="Advance">Advance</SelectItem>
            </SelectContent>
          </Select>
        </div>

        <div className="text-white">
          <label className="text-sm text-white">⌛Course Duration</label>
          <Select className="text-white" onValueChange={(value)=>handleInputChange("duration",value)} defaultValue={userCourseInput.duration}>
            <SelectTrigger className="">
              <SelectValue className="text-white" placeholder="Choose" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="1 Hour">1 Hour</SelectItem>
              <SelectItem value="2 Hours">2 Hours</SelectItem>
              <SelectItem value="3 or more Hours">3 or more Hours</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>
      <div className="mt-8 w-[420px] ml-[250px] text-white">
        <label className="text-sm text-white">🔢Number of Chapters</label>
        <Input className="text-white" type="number" onChange={(event)=>handleInputChange("chapters",event.target.value)} defaultValue={userCourseInput.level}/>
      </div>
    </div>
  );
}

export default SelectOption;
