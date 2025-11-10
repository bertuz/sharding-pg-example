A plain simple not-to-follow example of a sharding in postgresql.
This code has been written just for plain simple demonstration purposes on a workshop I threw.

```bash
docker build -t pgshard .
docker run --name pgshard1 -p 5432:5432 -d -e POSTGRES_PASSWORD="password" pgshard
docker run --name pgshard2 -p 5433:5432 -d -e POSTGRES_PASSWORD="password" pgshard
docker run --name pgshard3 -p 5434:5432 -d -e POSTGRES_PASSWORD="password" pgshard

docker run -p 5555:80 -e PGADMIN_DEFAULT_EMAIL="dev@bertamini.net" -e PGADMIN_DEFAULT_PASSWORD="password" dpage/pgadmin4 -d
```

## client

To install dependencies:

```bash
bun install
```

To run:

```bash
bun run index.ts
```

This project was created using `bun init` in bun v1.3.0. [Bun](https://bun.com) is a fast all-in-one JavaScript runtime.
