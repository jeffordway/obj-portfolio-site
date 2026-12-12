// Runs in the visitor's browser when the site loads.
// BotID (from Vercel) quietly checks that whoever submits the contact form is
// a real browser, not a spam bot. Visitors never see a puzzle or a "prove you are human" box.
// The server double-checks in src/app/api/contact/route.ts.
import { initBotId } from "botid/client/core";

initBotId({
  protect: [{ path: "/api/contact", method: "POST" }],
});
