/** last-mile-dispatch-core REST API — placeholder.
 *
 *  TODO: implement routes for the actions listed in
 *  docs/internet-products/01-todo.md §1.x for this plugin. */

import { Hono, requireAuth } from "@gutu-host";

export const lastMileDispatchCoreRoutes = new Hono();
lastMileDispatchCoreRoutes.use("*", requireAuth);

lastMileDispatchCoreRoutes.get("/", (c) => c.json({
  plugin: "last-mile-dispatch-core",
  status: "scaffold",
  resources: ["dispatch.delivery-jobs","dispatch.riders","dispatch.pickup-points","dispatch.drop-points","dispatch.routes","dispatch.proof-of-delivery","dispatch.cod-collections","dispatch.failed-deliveries","dispatch.return-pickups"],
}));
