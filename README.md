# CSU CampusCart API

* **Course:** ITE 18 - Application Development and Emerging Technologies
* **Section:** ITE 18 - AQCK1
* **Students:** Trisha Mae B. Degamo & James Harold P. Gruta
* **Instructor:** Ms. Glaicel Araneta

## 📌 Project Overview
CSU CampusCart is a secure, RESTful API backend for a single-campus marketplace. It allows verified students to buy and sell items, manage carts, process orders with ACID transactions, track face-to-face deliveries, and communicate securely. The system strictly enforces campus email domains and platform moderation policies.

## 🚀 Tech Stack
*   **Framework:** NestJS (Node.js)
*   **Database:** PostgreSQL
*   **ORM:** Prisma 7
*   **Authentication:** JWT (JSON Web Tokens) & Passport
*   **Security:** Bcrypt (Password Hashing) & `@nestjs/throttler` (Rate Limiting)
*   **Documentation:** Swagger / OpenAPI

## ✨ Key Features
*   **Authentication & Security:** 
    *   Strict campus email domain restriction (`@carsu.edu.ph`).
    *   JWT-based authentication.
    *   Role-Based Access Control (Buyer, Seller, Admin).
    *   **Tiered Rate Limiting (`@nestjs/throttler`):** Protects the API against brute-force attacks and DDoS by limiting requests (e.g., 5 requests/min for Login/Register, 100 requests/min globally).
*   **Marketplace Operations:**
    *   Sellers can apply for a store and manage their product inventory.
    *   **Strict Policy Enforcement:** Automatically blocks the upload of prohibited items (weapons, drugs, etc.) using a keyword blacklist.
    *   Users can report suspicious products for Admin review.
*   **Transactions & Delivery:**
    *   **ACID Transactions:** Cart checkout deducts stock and creates orders atomically to prevent race conditions.
    *   **Cancellation Policy:** Orders can only be cancelled while in `PENDING` status.
    *   **Dual-Confirmation Delivery:** Tracks the face-to-face pickup until both the buyer and seller confirm the hand-over.
    *   **Order Tracking History:** A complete, immutable timeline of every order state change.
*   **Communication & Engagement:**
    *   Event-driven automated notifications (Order placed, ready for pickup, new messages).
    *   Direct messaging system between users.
    *   Verified buyers can leave reviews on completed orders.

## ⚙️ Installation & Setup (Local Development)

1. **Clone the repository:**
   ```bash
   git clone https://github.com/shang78/campuscart-api.git
   cd campuscart-api