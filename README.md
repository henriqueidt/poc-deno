# DENO POC

A POC project to explore and test DENO features.

## Running the project

```bash
deno -A main.ts
```

## Testing the project

```bash
deno test
```

## Example curl commands

```bash
curl -X POST \
  -H "Content-Type: application/json" \
  -d '{"message": "Hello from curl!"}' \
  http://localhost:8000
```