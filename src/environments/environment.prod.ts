export const environment = {
  production: true,
  apiBaseUrl: 'https://your-production-api.com/api', // Production API URL
  assetsUrl: '/assets',
  appName: 'Ecommerce App',
  version: '1.0.0',
  // MongoDB configuration (for backend reference)
  mongodb: {
    uri: 'mongodb+srv://nest-user:sdGROFpbFoOXYNxc@cluster0.vnbrepr.mongodb.net/nestjs-tutorial?retryWrites=true&w=majority&appName=Cluster0',
    database: 'nestjs-tutorial'
  },
  // API endpoints
  endpoints: {
    auth: {
      login: '/auth/login',
      register: '/auth/register',
      logout: '/auth/logout',
      profile: '/auth/profile'
    },
    products: {
      list: '/products',
      create: '/products',
      update: '/products',
      delete: '/products',
      search: '/products/search'
    },
    users: {
      list: '/users',
      create: '/users',
      update: '/users',
      delete: '/users'
    }
  }
};
