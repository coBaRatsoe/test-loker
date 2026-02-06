import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  layout("./layouts/main-layout.tsx", [
    route("test-layout", "routes/layout-test.tsx"),
    route("test-select", "routes/layout-select.tsx"),
    route("test-layout-form", "routes/layout-form.tsx"),
  ]),
] satisfies RouteConfig;
