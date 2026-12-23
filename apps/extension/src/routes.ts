import { createBrowserRouter, createHashRouter } from "react-router";
import { Routes } from "@constants";
import { HomePage, InfoPage, NotFoundPage, Root, SettingsPage } from "@pages";

const { root, settings, info, any } = Routes;

/**
 * The test page is served as static files, so it needs hash URLs: refreshing
 * on a path like /settings would return 404
 */
const createRouter =
  import.meta.env.MODE === "test" ? createHashRouter : createBrowserRouter;

export const routes = createRouter([
  {
    path: root,
    Component: Root,
    children: [
      { index: true, Component: HomePage },
      { path: settings, Component: SettingsPage },
      { path: info, Component: InfoPage },
      { path: any, Component: NotFoundPage },
    ],
  },
]);
