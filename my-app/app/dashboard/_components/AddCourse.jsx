import {Button} from '../../../components/ui/button';
import Link from 'next/link';
import React, { useContext, useState } from 'react';
import { UserCourseListContext } from '../../_context/UserCourseListContext';
import {
  AlertDialog,
  AlertDialogTrigger,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogFooter,
  AlertDialogTitle,
  AlertDialogDescription,
} from '../../../components/ui/alert-dialog';

function AddCourse() {
  const { userCourseList } = useContext(UserCourseListContext);
  const [isAlertOpen, setIsAlertOpen] = useState(false);

  const handleCreateCourse = () => {
    if (userCourseList.length >= 5) {
      setIsAlertOpen(true);
    }
  };

  return (
    <div className="p-4 bg-gradient-to-br rounded-lg h-full">
      <div className="flex justify-between items-center">
        <div className="m-5">
          <h2 className="font-serif font-bold text-2xl text-gray-800">Hello!</h2>
          <p className="text-gray-600">Create courses with the help of AI</p>
        </div>
        {userCourseList.length < 5 ? (
          <Link href="/create-course">
            <Button className="m-5 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-6 rounded-full shadow-lg hover:shadow-xl transition duration-300 hover:scale-105">
              + Create AI Course
            </Button>
          </Link>
        ) : (
          <Button
            className="m-5 bg-red-500 text-white px-4 py-4 rounded-full shadow-lg hover:shadow-xl transition duration-300 hover:scale-105"
            onClick={handleCreateCourse}
            
          >
            + Create AI Course
          </Button>
        )}
      </div>

      <AlertDialog open={isAlertOpen} onOpenChange={setIsAlertOpen}>
        <AlertDialogTrigger />
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Course Limit Reached</AlertDialogTitle>
            <AlertDialogDescription>
              You cannot create more than 5 courses. Please complete or delete an existing course before creating a new one.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <Button
              onClick={() => setIsAlertOpen(false)}
              className="bg-blue-500 text-white px-4 py-2 rounded-lg"
            >
              OK
            </Button>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </div>
  );
}

export default AddCourse;
