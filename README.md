# Last-mile Dispatch

Delivery jobs, riders, pickup/drop points, POD, COD, return pickups.

**Status**: scaffold-only. Resources are declared and the plugin loads
into HOST_PLUGINS, but actions/events/jobs/workflows are TODOs. See
[docs/internet-products/01-todo.md](../../docs/internet-products/01-todo.md)
for per-plugin acceptance criteria.

## Resources

- `dispatch.delivery-jobs`
- `dispatch.riders`
- `dispatch.pickup-points`
- `dispatch.drop-points`
- `dispatch.routes`
- `dispatch.proof-of-delivery`
- `dispatch.cod-collections`
- `dispatch.failed-deliveries`
- `dispatch.return-pickups`

## Hard dependencies

- `auth-core`
- `workflow-core`

## Author guide

Use `gutu-plugin-entitlements-core` as the canonical reference. Mirror
its structure: actions/, events/, jobs/, services/, tests/. Every action
returns `CommandResult<T>`; every state change emits a domain event via
`recordAudit`.
