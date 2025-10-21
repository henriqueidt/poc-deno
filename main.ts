import { Application } from "jsr:@oak/oak/application";
import { Router } from "jsr:@oak/oak/router";

const router = new Router();

const users: { name: string; email: string }[] = [];

router.get("/", (context) => {
  context.response.body = `
  <!DOCTYPE html>
    <html>
      <head><title>Homepage</title><head>
      <body>
        <h1>This page was built with Deno and Oak</h1>
        <ul>
          ${users.map(user => `<li>${user.name} - ${user.email}</li>`).join("")}
        </ul>
      </body>
    </html>
  `;
});

router.post("/user", async (context) => {
  const body = await context.request.body.json();
  const { name, email } = body;
  if(!name || !email) {
    context.response.status = 400;
    context.response.body = "Name and email are required";
    return;
  }
  users.push({ name, email });
  context.response.status = 201;
  context.response.body = `User ${name} added successfully`;
});

const app = new Application();
app.use(router.routes());
app.use(router.allowedMethods());

console.log("Server is running on http://localhost:8000");
await app.listen({ port: 8000 });