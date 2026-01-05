import Fastify from "fastify";
const fastify = Fastify({ logger: false });

// POST: Data save karo (DB me)
fastify.post("/api/users-create", async (req, reply) => {
  const newUser = req.body;
  return newUser;
});

fastify.get("/api/users-get", async (req, reply) => {
  return {
    message: "User data fetched successfully",
  };
});


const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: "0.0.0.0" });
    console.log("Server listening on http://localhost:3000");
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();
