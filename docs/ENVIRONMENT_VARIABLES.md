# Environment Variables



## Overview



Environment variables store configuration and sensitive credentials outside source code.



## Root



\- NODE\_ENV: Application environment.



## Client



\- NEXT\_PUBLIC\_APP\_NAME: Public application name.

\- NEXT\_PUBLIC\_APP\_URL: Public website URL.

\- NEXT\_PUBLIC\_API\_URL: Backend API URL.



## Server



\- NODE\_ENV: Application environment.

\- PORT: Backend server port.

\- CLIENT\_URL: Allowed frontend origin.

\- MONGODB\_URI: MongoDB connection string.

\- JWT\_SECRET: Authentication signing secret.

\- JWT\_EXPIRES\_IN: Token expiration.

\- AWS\_REGION: AWS region.

\- AWS\_S3\_BUCKET: S3 bucket name.

\- AWS\_ACCESS\_KEY\_ID: AWS access key.

\- AWS\_SECRET\_ACCESS\_KEY: AWS secret key.

\- SMTP\_HOST: Email server hostname.

\- SMTP\_PORT: Email server port.

\- SMTP\_USER: Email account username.

\- SMTP\_PASSWORD: Email account password.

\- SMTP\_FROM: Sender email address.



## Security Rules



\- Never commit actual .env files.

\- Keep credentials out of source code.

\- Use strong, unique secrets.

\- Share credentials only through secure channels.

\- Use .env.example files as configuration templates.


