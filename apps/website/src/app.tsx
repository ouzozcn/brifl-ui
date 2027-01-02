import { Toaster, TooltipProvider } from "@brifl/react";
import { Route, Routes } from "react-router";

import { DocsLayout } from "./layout/docs-layout";
import { Layout } from "./layout/layout";
import { allExamples, getPreview, getPreviewPath } from "./lib/examples";
import { components } from "./lib/pages";
import { AiPage } from "./pages/ai";
import { ChangelogPage } from "./pages/changelog";
import { ColorPage } from "./pages/color";
import { ComponentPage } from "./pages/component";
import { GalleryPage } from "./pages/gallery";
import { HomePage } from "./pages/home";
import { IconsPage } from "./pages/icons";
import { InstallationPage } from "./pages/installation";
import { NotFoundPage } from "./pages/not-found";
import { PreviewPage } from "./pages/preview";
import { TechStackPage } from "./pages/tech-stack";
import { ThemingPage } from "./pages/theming";
import { TypographyPage } from "./pages/typography";

export function App() {
  return (
    <TooltipProvider>
      <Routes>
        {allExamples.map(({ page, file }) => {
          const path = getPreviewPath(page, file);
          return <Route key={path} path={path} element={<PreviewPage preview={getPreview(page, file)} />} />;
        })}
        <Route element={<Layout />}>
          <Route index element={<HomePage />} />
          <Route element={<DocsLayout />}>
            <Route path="installation" element={<InstallationPage />} />
            <Route path="theming" element={<ThemingPage />} />
            <Route path="ai" element={<AiPage />} />
            <Route path="tech-stack" element={<TechStackPage />} />
            <Route path="changelog" element={<ChangelogPage />} />
            <Route path="color" element={<ColorPage />} />
            <Route path="typography" element={<TypographyPage />} />
            <Route path="icons" element={<IconsPage />} />
            <Route path="components" element={<GalleryPage />} />
            {components.map((page) => (
              <Route key={page.slug} path={page.slug} element={<ComponentPage key={page.slug} page={page} />} />
            ))}
          </Route>
          <Route path="*" element={<NotFoundPage />} />
        </Route>
      </Routes>
      <Toaster />
    </TooltipProvider>
  );
}
