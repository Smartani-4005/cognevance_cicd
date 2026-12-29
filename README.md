# CI/CD Pipeline Automation System

Node.js (Express) app that is tested, packaged with Docker, pushed to Docker Hub and deployed to Render by GitHub Actions.

## Workflow
push to main -> install, build check, test -> build and push image -> trigger Render deploy

Pull requests run the tests only.

## Run locally
    npm ci
    npm test
    npm start

## Secrets (Settings > Secrets and variables > Actions)
- DOCKERHUB_USERNAME
- DOCKERHUB_TOKEN
- RENDER_DEPLOY_HOOK

## Monitoring
- Build and deployment status: GitHub Actions tab
- Application logs: Render dashboard > Logs
- Health check: /health
