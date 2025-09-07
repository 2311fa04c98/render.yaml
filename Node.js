services:
  - type: web
    name: weather-app
    env: node
    plan: free
    buildCommand: npm install
    startCommand: npm start
    branch: main
    autoDeploy: true
