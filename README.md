# AWS Lambda SES Email Service

A service for sending emails through AWS SES (Simple Email Service), deployed as an AWS Lambda function via the Serverless Framework, together with a Next.js "Contact Us" frontend form.

## Project Structure

```
.
├── handler.js          # Lambda function createContact — sends an email via AWS SES
├── serverless.yml       # Serverless Framework config (Lambda + API Gateway + IAM)
├── package.json          # Backend dependencies
└── front-end/            # Next.js app with the contact form
    ├── src/app/page.tsx    # Page with the form that calls the API
    └── package.json
```

## How It Works

1. The frontend (Next.js) renders a form with `to`, `from`, `subject`, and `message` fields.
2. On submit, it sends a `POST` request to the API Gateway `/contact-us` endpoint.
3. AWS Lambda (`handler.createContact`) receives the request, validates the body, and sends the email via AWS SES.

## Prerequisites

- [Node.js](https://nodejs.org/) 20+ and npm
- An AWS account with configured credentials (`aws configure` or `~/.aws/credentials`)
- [Serverless Framework](https://www.serverless.com/) v4 (install globally with `npm install -g serverless`, or run via `npx serverless`)
- Verified sender (`from`) and recipient (`to`) email addresses in AWS SES — while the SES account is in **sandbox mode**, you can only send emails between verified addresses. Verify an address in the AWS Console → SES → Verified identities, or via CLI:
  ```
  aws ses verify-email-identity --email-address you@example.com
  ```

## Running the Backend (AWS Lambda + SES)

```bash
# 1. Install dependencies
npm install

# 2. Configure AWS credentials (if not already set up)
aws configure
# or
serverless config credentials --provider aws --key <ACCESS_KEY> --secret <SECRET_KEY>

# 3a. Local development — Serverless Framework spins up a dev environment
#     that tunnels requests to the real AWS Lambda
serverless dev

# 3b. Or deploy straight to AWS
serverless deploy
```

After deploying (or running `serverless dev`), the console output will show an endpoint URL like:

```
https://xxxxxxxxxx.execute-api.us-east-1.amazonaws.com/dev/contact-us
```

You'll need this URL for the frontend (see below).

### Testing the Endpoint Directly

```bash
curl -X POST https://<your-endpoint>/dev/contact-us \
  -H "Content-Type: application/json" \
  -d '{
    "to": "recipient@example.com",
    "from": "sender@example.com",
    "subject": "Test",
    "message": "Hello from curl!"
  }'
```

A successful response looks like: `{"message":"email sent successfully!","success":true}`.

## Running the Frontend (Next.js)

```bash
cd front-end
npm install
npm run dev
```

The app will be available at [http://localhost:3000](http://localhost:3000).

> **Important:** the API URL is hardcoded in `front-end/src/app/page.tsx` (inside the `fetch(...)` call). Before running locally, replace it with your own endpoint from the `serverless deploy` / `serverless dev` step above.

## Environment Variables

The project doesn't use `.env` files — AWS credentials are picked up from your local AWS profile (via AWS CLI / `~/.aws/credentials`), and permissions to send email (`ses:SendEmail`, `ses:SendRawEmail`) are granted through the IAM role defined in `serverless.yml`.

## Useful Commands

| Command | Description |
|---|---|
| `serverless deploy` | Deploy the stack to AWS |
| `serverless dev` | Local development with tunneling to Lambda |
| `serverless invoke --function create --data '{...}'` | Invoke the function directly |
| `serverless remove` | Remove deployed resources from AWS |
| `npm run dev` (in `front-end/`) | Run the frontend locally |
| `npm run build` (in `front-end/`) | Build the frontend for production |
