export default {
  apps: [
    {
      name: "nextjs-app",
      script: "npm",
      args: "start",
      exec_mode: "cluster",
      instances: 1,
      port:8080,
      env: {
        NODE_ENV: "production",
      },
    },
  ],
};
