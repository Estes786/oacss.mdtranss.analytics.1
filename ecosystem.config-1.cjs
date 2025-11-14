module.exports = {
  apps: [
    {
      name: 'oasis-analytics',
      script: 'npm',
      args: 'start',
      cwd: '/home/user/webapp/oasis-analytics/frontend-nextjs',
      env: {
        NODE_ENV: 'production',
        PORT: 3000,
        HOSTNAME: '0.0.0.0'
      },
      watch: false,
      instances: 1,
      exec_mode: 'fork',
      autorestart: true,
      max_restarts: 3
    }
  ]
}
