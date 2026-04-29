# Security Specification for Apex Ecommerce

## Data Invariants
1. A user cannot set their own role to 'admin' during signup or update.
2. Orders must belong to an authenticated user and have a valid total calculation (simplified as > 0).
3. Products can only be modified by administrators.
4. Users can only access their own private data.

## The "Dirty Dozen" Payloads

1. **Self-Promotion Attack**: `{ "role": "admin" }` sent to `/users/{userId}` by a non-admin.
2. **Hidden Admin Update**: `{ "name": "Hack", "role": "admin" }` sent via partial update.
3. **Ghost Product**: Creating a product with a 1MB description string to bloat storage.
4. **Price Sabotage**: Updating a product price to $0.01.
5. **Orphaned Order**: Placing an order with a non-existent `userId`.
6. **Order Theft**: Reading someone else's order by ID.
7. **Identity Spoofing**: Setting `ownerId` to another user in an order.
8. **PII Leak**: Accessing the `users` collection with a broad query to scrape emails.
9. **Junk ID Poisoning**: Creating a record with a 2KB string as a document ID.
10. **State Skipping**: Updating order status from `pending` directly to `delivered` via client SDK (should be restricted).
11. **Shadow Write**: Adding an extra `isVerified: true` field to a user profile.
12. **Recursive Auth**: Using a client-side custom claim (not possible here, but we check against the database).

## The Test Runner (Mock Logic)
- `users/attacker`: role='customer'
- `users/admin1`: role='admin'
- `products/p1`: { price: 100 }
- `orders/o1`: { userId: 'victim' }

Tests:
1. `attacker` create `products/p2` -> DENY
2. `attacker` get `users/admin1` -> DENY
3. `attacker` update `users/attacker` with `role: admin` -> DENY
4. `attacker` get `orders/o1` -> DENY
5. `admin1` update `products/p1` -> ALLOW
