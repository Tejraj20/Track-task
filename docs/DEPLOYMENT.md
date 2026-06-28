# Slate Deployment Guide

This document describes how to deploy the Slate full-stack workspace into production environments.

## Local Verification & Building

Prior to deploying, always build and run the linter locally:

```bash
# Clean up existing artifacts
npm run clean

# Run TypeScript checking (Linter)
npm run lint

# Build production assets and compile CJS bundle
npm run build
```

## Environment Variables

Ensure the following variables are configured in the target container environment (such as Google Cloud Run, AWS App Runner, or Heroku):

| Variable Name | Description | Required | Example |
|---|---|---|---|
| `NODE_ENV` | Mode indicator for Express and Vite | Yes | `production` |
| `GEMINI_API_KEY` | Key for Google Gemini integrations | Yes | `AIzaSy...` |
| `MONGODB_URI` | Connection URI for Mongoose Atlas | Yes | `mongodb+srv://...` |
| `APP_URL` | Self-referential service endpoint URL | Yes | `https://slate-app.run.app` |

---

## Deploying to Cloud Run

Slate is perfectly structured to run as a single Docker container on Google Cloud Run:

1. **Dockerize**: Build a Docker image matching the node environment version.
2. **Expose Port 3000**: Ensure the ingress router forwards to port `3000`.
3. **Set env vars**: Populate the required variables in the Cloud Run configuration console.
