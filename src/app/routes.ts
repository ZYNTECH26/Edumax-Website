import { createBrowserRouter, redirect } from "react-router";
import { Layout } from "../site/parts";
import Home from "../site/pages/Home";
import About from "../site/pages/About";
import Academics from "../site/pages/Academics";
import Admissions from "../site/pages/Admissions";
import Fees from "../site/pages/Fees";
import Life from "../site/pages/Life";
import Contact from "../site/pages/Contact";
import Apply from "../site/pages/Apply";
import News, { NewsPost } from "../site/pages/News";
import NotFound from "../site/pages/NotFound";

// The public school website. Admin (applications, news, gallery) lives in the
// Edumax dashboard; this site reads posts and sends applications.
export const router = createBrowserRouter([
  {
    Component: Layout,
    children: [
      { path: "/", Component: Home },
      { path: "/about", Component: About },
      { path: "/academics", Component: Academics },
      { path: "/admissions", Component: Admissions },
      { path: "/fees", Component: Fees },
      { path: "/student-life", Component: Life },
      { path: "/contact", Component: Contact },
      { path: "/apply", Component: Apply },
      { path: "/news", Component: News },
      { path: "/news/:id", Component: NewsPost },
      { path: "/blog", loader: () => redirect("/news") },
      { path: "*", Component: NotFound },
    ],
  },
]);
