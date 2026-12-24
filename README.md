# Vendor B API Service

### Standard Product Data Provider — Banyuwangi Integrator

[![JavaScript](https://img.shields.io/badge/JavaScript-ES6+-yellow?logo=javascript)](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
[![Node.js](https://img.shields.io/badge/Node.js-Runtime-339933?logo=nodedotjs)](https://nodejs.org/)
[![Express.js](https://img.shields.io/badge/Express.js-Framework-black?logo=express)](https://expressjs.com/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-Database-4169E1?logo=postgresql)](https://www.postgresql.org/)
[![Neon](https://img.shields.io/badge/Neon-Cloud%20Database-00E599?logo=neon)](https://neon.tech/)

**Vendor B API Service** is an independent backend service developed as part of the Banyuwangi Integrator project.

The service provides standardized product information through a RESTful API using Express.js and PostgreSQL hosted on Neon.

Unlike legacy-format vendor systems, Vendor B represents product attributes using structured field names and native data types, including numeric prices and Boolean stock availability.

---

## Project Overview

Vendor B is designed to represent a vendor system with a standardized product data structure.

The application retrieves product information from the `products_vendor_b` table and exposes it through an HTTP REST API.

This service allows other applications, particularly Banyuwangi Integrator, to access Vendor B product information without directly interacting with its database.

## Key Features

- RESTful API development using Express.js.
- PostgreSQL database integration through Neon.
- Standardized product data retrieval.
- Numeric product price representation.
- Boolean stock availability representation.
- API health-check endpoint.
- CORS middleware support.
- Centralized error handling.
- Environment-based configuration.

---

## Technology Stack

| Technology | Purpose |
|---|---|
| JavaScript | Programming language |
| Node.js | Backend runtime |
| Express.js | REST API framework |
| PostgreSQL | Relational database |
| Neon | Cloud database hosting |
| node-postgres (`pg`) | Database connectivity |
| dotenv | Environment configuration |
| CORS | Cross-origin resource sharing |

---

## API Documentation

The service provides two HTTP GET endpoints.

### 1. Health Check

Checks the availability of the Vendor B API service.

**Endpoint:**

```http
GET /status
```

**Example Response:**

```json
{
  "ok": true,
  "service": "vendor-b-api"
}
```

### 2. Get Standard Products

Retrieves product records from the Vendor B PostgreSQL database.

**Endpoint:**

```http
GET /products/standard
```

**Database Query:**

```sql
SELECT sku, "productName", price, "isAvailable"
FROM products_vendor_b
ORDER BY sku ASC;
```

**Example JSON Response:**

```json
[
  {
    "sku": "B001",
    "productName": "Sample Product",
    "price": 150000,
    "isAvailable": true
  }
]
```

### Response Field Description

| Field | Data Type | Description |
|---|---|---|
| `sku` | String | Product stock keeping unit |
| `productName` | String | Product name |
| `price` | Number | Product price |
| `isAvailable` | Boolean | Product availability |

The API returns structured product information using numeric and Boolean data types.

---

## Database Structure

The service retrieves product information from the following PostgreSQL table:

**Table: `products_vendor_b`**

| Column | Description |
|---|---|
| `sku` | Product identifier |
| `productName` | Product name |
| `price` | Product price |
| `isAvailable` | Product availability status |

The database connection is handled through a separate `db.js` module.

---

## Project Structure

```text
vendor-b/
│
├── index.js
│   └── Express API server
│
├── db.js
│   └── Neon PostgreSQL connection
│
├── package.json
│   └── Project dependencies and scripts
│
├── package-lock.json
│   └── Dependency lockfile
│
└── .gitignore
    └── Excluded files
```

---

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL / Neon account
- Git

### 1. Clone Repository

```bash
git clone https://github.com/izzah-oss/vendor-b.git
```

### 2. Navigate to Project Directory

```bash
cd vendor-b
```

### 3. Install Dependencies

```bash
npm install
```

### 4. Configure Environment Variables

Configure the database connection variables required by `db.js`.

For example, if the connection module uses `DATABASE_URL`:

```env
DATABASE_URL=your_neon_database_connection_string
```

Do not expose database credentials in a public repository.

### 5. Run the Application

```bash
node index.js
```

If a `start` script is configured in `package.json`, you can also use:

```bash
npm start
```

The default local server address is:

```text
http://localhost:3002
```

---

## Integration with Banyuwangi Integrator

Vendor B serves as an independent product data source in the Banyuwangi Integrator ecosystem.

Its standardized product structure provides a different representation from Vendor A's legacy data format.

**Integration Endpoint:**

```text
GET /products/standard
```

The data can be mapped into a unified product schema by the central integration service.

**Related Projects:**

- [Banyuwangi Integrator](https://github.com/izzah-oss/banyuwangi-integrator)
- [Vendor A API](https://github.com/izzah-oss/vendorA)

---

## Engineering Highlights

This project demonstrates practical implementation of:

- REST API development with Express.js.
- PostgreSQL database connectivity.
- Cloud database integration using Neon.
- Standardized product data representation.
- Numeric and Boolean data handling.
- Middleware configuration using CORS.
- API health monitoring.
- Backend error handling.
- Separation between API services and database connections.

---

## Project Information

| Attribute | Details |
|---|---|
| Project Name | Vendor B API Service |
| Project Category | Backend Development |
| Programming Language | JavaScript |
| Runtime | Node.js |
| Framework | Express.js |
| Database | PostgreSQL (Neon) |
| API Architecture | REST API |
| Default Port | 3002 |
| Parent Project | Banyuwangi Integrator |

---

## Author

**izzah-oss**

Backend Development & System Interoperability Project

- GitHub: [@izzah-oss](https://github.com/izzah-oss)
- Repository: [Vendor B API](https://github.com/izzah-oss/vendor-b)
- Main Project: [Banyuwangi Integrator](https://github.com/izzah-oss/banyuwangi-integrator)

---

*Part of the Banyuwangi Integrator ecosystem — demonstrating REST API development, standardized data services, and PostgreSQL integration.*
