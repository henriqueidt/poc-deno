# DENO POC

A POC project to explore and test DENO features.

## Running the project

```bash
deno -A main.ts
```

## Runnin in watch mode

```bash
deno run -A --watch main.ts
```

## Testing the project

```bash
deno test
```

## Example curl commands

1. Create user:
```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"name": "John Doe", "email": "john@example.com"}' \
  http://localhost:8000/user
```