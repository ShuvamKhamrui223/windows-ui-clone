import { type RouteConfig, index } from "@react-router/dev/routes";

export default [
    index("routes/home.tsx"),
    {
        file: "routes/settings.tsx",
        path: "/settings",
        children: [
            {
                file: "routes/background.tsx", index: true
            },
            {
                file: "routes/taskbar.tsx", path: "taskbar"
            },
            {
                file: "routes/theme.tsx", path: "theme"
            }
        ]
    }
] satisfies RouteConfig;
