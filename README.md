# yardSale backend

REST API for a store: products, cart, wish list, users, customers and orders, with token login.

Built with Node, Express, Sequelize and Postgres.

## Requirements

- Node 18 or later
- Docker, for the local database

## Setup

1. Install the packages:

   ```bash
   npm install
   ```

2. Start Postgres (port 5432) and pgAdmin (port 5050):

   ```bash
   docker compose up -d
   ```

3. Create a `.env` file in the root with these variables:

   | Variable | Description |
   | --- | --- |
   | `PORT` | Port of the API, for example `3000` |
   | `DB_USER` | Database user |
   | `DB_PASSWORD` | Database password |
   | `DB_HOST` | Database host, `localhost` with Docker |
   | `DB_PORT` | Database port, `5432` with Docker |
   | `DB_NAME` | Database name, `yard_sale` with Docker |
   | `JWT_SECRET` | Secret used to sign the tokens. Use a long random text |

   The user and password of the local database are in `docker-compose.yml`.

4. Create the tables:

   ```bash
   npm run migrations:run
   ```

5. Start the API:

   ```bash
   npm run dev
   ```

`GET http://localhost:3000/api` responds `Server on`.

## Commands

| Command | What it does |
| --- | --- |
| `npm run dev` | Starts the API and restarts it on every change |
| `npm start` | Starts the API |
| `npm run migrations:generate <name>` | Creates a migration |
| `npm run migrations:run` | Applies the pending migrations |
| `npm run migrations:revert` | Reverts the last migration |
| `npm run migrations:delete` | Reverts all the migrations |

## Endpoints

All of them start with `/api/v1`.

| Resource | Endpoints |
| --- | --- |
| Products | `GET /products`, `GET /products/:id`, `POST /products`, `PATCH /products/:id`, `DELETE /products/:id` |
| Cart | `GET /cart`, `POST /cart`, `DELETE /cart/:id` |
| Wish list | `GET /wish`, `POST /wish`, `DELETE /wish/:id` |
| Users | `GET /users`, `GET /users/:id`, `POST /users`, `PATCH /users/:id`, `DELETE /users/:id` |
| Customers | `GET /customers`, `POST /customers`, `PATCH /customers/:id`, `DELETE /customers/:id` |
| Orders | `GET /orders`, `GET /orders/:id`, `POST /orders`, `POST /orders/add-item`, `DELETE /orders` |
| Login | `POST /auth/login` |
| Profile | `GET /profile/my-orders` |

### Login

Send the email in the `username` field:

```bash
curl -X POST http://localhost:3000/api/v1/auth/login \
  -H "Content-Type: application/json" \
  -d '{"username": "ana@example.com", "password": "secret123"}'
```

Use the token of the response in the private routes:

```text
Authorization: Bearer <token>
```

## Structure

```text
api/
  index.js       Entry point
  routes/        Receive the requests and respond
  middlewares/   Validation, permissions and errors
  schemas/       Rules of the data in each request
  services/      Business logic
  helpers/       Operations shared by the services
  libs/          Database connection
  db/            Models and migrations
  utils/auth/    Login strategies
```
