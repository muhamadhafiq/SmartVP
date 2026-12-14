export default {
  async fetch(request, env) {

    const url = new URL(request.url);

    if (url.pathname === "/api/health") {

      return Response.json({
        status: "success",
        application: "SmartVP",
        database: env.DB ? "connected" : "not connected"
      });

    }

    return env.ASSETS.fetch(request);
  }
};
