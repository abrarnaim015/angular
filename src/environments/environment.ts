// export const environment = {
//   apiBaseUrl: 'https://jsonplaceholder.typicode.com',
// } as const;

export const environment = {
  production: false,

  apiBaseUrl: "https://jsonplaceholder.typicode.com",

  appName: "Angular Learning Dashboard",

  features: {
    favorites: true,
    search: true,
  },
} as const;
