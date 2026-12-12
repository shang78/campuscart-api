# CSU CampusCart API

**Course:** ITE 18 - Application Development and Emerging Technologies
**Students:** Trisha Mae B. Degamo, James Harold P. Gruta
**Section:** ITE 18 - AQCK1

## Project Overview
CSU CampusCart is a secure, RESTful API backend for a single-campus marketplace. It allows verified students to buy and sell items, manage carts, process orders with ACID transactions, and track face-to-face deliveries.

## Tech Stack
- **Framework:** NestJS (Node.js)
- **Database:** PostgreSQL
- **ORM:** Prisma 7
- **Authentication:** JWT & Passport
- **Documentation:** Swagger & Postman

## Features
- **Authentication:** JWT-based login/registration with strict campus email domain validation (`@csu.edu.ph`).
- **RBAC:** Role-Based Access Control (Buyer, Seller, Admin).
- **ACID Transactions:** Cart checkout deducts stock and creates orders atomically to prevent race conditions.
- **Policies:** Cancellation is only allowed while the order is in `PENDING` status.
- **Reviews:** Buyers can only review items from completed orders.

## Installation & Setup
1. Clone the repository.
2. Run `npm install`.
3. Copy `.env.example` to `.env` and update the `DATABASE_URL` with your PostgreSQL credentials.
4. Run `npx prisma migrate dev` to set up the database.
5. Run `npx ts-node prisma/seed.ts` to populate initial data.
6. Run `npm run start:dev`.

## API Documentation
Once the server is running, access the Swagger UI at:
`http://localhost:3000/api/docs`