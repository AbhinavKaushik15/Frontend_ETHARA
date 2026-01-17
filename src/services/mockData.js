// Mock data for development when backend is unavailable

// Generate mock employees
const generateMockEmployees = () => {
  const departments = ['Engineering', 'HR', 'Sales', 'Finance', 'Marketing', 'Operations'];
  const names = [
    'John Doe', 'Jane Smith', 'Bob Johnson', 'Alice Williams', 'Charlie Brown',
    'Diana Prince', 'Ethan Hunt', 'Fiona Apple', 'George Lucas', 'Hannah Montana'
  ];
  
  return names.map((name, index) => ({
    id: `EMP${String(index + 1).padStart(3, '0')}`,
    name,
    email: `${name.toLowerCase().replace(' ', '.')}@company.com`,
    department: departments[index % departments.length],
  }));
};

// Generate mock attendance
const generateMockAttendance = (employees, date = null) => {
  const today = date || new Date().toISOString().split('T')[0];
  const statuses = ['Present', 'Absent'];
  
  return employees.map((emp) => ({
    id: `ATT${emp.id}-${today}`,
    employeeId: emp.id,
    date: today,
    status: statuses[Math.floor(Math.random() * statuses.length)],
  }));
};

// Mock dashboard stats
const generateMockStats = (employees, attendance) => {
  const today = new Date().toISOString().split('T')[0];
  const todayAttendance = attendance.filter(att => att.date === today);
  const presentToday = todayAttendance.filter(att => att.status === 'Present').length;
  const absentToday = todayAttendance.filter(att => att.status === 'Absent').length;
  
  // Department distribution
  const deptCount = {};
  employees.forEach(emp => {
    deptCount[emp.department] = (deptCount[emp.department] || 0) + 1;
  });
  const departmentDistribution = Object.entries(deptCount).map(([name, value]) => ({
    name,
    value,
  }));
  
  // Weekly trend (last 7 days)
  const weeklyTrend = [];
  for (let i = 6; i >= 0; i--) {
    const date = new Date();
    date.setDate(date.getDate() - i);
    const dateStr = date.toISOString().split('T')[0];
    const dayAttendance = attendance.filter(att => att.date === dateStr);
    weeklyTrend.push({
      day: date.toLocaleDateString('en-US', { weekday: 'short' }),
      present: dayAttendance.filter(att => att.status === 'Present').length,
    });
  }
  
  // Today attendance status
  const todayAttendanceStatus = [
    { name: 'Present', count: presentToday },
    { name: 'Absent', count: absentToday },
  ];
  
  return {
    totalEmployees: employees.length,
    presentToday,
    absentToday,
    totalDepartments: Object.keys(deptCount).length,
    departmentDistribution,
    weeklyTrend,
    todayAttendanceStatus,
  };
};

export const mockData = {
  employees: generateMockEmployees(),
  
  getEmployees: () => {
    return { data: mockData.employees };
  },
  
  getAttendance: (date = null) => {
    const attendance = generateMockAttendance(mockData.employees, date);
    return { data: attendance };
  },
  
  getDashboardStats: () => {
    const attendance = generateMockAttendance(mockData.employees);
    const stats = generateMockStats(mockData.employees, attendance);
    return { data: stats };
  },
  
  createEmployee: (employee) => {
    const newEmployee = {
      ...employee,
      id: `EMP${String(mockData.employees.length + 1).padStart(3, '0')}`,
    };
    mockData.employees.push(newEmployee);
    return { data: newEmployee };
  },
  
  updateEmployee: (id, employee) => {
    const index = mockData.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      mockData.employees[index] = { ...mockData.employees[index], ...employee };
      return { data: mockData.employees[index] };
    }
    throw new Error('Employee not found');
  },
  
  deleteEmployee: (id) => {
    const index = mockData.employees.findIndex(emp => emp.id === id);
    if (index !== -1) {
      mockData.employees.splice(index, 1);
      return { data: { success: true } };
    }
    throw new Error('Employee not found');
  },
  
  markAttendance: (employeeId, date, status) => {
    const attendance = {
      id: `ATT${employeeId}-${date}`,
      employeeId,
      date,
      status,
    };
    return { data: attendance };
  },
};
