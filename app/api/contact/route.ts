export async function POST(request: Request) {
  const body = await request.json();
  const { name, email, message } = body as {
    name?: string;
    email?: string;
    message?: string;
  };

  if (!name || !email || !message) {
    return Response.json(
      { error: "All fields are required." },
      { status: 400 }
    );
  }

  // Runs on the Node.js server (later you can send an email or save to a DB here)
  console.log("New contact form submission:", { name, email, message });

  return Response.json(
    { success: true, reply: `Thanks ${name}, your message was received!` },
    { status: 200 }
  );
}