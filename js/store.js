// Pinia Store for Employee Management
const { defineStore } = Pinia;

const useEmployeeStore = defineStore('employee', {
  state: () => ({
    employees: [],
    loading: false,
    searchQuery: '',
    statusFilter: '',
    selectedEmployee: null
  }),

  getters: {
    // Get filtered employees based on search and status
    filteredEmployees: (state) => {
      let filtered = state.employees;

      // Filter by search query
      if (state.searchQuery) {
        const query = state.searchQuery.toLowerCase();
        filtered = filtered.filter(employee => 
          employee.name.toLowerCase().includes(query) ||
          employee.email.toLowerCase().includes(query) ||
          employee.department.toLowerCase().includes(query) ||
          employee.position.toLowerCase().includes(query)
        );
      }

      // Filter by status
      if (state.statusFilter) {
        filtered = filtered.filter(employee => 
          employee.status === state.statusFilter
        );
      }

      return filtered;
    },

    // Get active employees count
    activeEmployees: (state) => {
      return state.employees.filter(emp => emp.status === 'Active').length;
    },

    // Get unique departments
    departments: (state) => {
      const depts = [...new Set(state.employees.map(emp => emp.department))];
      return depts.filter(dept => dept); // Remove empty values
    },

    // Calculate average salary
    averageSalary: (state) => {
      if (state.employees.length === 0) return 0;
      const total = state.employees.reduce((sum, emp) => sum + emp.salary, 0);
      return Math.round(total / state.employees.length).toLocaleString();
    },

    // Get employee by ID
    getEmployeeById: (state) => (id) => {
      return state.employees.find(emp => emp.id === id);
    }
  },

  actions: {
    // Initialize store with sample data
    initializeStore() {
      this.loadSampleData();
    },

    // Load sample employee data
    loadSampleData() {
      this.employees = [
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
        }
      ];
    },

    // Add new employee
    addEmployee(employee) {
      const newEmployee = {
        ...employee,
        id: (this.employees.length + 1).toString()
      };
      this.employees.push(newEmployee);
    },

    // Update existing employee
    updateEmployee(id, updatedData) {
      const index = this.employees.findIndex(emp => emp.id === id);
      if (index !== -1) {
        this.employees[index] = { ...this.employees[index], ...updatedData };
      }
    },

    // Delete employee
    deleteEmployee(id) {
      const index = this.employees.findIndex(emp => emp.id === id);
      if (index !== -1) {
        this.employees.splice(index, 1);
      }
    },

    // Set search query
    setSearchQuery(query) {
      this.searchQuery = query;
    },

    // Set status filter
    setStatusFilter(status) {
      this.statusFilter = status;
    },

    // Clear all filters
    clearFilters() {
      this.searchQuery = '';
      this.statusFilter = '';
    },

    // Set selected employee
    setSelectedEmployee(employee) {
      this.selectedEmployee = employee;
    },

    // Set loading state
    setLoading(loading) {
      this.loading = loading;
    }
  }
});