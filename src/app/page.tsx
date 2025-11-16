'use client'

import { useState } from 'react'

export default function Dashboard() {
  const [activeItem, setActiveItem] = useState('Dashboard')

  const menuItems = [
    { icon: '🏠', label: 'Dashboard' },
    { icon: '📚', label: 'Courses' },
    { icon: '📅', label: 'Schedule' },
    { icon: '📝', label: 'Assignments' },
    { icon: '📊', label: 'Grades' },
    { icon: '💬', label: 'Messages' },
    { icon: '⚙️', label: 'Settings' }
  ]

  const stats = [
    { label: 'Active Courses', value: 5, icon: '📚', color: 'blue' },
    { label: 'Assignments Due', value: 12, icon: '📝', color: 'green' },
    { label: 'Study Hours', value: 24, icon: '⏰', color: 'pink' },
    { label: 'Average Grade', value: '87%', icon: '📊', color: 'purple' }
  ]

  const courses = [
    { name: 'Mathematics', progress: 75 },
    { name: 'Computer Science', progress: 90 },
    { name: 'Literature', progress: 60 },
    { name: 'Physics', progress: 45 }
  ]

  // NEW: Global Institutional Rankings Data
  const globalRankings = [
    { rank: 1, institution: 'MIT', country: 'USA', score: 96, performance: 'Top 1%', trend: '+2%' },
    { rank: 2, institution: 'Stanford', country: 'USA', score: 94, performance: 'Top 2%', trend: '+1%' },
    { rank: 3, institution: 'NUS', country: 'Singapore', score: 92, performance: 'Top 5%', trend: '+3%' },
    { rank: 4, institution: 'Imperial College', country: 'UK', score: 90, performance: 'Top 8%', trend: '+2%' },
    { rank: 5, institution: 'Your Score', country: 'Bangalore', score: 87, performance: 'Top 15%', trend: '+5%', highlight: true },
    { rank: 6, institution: 'U Melbourne', country: 'Australia', score: 85, performance: 'Top 20%', trend: '+1%' },
    { rank: 7, institution: 'U Dubai', country: 'UAE', score: 82, performance: 'Top 25%', trend: '+4%' },
    { rank: 8, institution: 'HKU', country: 'Hong Kong', score: 80, performance: 'Top 30%', trend: '+2%' }
  ]

  // NEW: Subject-wise Comparison
  const subjectComparison = [
    { subject: 'Mathematics', yourScore: 89, globalAvg: 78, topInstitution: 'MIT (95)' },
    { subject: 'Computer Science', yourScore: 92, globalAvg: 75, topInstitution: 'Stanford (96)' },
    { subject: 'Physics', yourScore: 82, globalAvg: 72, topInstitution: 'Cambridge (94)' },
    { subject: 'Literature', yourScore: 85, globalAvg: 80, topInstitution: 'Oxford (92)' }
  ]

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-blue-600 to-purple-700 text-white">
        <div className="p-6 border-b border-blue-500">
          <div className="flex items-center space-x-3">
            <div className="text-2xl">🎓</div>
            <h2 className="text-xl font-bold">Prima Student MQ</h2>
          </div>
        </div>
        <nav className="p-4">
          <ul className="space-y-2">
            {menuItems.map((item) => (
              <li key={item.label}>
                <button
                  onClick={() => setActiveItem(item.label)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-colors ${
                    activeItem === item.label ? 'bg-white/20' : 'hover:bg-white/10'
                  }`}
                >
                  <span className="text-xl">{item.icon}</span>
                  <span className="font-medium">{item.label}</span>
                </button>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col">
        {/* Header */}
        <header className="bg-white shadow-sm h-16 px-6 flex items-center justify-between">
          <h1 className="text-2xl font-bold text-blue-600">Student Dashboard</h1>
          <div className="flex items-center space-x-4">
            <div className="relative">
              <input
                type="text"
                placeholder="Search..."
                className="pl-10 pr-4 py-2 border rounded-full focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
              <span className="absolute left-3 top-2.5 text-gray-400">🔍</span>
            </div>
            <div className="flex items-center space-x-2">
              <img
                src="https://i.pravatar.cc/150?img=12"
                alt="User"
                className="w-8 h-8 rounded-full"
              />
              <span className="font-medium">Jessica Parker</span>
            </div>
          </div>
        </header>

        {/* Main Content Area */}
        <main className="flex-1 overflow-y-auto p-6">
          {/* Welcome Banner */}
          <div className="bg-gradient-to-r from-blue-600 to-purple-700 rounded-xl text-white p-6 mb-6">
            <div className="flex justify-between items-center">
              <div>
                <h2 className="text-2xl font-bold mb-2">Welcome back, Jessica!</h2>
                <p className="opacity-90">Ranking Top 15% globally • +5% growth this month</p>
              </div>
              <button className="bg-white text-blue-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors">
                View Global Rankings
              </button>
            </div>
          </div>

          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            {stats.map((stat, index) => (
              <div key={index} className="bg-white rounded-xl shadow-sm p-6 hover:shadow-md transition-shadow">
                <div className="flex items-center space-x-4">
                  <div className={`w-12 h-12 rounded-lg ${
                    stat.color === 'blue' ? 'bg-blue-100 text-blue-600' :
                    stat.color === 'green' ? 'bg-green-100 text-green-600' :
                    stat.color === 'pink' ? 'bg-pink-100 text-pink-600' :
                    'bg-purple-100 text-purple-600'
                  } flex items-center justify-center`}>
                    <span className="text-xl">{stat.icon}</span>
                  </div>
                  <div>
                    <p className="text-2xl font-bold text-gray-900">{stat.value}</p>
                    <p className="text-gray-500 text-sm">{stat.label}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* NEW: Global Institutional Rankings */}
          <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
            <div className="flex justify-between items-center mb-6">
              <h3 className="text-xl font-semibold">🏆 Global Institutional Rankings</h3>
              <div className="flex space-x-2">
                <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
                  View Full Report
                </button>
              </div>
            </div>
            
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-gray-200">
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Rank</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Institution</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Country</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Score</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Performance</th>
                    <th className="text-left py-3 text-sm font-medium text-gray-500">Trend</th>
                  </tr>
                </thead>
                <tbody>
                  {globalRankings.map((item) => (
                    <tr 
                      key={item.rank} 
                      className={`border-b border-gray-100 ${
                        item.highlight ? 'bg-blue-50 font-semibold' : 'hover:bg-gray-50'
                      }`}
                    >
                      <td className="py-3">
                        <span className={`inline-flex items-center justify-center w-6 h-6 rounded-full text-xs ${
                          item.rank <= 3 ? 'bg-yellow-100 text-yellow-800' : 
                          item.highlight ? 'bg-blue-100 text-blue-800' : 'bg-gray-100 text-gray-800'
                        }`}>
                          {item.rank}
                        </span>
                      </td>
                      <td className="py-3">
                        <div className="flex items-center space-x-2">
                          <span className={`w-2 h-2 rounded-full ${
                            item.highlight ? 'bg-blue-500' : 'bg-gray-300'
                          }`}></span>
                          <span>{item.institution}</span>
                        </div>
                      </td>
                      <td className="py-3 text-sm text-gray-600">{item.country}</td>
                      <td className="py-3">
                        <span className="font-semibold">{item.score}</span>
                        <span className="text-xs text-gray-500">/100</span>
                      </td>
                      <td className="py-3 text-sm text-gray-600">{item.performance}</td>
                      <td className="py-3">
                        <span className={`text-sm font-medium ${
                          item.trend.startsWith('+') ? 'text-green-600' : 'text-red-600'
                        }`}>
                          {item.trend}
                        </span>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Two Column Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            {/* Left Column - Course Progress + NEW Subject Comparison */}
            <div className="lg:col-span-2 space-y-6">
              {/* Course Progress */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">Course Progress</h3>
                <div className="space-y-4">
                  {courses.map((course, index) => (
                    <div key={index}>
                      <div className="flex justify-between mb-1">
                        <span className="font-medium">{course.name}</span>
                        <span className="text-gray-500">{course.progress}%</span>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full transition-all duration-500" 
                          style={{ width: `${course.progress}%` }}
                        ></div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* NEW: Subject-wise Global Comparison */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">🌍 Subject vs Global Average</h3>
                <div className="space-y-4">
                  {subjectComparison.map((subject, index) => (
                    <div key={index} className="space-y-2">
                      <div className="flex justify-between items-center">
                        <span className="font-medium">{subject.subject}</span>
                        <div className="flex space-x-4 text-sm">
                          <span className="text-blue-600 font-semibold">You: {subject.yourScore}%</span>
                          <span className="text-gray-500">Global: {subject.globalAvg}%</span>
                        </div>
                      </div>
                      <div className="w-full bg-gray-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full" 
                          style={{ width: `${subject.yourScore}%` }}
                        ></div>
                      </div>
                      <div className="text-xs text-gray-500">
                        Top Institution: {subject.topInstitution}
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* Assignments */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">Upcoming Assignments</h3>
                <div className="space-y-4">
                  {[
                    { title: 'Math Problem Set #5', due: 'Tomorrow, 11:59 PM', course: 'Math 101', icon: '📝' },
                    { title: 'Programming Project', due: 'Feb 28, 11:59 PM', course: 'CS 201', icon: '💻' },
                    { title: 'Essay on Modern Poetry', due: 'Mar 2, 5:00 PM', course: 'Lit 150', icon: '📚' }
                  ].map((assignment, index) => (
                    <div key={index} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
                      <div className="w-10 h-10 rounded-full bg-blue-100 text-blue-600 flex items-center justify-center">
                        <span className="text-lg">{assignment.icon}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="font-medium">{assignment.title}</h4>
                        <p className="text-sm text-gray-500">Due: {assignment.due}</p>
                      </div>
                      <span className="text-sm text-gray-500 bg-gray-100 px-2 py-1 rounded">{assignment.course}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column */}
            <div className="space-y-6">
              {/* Recent Activity */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">Recent Activity</h3>
                <div className="space-y-4">
                  {[
                    { action: 'Watched Lecture', details: 'Advanced Calculus', time: '2h ago', icon: '🎥' },
                    { action: 'Assignment Submitted', details: 'Data Structures', time: '5h ago', icon: '✅' },
                    { action: 'New Message', details: 'From Professor', time: '1d ago', icon: '💬' }
                  ].map((activity, index) => (
                    <div key={index} className="flex items-center space-x-3 p-2">
                      <div className="w-8 h-8 bg-blue-100 text-blue-600 rounded-full flex items-center justify-center">
                        <span className="text-sm">{activity.icon}</span>
                      </div>
                      <div className="flex-1">
                        <p className="font-medium text-sm">{activity.action}</p>
                        <p className="text-xs text-gray-500">{activity.details}</p>
                      </div>
                      <span className="text-xs text-gray-400">{activity.time}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* Quick Links */}
              <div className="bg-white rounded-xl shadow-sm p-6">
                <h3 className="text-xl font-semibold mb-4">Quick Links</h3>
                <div className="grid grid-cols-2 gap-3">
                  {[
                    { label: 'Schedule', icon: '📅' },
                    { label: 'Library', icon: '📚' },
                    { label: 'Groups', icon: '👥' },
                    { label: 'Analytics', icon: '📊' }
                  ].map((link, index) => (
                    <button key={index} className="flex flex-col items-center p-3 border border-gray-200 rounded-lg hover:border-blue-300 hover:bg-blue-50 transition-colors">
                      <span className="text-xl mb-1">{link.icon}</span>
                      <span className="text-sm font-medium">{link.label}</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </main>
      </div>
    </div>
  )
}