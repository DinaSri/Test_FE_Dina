// Main Vue.js application for the dashboard
const { createApp } = Vue;
const { createPinia } = Pinia;

const app = createApp({
  data() {
    return {
      searchQuery: '',
      statusFilter: '',
      employees: [],
      loading: false
    }
  },

  computed: {
    // Filter employees based on search and status
    filteredEmployees() {
      let filtered = this.employees;

      // Apply search filter
      if (this.searchQuery) {
        const query = this.searchQuery.toLowerCase();
        filtered = filtered.filter(employee => 
          employee.name.toLowerCase().includes(query) ||
          employee.email.toLowerCase().includes(query) ||
          employee.department.toLowerCase().includes(query) ||
          employee.position.toLowerCase().includes(query)
        );
      }

      // Apply status filter
      if (this.statusFilter) {
        filtered = filtered.filter(employee => 
          employee.status === this.statusFilter
        );
      }

      return filtered;
    },

    // Calculate active employees
    activeEmployees() {
      return this.employees.filter(emp => emp.status === 'Active').length;
    },

    // Get unique departments
    departments() {
      const depts = [...new Set(this.employees.map(emp => emp.department))];
      return depts.filter(dept => dept);
    },

    // Calculate average salary
    averageSalary() {
      if (this.employees.length === 0) return '0';
      const total = this.employees.reduce((sum, emp) => sum + emp.salary, 0);
      return Math.round(total / this.employees.length).toLocaleString();
    }
  },

  methods: {
    // Initialize the application
    initializeApp() {
      this.loadEmployees();
    },

    // Load employee data
    loadEmployees() {
      this.loading = true;
      
      // Simulate API call with sample data
      setTimeout(() => {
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
        this.loading = false;
      }, 800);
    },

    // Delete employee
    deleteEmployee(id) {
      if (confirm('Are you sure you want to delete this employee? This action cannot be undone.')) {
        // Simulate API call
        this.loading = true;
        setTimeout(() => {
          this.employees = this.employees.filter(emp => emp.id !== id);
          this.loading = false;
          this.showNotification('Employee deleted successfully!', 'success');
        }, 500);
      }
    },

    // Clear all filters
    clearFilters() {
      this.searchQuery = '';
      this.statusFilter = '';
    },

    // Show notification
    showNotification(message, type = 'success') {
      const icon = type === 'success' ? '✅' : type === 'error' ? '❌' : 'ℹ️';
      alert(`${icon} ${message}`);
    },

    // Refresh page
    refreshPage() {
      window.location.reload();
    },

    // Navigate to create page
    navigateToCreate() {
      window.location.href = 'create.html';
    },

    // Navigate to edit page
    navigateToEdit(id) {
      window.location.href = `edit.html?id=${id}`;
    },

    // Format currency
    formatCurrency(amount) {
      return new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD'
      }).format(amount);
    },

    // Get status badge class
    getStatusBadgeClass(status) {
      const statusMap = {
        'Active': 'badge-active',
        'Inactive': 'badge-inactive',
        'Pending': 'badge-pending'
      };
      return statusMap[status] || 'badge-pending';
    }
  },

  // Initialize when component is mounted
  mounted() {
    this.initializeApp();
    
    // Add some entrance animations
    setTimeout(() => {
      const elements = document.querySelectorAll('.fade-in-up, .slide-in-right');
      elements.forEach((el, index) => {
        setTimeout(() => {
          el.style.opacity = '1';
          el.style.transform = 'translateY(0) translateX(0)';
        }, index * 100);
      });
    }, 100);
  }
});

// Create Pinia instance and mount the app
const pinia = createPinia();
app.use(pinia);
app.mount('#app');