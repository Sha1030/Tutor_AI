export const studentProgress = {
  courses: [
    {
      id: 1,
      title: "Introduction to Algebra",
      progress: 75,
      subject: "Math",
    },
    {
      id: 2,
      title: "Fundamentals of Physics",
      progress: 45,
      subject: "Science",
    },
    {
      id: 3,
      title: "Creative Writing Workshop",
      progress: 90,
      subject: "English",
    },
  ],
  assessments: [
    { id: 1, title: "Algebra Quiz 1", score: 85, completed: "2024-05-10" },
    { id: 2, title: "Physics Mid-term", score: 72, completed: "2024-05-12" },
    { id: 3, title: "Poetry Analysis", score: 95, completed: "2024-05-15" },
    { id: 4, title: "Algebra Quiz 2", score: 91, completed: "2024-05-18" },
  ],
  activity: [
    {
      id: 1,
      type: "video",
      description: "Watched 'Solving Linear Equations'",
      timestamp: "2 hours ago",
    },
    {
      id: 2,
      type: "assessment",
      description: "Completed 'Algebra Quiz 2'",
      timestamp: "1 day ago",
    },
    {
      id: 3,
      type: "exercise",
      description: "Finished 'Newton's Laws Practice Problems'",
      timestamp: "2 days ago",
    },
  ],
};

export const learningTrendsData = [
  { date: "May 1", "Time Spent (min)": 60, "Quizzes Taken": 1 },
  { date: "May 2", "Time Spent (min)": 45, "Quizzes Taken": 0 },
  { date: "May 3", "Time Spent (min)": 75, "Quizzes Taken": 2 },
  { date: "May 4", "Time Spent (min)": 50, "Quizzes Taken": 1 },
  { date: "May 5", "Time Spent (min)_": 90, "Quizzes Taken": 0 },
  { date: "May 6", "Time Spent (min)": 120, "Quizzes Taken": 3 },
  { date: "May 7", "Time Spent (min)": 80, "Quizzes Taken": 1 },
];

export const analyticsData = {
  studentPerformance: [
    { name: 'Student A', score: 88, attendance: 95 },
    { name: 'Student B', score: 72, attendance: 80 },
    { name: 'Student C', score: 95, attendance: 98 },
    { name: 'Student D', score: 65, attendance: 75 },
    { name: 'Student E', score: 81, attendance: 90 },
  ],
  subjectEngagement: [
    { subject: 'Math', value: 400 },
    { subject: 'Science', value: 300 },
    { subject: 'English', value: 200 },
    { subject: 'History', value: 278 },
    { subject: 'Art', value: 189 },
  ],
};

export const contentManagementData = [
  {
    id: "COURSE_001",
    title: "Advanced Calculus",
    subject: "Math",
    modules: 12,
    status: "Published",
    lastUpdated: "2024-05-20",
  },
  {
    id: "COURSE_002",
    title: "Intro to Quantum Mechanics",
    subject: "Science",
    modules: 8,
    status: "Draft",
    lastUpdated: "2024-05-18",
  },
  {
    id: "COURSE_003",
    title: "Shakespearean Literature",
    subject: "English",
    modules: 15,
    status: "Published",
    lastUpdated: "2024-05-22",
  },
];

export const recommendations = [
    {
        id: 1,
        title: "Video: Khan Academy - Derivatives",
        type: "video",
        description: "A great introduction to the concept of derivatives in calculus.",
        difficulty: "Beginner"
    },
    {
        id: 2,
        title: "Exercise: Product Rule Practice",
        type: "exercise",
        description: "Practice problems focusing on the product rule for differentiation.",
        difficulty: "Intermediate"
    },
    {
        id: 3,
        title: "Assessment: Chain Rule Quiz",
        type: "assessment",
        description: "Test your knowledge of the chain rule with this short quiz.",
        difficulty: "Intermediate"
    },
     {
        id: 4,
        title: "Reading: Paul's Online Math Notes",
        type: "video",
        description: "In-depth text and examples on limits and continuity.",
        difficulty: "Advanced"
    },
];
