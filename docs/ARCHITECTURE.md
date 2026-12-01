# System Architecture

## Overview

The Proxima Studio follows an npm workspace monorepo architecture.

## Project Workspaces

| Workspace | Responsibility |
|---|---|
| client | Public-facing website |
| server | Backend REST API |
| admin | Administration dashboard |
| docs | Technical documentation |

## Application Architecture

- Client communicates with the backend through versioned REST APIs.
- Server handles business logic, authentication and data operations.
- MongoDB Atlas stores application data.
- AWS S3 provides media storage.
- Cloudflare provides CDN and security services.

## API Structure

`/api/v1` is the base path for versioned backend endpoints.

## Security

- JWT authentication with HttpOnly cookies.
- Password hashing.
- Input validation using Zod.
- CORS configuration and security headers.
- Environment-based secrets management.