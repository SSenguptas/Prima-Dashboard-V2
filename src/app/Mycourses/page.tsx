export default function CoursesPage() {
  const enrolledCourses = [
    { 
      name: 'Advanced Mathematics', 
      code: 'MATH401',
      instructor: 'Dr. Sharma',
      progress: 75,
      nextClass: 'Mon 10:00 AM',
      assignmentsDue: 2
    },
    { 
      name: 'Computer Science Fundamentals', 
      code: 'CS201',
      instructor: 'Prof. Kumar',
      progress: 90,
      nextClass: 'Tue 2:00 PM', 
      assignmentsDue: 1
    },
    { 
      name: 'Modern Literature', 
      code: 'LIT301',
      instructor: 'Dr. Patel',
      progress: 60,
      nextClass: 'Wed 11:00 AM',
      assignmentsDue: 3
    },
    { 
      name: 'Quantum Physics', 
      code: 'PHY501',
      instructor: 'Prof. Singh',
      progress: 45,
      nextClass: 'Thu 3:00 PM',
      assignmentsDue: 0
    }
  ];

  return (
    <div className="p-6">
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold text-gray-900">My Courses</h1>
        <button className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors">
          + Add Course
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Enrolled Courses */}
        <div className="bg-white rounded-xl shadow-sm p-6">
          <h3 className="text-xl font-semibold mb-4">Enrolled Courses</h3>
          <div className="space-y-4">
            {enrolledCourses.map((course, index) => (
              <div key={index} className="border rounded-lg p-4 hover:shadow-md transition-shadow">
                <div className="flex justify-between items-start mb-3">
                  <div>
                    <h4 className="font-semibold text-lg">{course.name}</h4>
                    <p className="text-gray-600 text-sm">{course.code} • {course.instructor}</p>
                  </div>
                  <span className="bg-blue-100 text-blue-800 text-xs px-2 py-1 rounded">
                    {course.assignmentsDue} assignments due
                  </span>
                </div>
                
                <div className="mb-2">
                  <div className="flex justify-between text-sm mb-1">
                    <span>Progress</span>
                    <span>{course.progress}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-600 h-2 rounded-full transition-all duration-500" 
                      style={{ width: `${course.progress}%` }}
                    ></div>
                  </div>
                </div>
                
                <div className="flex justify-between items-center text-sm text-gray-600">
                  <span>Next: {course.nextClass}</span>
                  <button className="text-blue-600 hover:text-blue-700 font-medium">
                    View Details
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Course Analytics */}
        <div className="space-y-6">
          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold mb-4">Course Analytics</h3>
            <div className="space-y-4">
              <div className="flex justify-between items-center p-3 bg-blue-50 rounded-lg">
                <span className="font-medium">Average Progress</span>
                <span className="text-blue-600 font-semibold">67.5%</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-green-50 rounded-lg">
                <span className="font-medium">Completed Assignments</span>
                <span className="text-green-600 font-semibold">24/36</span>
              </div>
              <div className="flex justify-between items-center p-3 bg-purple-50 rounded-lg">
                <span className="font-medium">Attendance Rate</span>
                <span className="text-purple-600 font-semibold">92%</span>
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6">
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>
            <div className="grid grid-cols-2 gap-3">
              <button className="p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors text-center">
                <div className="text-xl mb-1">📚</div>
                <span className="text-sm font-medium">Study Materials</span>
              </button>
              <button className="p-3 border border-gray-200 rounded-lg hover:border-green-300 hover:bg-green-50 transition-colors text-center">
                <div className="text-xl mb-1">📝</div>
                <span className="text-sm font-medium">Submit Work</span>
              </button>
              <button className="p-3 border border-gray-200 rounded-lg hover:border-purple-300 hover:bg-purple-50 transition-colors text-center">
                <div className="text-xl mb-1">🎥</div>
                <span className="text-sm font-medium">Recorded Lectures</span>
              </button>
              <button className="p-3 border border-gray-200 rounded-lg hover:border-orange-300 hover:bg-orange-50 transition-colors text-center">
                <div className="text-xl mb-1">👥</div>
                <span className="text-sm font-medium">Study Groups</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}