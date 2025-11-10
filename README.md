# CyberSource Secure Acceptance Testing Tool

## Requirement
- nodeJS 18+

## Setup
`npm install`

## Configure
- You need to create a configuration file named .env

Copy .env.example to .env, then add or change config values in .env for testing if needed. E.g if you want to test with newly created Secure Acceptance Profile, change ACCESS_KEY, PROFILE_ID, SECRET_KEY.

```apache
ACCESS_KEY=''
PROFILE_ID=''
SECRET_KEY=''
SUBMIT_URL=''
BILL_TO_EMAIL=''
```

- For Testing Server, SUBMIT_URL is https://testsecureacceptance.cybersource.com/pay 
- For Production Server, SUBMIT_URL is https://secureacceptance.cybersource.com/pay

## Run
`npm run start`

## Test
Go to http://localhost:3000/payment-request  
It will automatically redirect to secure acceptance checkout page if your configurations for Secure Acceptance Profile is corrrect.
After successful payment, you will be redirected to callback url configured in Secure Acceptance Settings.
