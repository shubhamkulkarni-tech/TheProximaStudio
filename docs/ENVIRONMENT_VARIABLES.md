# Environment Variables



## Overview



Environment variables store configuration and sensitive credentials outside source code.



## Root



- NODE_ENV: Application environment.



## Client



- NEXT_PUBLIC_APP_NAME: Public application name.

- NEXT_PUBLIC_APP_URL: Public website URL.

- NEXT_PUBLIC_API_URL: Backend API URL.



## Server



- NODE_ENV: Application environment.

- PORT: Backend server port.

- CLIENT_URL: Allowed frontend origin.

- MONGODB_URI: MongoDB connection string.

- JWT_SECRET: Authentication signing secret.

- JWT_EXPIRES_IN: Token expiration.

- AWS_REGION: AWS region.

- AWS_S3_BUCKET: S3 bucket name.

- AWS_ACCESS_KEY_ID: AWS access key.

- AWS_SECRET_ACCESS_KEY: AWS secret key.

- SMTP_HOST: Email server hostname.

- SMTP_PORT: Email server port.

- SMTP_USER: Email account username.

- SMTP_PASSWORD: Email account password.

- SMTP_FROM: Sender email address.



## Security Rules



- Never commit actual .env files.

- Keep credentials out of source code.

- Use strong, unique secrets.

- Share credentials only through secure channels.

- Use .env.example files as configuration templates.



