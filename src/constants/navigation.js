import { Compass, Home, Bookmark, Grid } from "lucide-react";

export const NAV_LINKS = [
  {
    id: 1,
    title: "Home",
    path: "/",
    icon: Home,
  },
  {
    id: 2,
    title: "Explore",
    path: "/explore",
    icon: Compass,
  },
  {
    id: 3,
    title: "Dashboard",
    path: "/dashboard",
    icon: Grid,
  },
  {
    id: 4,
    title: "Bookmarks",
    path: "/bookmarks",
    icon: Bookmark,
  },
];