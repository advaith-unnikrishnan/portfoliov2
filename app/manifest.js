import { siteConfig as c } from "../content/site";
export default function manifest() {
  return {
    name: c.site.name,
    short_name: c.site.name,
    description: c.site.description,
    start_url: "/",
    display: "standalone",
    background_color: "#f7f0e6",
    theme_color: "#f7f0e6",
    icons: [{ src: "/favicon.ico", sizes: "48x48", type: "image/x-icon" }],
  };
}
