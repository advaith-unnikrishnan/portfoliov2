import SiteFrame from "../../components/home/SiteFrame";

export default function BlogLayout({ children }) {
  return <SiteFrame current="/blog">{children}</SiteFrame>;
}
