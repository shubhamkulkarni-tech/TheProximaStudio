# Development Guide

## Prerequisites

- Node.js 22 or later
- npm 11 or later
- Git
- Visual Studio Code

## Repository Setup

Clone the repository and navigate to the project root.

Install dependencies:

```bash
npm install
```

## Workspace Structure

- client: Public website
- server: Backend API
- admin: Administration dashboard
- docs: Project documentation

## Development Standards

- Use TypeScript wherever applicable.
- Follow modular and reusable architecture.
- Validate incoming data.
- Keep secrets inside environment files.
- Never commit actual environment files.
- Write maintainable and readable code.
- Follow responsive design and accessibility practices.

## Git Workflow

- Use main as the primary branch.
- Create feature branches for new development.
- Use descriptive commit messages.
- Review changes before pushing.