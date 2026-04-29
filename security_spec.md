# Security Specification - Titanium Elite Fitness

## 1. Data Invariants
- A trainer must have a name, role, and image.
- Settings are stored in a single document `global` within the `settings` collection.
- Membership plans must have a price and a name.

## 2. The "Dirty Dozen" Payloads (Denial Tests)
1. Creating a trainer unauthorized (no auth).
2. Updating `settings/global` unauthorized.
3. Deleting a trainer unauthorized.
4. Creating a trainer with a 2MB base64 image string (size limit check).
5. Attempting to set `isAdmin` field in a user document (if we used users).
6. Injecting script tags into `heroTitle`.
7. Creating a trainer with missing required fields.
8. Updating a trainer's ID (poisoning).
9. Modifying `createdAt` field on update.
10. Creating a membership plan with a negative price (if we enforced numeric).
11. Listing trainers unauthorized (if read was restricted).
12. Bulk deleting trainers without permission.

## 3. Policy Summary
- Read: Allow all (public website).
- Write: Allow only authenticated admins.
