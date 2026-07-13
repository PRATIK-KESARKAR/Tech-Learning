import UserInputContext from '../../../app/_context/UserInputContext';
import { Input } from '../../../components/ui/input';
import { Textarea } from '../../../components/ui/textarea';
import React, { useContext, useEffect } from 'react';

function TopicDescription() {
  const [userCourseInput, setUserCourseInput] = useContext(UserInputContext);

  const handleInputChange = (fieldName, value) => {
    setUserCourseInput((prev) => ({
      ...prev,
      [fieldName]: value,
    }));
  };

  // Log the topic and description to the console whenever they change
  useEffect(() => {
    console.log("Topic:", userCourseInput.topic);
    console.log("Description:", userCourseInput.description);
  }, [userCourseInput.topic, userCourseInput.description]);

  return (
    <div className="mx-20 md:mx-44">
      <div className="mt-5">
        <label className="justify-center text-white">💡Write the topic for which you want to generate a course</label>
        <Input
          className="text-white"
          placeholder="Topic"
          defaultValue={userCourseInput.topic}
          onChange={(e) => handleInputChange('topic', e.target.value)} // Changed from onClick to onChange
        />
      </div>

      <div className="mt-5">
        <label className='justify-center text-white'>📝Tell us more about your course, what you want to include in your course?</label>
        <Textarea
          className="text-white"
          placeholder="About your course"
          defaultValue={userCourseInput.description}
          onChange={(e) => handleInputChange('description', e.target.value)} // Changed from onClick to onChange
        />
      </div>
    </div>
  );
}

export default TopicDescription;
