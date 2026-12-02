// Build-time entry: renders the landing page to static HTML so crawlers and
// link-preview bots see real content. Built with `vite build --ssr` and run by
// prerender.mjs; the client still mounts with createRoot and replaces it.
import { renderToString } from "react-dom/server";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import LandingContent, { heroCtaClassName } from "@/components/landing/LandingContent";

export function render(): string {
  return renderToString(
    <LandingContent
      cta={
        <Button asChild size="lg" className={heroCtaClassName}>
          <a href="/auth">
            <Sparkles className="w-5 h-5 mr-2" />
            Create Your Site
          </a>
        </Button>
      }
    />,
  );
}
