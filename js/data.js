// Sample data and utility functions for the CRUD system

// Sample employee data
const sampleEmployees = [
  {
    id: '1',
    name: 'John Smith',
    email: 'john.smith@hashmicro.com',
    department: 'Engineering',
    position: 'Senior Software Engineer',
    salary: 85000,
    status: 'Active'
  },
  {
    id: '2',
    name: 'Sarah Johnson',
    email: 'sarah.johnson@hashmicro.com',
    department: 'Marketing',
    position: 'Marketing Manager',
    salary: 75000,
    status: 'Active'
  },
  {
    id: '3',
    name: 'Michael Chen',
    email: 'michael.chen@hashmicro.com',
    department: 'Sales',
    position: 'Sales Representative',
    salary: 55000,
    status: 'Active'
  },
  {
    id: '4',
    name: 'Emily Davis',
    email: 'emily.davis@hashmicro.com',
    department: 'HR',
    position: 'HR Specialist',
    salary: 60000,
    status: 'Pending'
  },
  {
    id: '5',
    name: 'David Wilson',
    email: 'david.wilson@hashmicro.com',
    department: 'Finance',
    position: 'Financial Analyst',
    salary: 70000,
    status: 'Active'
  },
  {
    id: '6',
    name: 'Lisa Anderson',
    email: 'lisa.anderson@hashmicro.com',
    department: 'Operations',
    position: 'Operations Manager',
    salary: 80000,
    status: 'Active'
  },
  {
    id: '7',
    name: 'Robert Taylor',
    email: 'robert.taylor@hashmicro.com',
    department: 'Customer Support',
    position: 'Support Specialist',
    salary: 45000,
    status: 'Inactive'
  },
  {
    id: '8',
    name: 'Jennifer Brown',
    email: 'jennifer.brown@hashmicro.com',
    department: 'Engineering',
    position: 'Frontend Developer',
    salary: 72000,
    status: 'Active'
  },
  {
    id: '9',
    name: 'Alex Rodriguez',
    email: 'alex.rodriguez@hashmicro.com',
    department: 'Engineering',
    position: 'DevOps Engineer',
    salary: 78000,
    status: 'Active'
  },
  {
    id: '10',
    name: 'Maria Garcia',
    email: 'maria.garcia@hashmicro.com',
    department: 'Marketing',
    position: 'Digital Marketing Specialist',
    salary: 58000,
    status: 'Pending'
  }
];

// Department list
const departments = [
  'Engineering',
  'Marketing',
  'Sales',
  'HR',
  'Finance',
  'Operations',
  'Customer Support'
];

// Status options
const statusOptions = [
  'Active',
  'Inactive',
  'Pending'
];

// Employment types
const employmentTypes = [
  'Full-time',
  'Part-time',
  'Contract',
  'Intern'
];

// Utility functions
const utils = {
  // Format currency
  formatCurrency(amount) {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD'
    }).format(amount);
  },

  // Format date
  formatDate(dateString) {
    if (!dateString) return 'N/A';
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  },

  // Generate random ID
  generateId() {
    return Date.now().toString() + Math.random().toString(36).substr(2, 9);
  },

  // Validate email
  isValidEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
  },

  // Get status badge class
  getStatusBadgeClass(status) {
    const statusMap = {
      'Active': 'badge-active',
      'Inactive': 'badge-inactive',
      'Pending': 'badge-pending'
    };
    return statusMap[status] || 'badge-pending';
  },

  // Search employees
  searchEmployees(employees, query) {
    if (!query) return employees;
    
    const searchTerm = query.toLowerCase();
    return employees.filter(employee => 
      employee.name.toLowerCase().includes(searchTerm) ||
      employee.email.toLowerCase().includes(searchTerm) ||
      employee.department.toLowerCase().includes(searchTerm) ||
      employee.position.toLowerCase().includes(searchTerm)
    );
  },

  // Filter employees by status
  filterByStatus(employees, status) {
    if (!status) return employees;
    return employees.filter(employee => employee.status === status);
  },

  // Sort employees
  sortEmployees(employees, field, direction = 'asc') {
    return [...employees].sort((a, b) => {
      let aValue = a[field];
      let bValue = b[field];

      // Handle different data types
      if (typeof aValue === 'string') {
        aValue = aValue.toLowerCase();
        bValue = bValue.toLowerCase();
      }

      if (direction === 'asc') {
        return aValue > bValue ? 1 : -1;
      } else {
        return aValue < bValue ? 1 : -1;
      }
    });
  },

  // Calculate statistics
  calculateStats(employees) {
    const stats = {
      total: employees.length,
      active: employees.filter(emp => emp.status === 'Active').length,
      inactive: employees.filter(emp => emp.status === 'Inactive').length,
      pending: employees.filter(emp => emp.status === 'Pending').length,
      departments: [...new Set(employees.map(emp => emp.department))].length,
      averageSalary: 0,
      totalSalary: 0
    };

    if (employees.length > 0) {
      stats.totalSalary = employees.reduce((sum, emp) => sum + emp.salary, 0);
      stats.averageSalary = Math.round(stats.totalSalary / employees.length);
    }

    return stats;
  },

  // Simulate API delay
  simulateApiCall(data, delay = 1000) {
    return new Promise((resolve) => {
      setTimeout(() => {
        resolve(data);
      }, delay);
    });
  },

  // Show notification (simple alert for now)
  showNotification(message, type = 'success') {
    // In a real app, this would show a toast notification
    const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
    alert(`${icon} ${message}`);
  },

  // Validate employee data
  validateEmployee(employee) {
    const errors = [];

    if (!employee.name || employee.name.trim().length < 2) {
      errors.push('Name must be at least 2 characters long');
    }

    if (!employee.email || !this.isValidEmail(employee.email)) {
      errors.push('Please enter a valid email address');
    }

    if (!employee.department) {
      errors.push('Please select a department');
    }

    if (!employee.position || employee.position.trim().length < 2) {
      errors.push('Position must be at least 2 characters long');
    }

    if (!employee.salary || employee.salary < 0) {
      errors.push('Please enter a valid salary amount');
    }

    return {
      isValid: errors.length === 0,
      errors
    };
  }
};

// Export for use in other files
if (typeof window !== 'undefined') {
  window.sampleEmployees = sampleEmployees;
  window.departments = departments;
  window.statusOptions = statusOptions;
  window.employmentTypes = employmentTypes;
  window.utils = utils;
}