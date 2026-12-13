# Security Specification — Havila Consultant Firestore Rules

## 1. Data Invariants
1. **PII Isolation**: Every document in `/property_enquiries/{enquiryId}` contains buyer PII (`fullName`, `phoneNumber`, `emailAddress`). Public visitors may ONLY `create` an enquiry; `get`, `list`, `update`, and `delete` are strictly restricted to verified company owners (`isAdmin()` with `email_verified == true`).
2. **Initial Status Enforcement**: Newly created enquiries MUST start with `status == "new"` and `createdAt == request.time`.
3. **Immutable Enquiry Content**: Once submitted, buyer contact fields (`fullName`, `phoneNumber`, `propertyOfInterest`, `subject`, `message`, `submissionDate`, `createdAt`) cannot be altered; admins may only update `status` and `updatedAt`.
4. **Strict Field Allowlisting & Bounds**: Every string field is length-bounded and format-checked (`phoneNumber`, `emailAddress`, `submissionDate`, `propertyOfInterest`, `status`) to prevent resource poisoning and shadow fields.
5. **Admin Isolation**: `/admins/{adminId}` is read-only for existing admins and non-writable from client SDKs.

## 2. Adversarial Payloads ("Dirty Dozen")
1. **Unauthenticated List Scrape**: Unauthenticated `list` on `/property_enquiries` -> `PERMISSION_DENIED`.
2. **Signed-in Non-Admin Read**: Non-admin signed-in user `get` on `/property_enquiries/{id}` -> `PERMISSION_DENIED`.
3. **Unverified Admin Email Spoof**: Signed-in user with owner email but `email_verified: false` -> `PERMISSION_DENIED`.
4. **Shadow Field Injection on Create**: Create payload with extra field `isAdmin: true` -> `PERMISSION_DENIED`.
5. **Status Skipping on Create**: Create payload with `status: "contacted"` instead of `"new"` -> `PERMISSION_DENIED`.
6. **Client Timestamp Spoofing**: Create payload with client-forged `createdAt` timestamp instead of `request.time` -> `PERMISSION_DENIED`.
7. **Oversized Message Bomb**: Create payload with `message` > 2000 characters -> `PERMISSION_DENIED`.
8. **ID Poisoning**: Create/get with invalid or >128 char document ID containing `/` or spaces -> `PERMISSION_DENIED`.
9. **Invalid Property Enum**: Create payload with arbitrary `propertyOfInterest` outside allowed values -> `PERMISSION_DENIED`.
10. **Invalid Phone Format**: Create payload with malformed `phoneNumber` -> `PERMISSION_DENIED`.
11. **Mutating Buyer Message on Admin Update**: Admin update attempting to alter `message` or `createdAt` -> `PERMISSION_DENIED`.
12. **Self-Promotion to Admin**: Non-admin attempting to write `/admins/{uid}` -> `PERMISSION_DENIED`.
