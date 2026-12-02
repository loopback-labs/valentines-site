import { Link } from "react-router";
import { Sparkles } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useAuth } from "@/contexts/AuthContext";
import LandingContent, { heroCtaClassName } from "@/components/landing/LandingContent";

function HeroCta() {
  // While auth loads, show the guest CTA so it matches the prerendered HTML
  // instead of flashing a disabled "Loading..." button.
  const { user } = useAuth();

  return (
    <Button asChild size="lg" className={heroCtaClassName}>
      <Link to={user ? "/dashboard" : "/auth"}>
        <Sparkles className="w-5 h-5 mr-2" />
        {user ? "Go to Dashboard" : "Create Your Site"}
      </Link>
    </Button>
  );
}

export default function Index() {
  return <LandingContent cta={<HeroCta />} />;
}
