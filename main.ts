Deno.serve({
  port: 8000,
  handler: async (req) => {
    console.log(`Received request: ${req.method} ${req.url}`);

    if(req.body) {
      const bodyText = await req.text();
      console.log(`Request body: ${bodyText}`);
    }


    const responseBody = JSON.stringify({ message: "Hello, Deno!" });

    return new Response(responseBody, {
      status: 200,
      headers: { "Content-Type": "application/json" },
    });
  },
});