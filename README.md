# Multi-Tenant Issue Management API

A backend API built with **NestJS** and **Prisma (SQLite)** that supports **multi-tenant issue management**, **role-based authorization**, and **activity tracking**.

This project was implemented as part of a backend hiring assignment, with focus on **clean architecture**, **data isolation**, and **authorization logic**.

---

## 🚀 Tech Stack

- **Node.js**
- **NestJS**
- **Prisma ORM (v5)**
- **SQLite**
- **TypeScript**

---

## 📂 Folder Structure

```
src/
├── prisma/                    # Prisma service and module
├── issues/                    # Issue module
│   ├── dto/                   # Data transfer objects
│   ├── issues.controller.ts   # Route handlers
│   ├── issues.service.ts      # Business logic
│   └── issues.module.ts       # Module definition
├── admin.guard.ts             # Role-based authorization
├── user-context.middleware.ts # Mock authentication
├── app.module.ts
└── main.ts

prisma/
└── schema.prisma
```

---

## 🔐 Authentication (Mocked)

Authentication is mocked using HTTP headers. Each request must include:

| Header | Type | Values |
|--------|------|--------|
| `x-user-id` | number | User ID |
| `x-org-id` | number | Organization ID |
| `x-role` | string | `ADMIN` or `MEMBER` |

The middleware reads these headers and attaches a `user` object to the request.

---

## 🏢 Multi-Tenancy Strategy

- All data is **logically isolated by `organizationId`**
- The `organizationId` is derived from request headers
- Every database query is scoped using `organizationId`

### Example

```typescript
this.prisma.issue.findMany({
  where: { organizationId: user.organizationId },
});
```

This ensures no cross-organization data leakage.

---

## 🔑 Authorization Logic

| Role | Permissions |
|------|-------------|
| **ADMIN** | Create, update, delete issues |
| **MEMBER** | View issues only |

Authorization is enforced using NestJS Guards, while ownership is enforced in the service layer.

---

## 📝 Features

- ✅ Create issue
- ✅ Get all issues (organization-scoped)
- ✅ Get single issue
- ✅ Update issue (ADMIN only)
- ✅ Delete issue (ADMIN only)
- ✅ Activity logging on status/assignee changes

---

## 🧪 Getting Started

### Installation

```bash
npm install
```

### Setup Database

```bash
npx prisma generate
npx prisma migrate dev --name init
```

### Run Server

```bash
npm run start
```

Server runs on `http://localhost:3000`

---

## 🧪 Testing the API

```bash
curl http://localhost:3000/issues \
  -H "x-user-id: 1" \
  -H "x-org-id: 100" \
  -H "x-role: ADMIN"
```

---

## ⚠️ Design Decisions & Trade-offs

- Authentication is mocked to focus on backend architecture
- SQLite used for simplicity and quick setup
- Role values stored as strings due to SQLite limitations
- Pagination and filtering skipped due to time constraints

---

## 📈 Scalability Considerations

For production deployment:

- Add database indexing on `organizationId`
- Implement activity table archiving
- Consider separate databases per tenant
- Replace mocked headers with JWT/OAuth authentication

---

## ✅ Pre-Deployment Checklist

- [ ] `npm run start` works
- [ ] `npx prisma migrate dev` runs without error
- [ ] README added
- [ ] `.env.example` present
- [ ] No `node_modules` committed
- [ ] Prisma version pinned (`@prisma/client@5`)

---

## 📖 Next Steps

- Review your repo before submission
- Prepare interview explanation answers
- Write submission email

