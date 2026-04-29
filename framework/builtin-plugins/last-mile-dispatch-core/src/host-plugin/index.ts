/** Host-plugin contribution for last-mile-dispatch-core.
 *
 *  Delivery jobs, riders, pickup/drop points, POD, COD, return pickups.
 *
 *  STATUS: scaffold-only. Resources declared; actions/events/jobs/
 *  workflows TODO. Reference implementation lives in
 *  gutu-plugin-entitlements-core. */

import type { HostPlugin } from "@gutu-host/plugin-contract";
import { migrate } from "./db/migrate";
import { lastMileDispatchCoreRoutes } from "./routes/last-mile-dispatch-core";

export const hostPlugin: HostPlugin = {
  id: "last-mile-dispatch-core",
  version: "1.0.0",
  manifest: {
    label: "Last-mile Dispatch",
    description: "Delivery jobs, riders, pickup/drop points, POD, COD, return pickups.",
    icon: "Truck",
    vendor: "gutu",
    permissions: ["db.read", "db.write", "audit.write"],
  },
  dependsOn: ["auth-core","workflow-core"],
  resources: [
      "dispatch.delivery-jobs",
      "dispatch.riders",
      "dispatch.pickup-points",
      "dispatch.drop-points",
      "dispatch.routes",
      "dispatch.proof-of-delivery",
      "dispatch.cod-collections",
      "dispatch.failed-deliveries",
      "dispatch.return-pickups"
  ],
  migrate,
  routes: [
    { mountPath: "/last-mile-dispatch", router: lastMileDispatchCoreRoutes },
  ],
  health: async () => ({ ok: true }),
};

export * from "./lib";
