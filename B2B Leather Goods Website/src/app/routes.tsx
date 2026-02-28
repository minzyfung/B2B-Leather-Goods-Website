import { createBrowserRouter } from "react-router";
import { Root } from "./pages/Root";
import { Home } from "./pages/Home";
import { Collections } from "./pages/Collections";
import { CraftMaterials } from "./pages/CraftMaterials";
import { QualityCompliance } from "./pages/QualityCompliance";
import { CaseStudies } from "./pages/CaseStudies";
import { Contact } from "./pages/Contact";
import { NotFound } from "./pages/NotFound";

export const router = createBrowserRouter([
  {
    path: "/",
    Component: Root,
    children: [
      { index: true, Component: Home },
      { path: "collections", Component: Collections },
      { path: "craft-materials", Component: CraftMaterials },
      { path: "quality-compliance", Component: QualityCompliance },
      { path: "case-studies", Component: CaseStudies },
      { path: "contact", Component: Contact },
      { path: "*", Component: NotFound },
    ],
  },
]);
