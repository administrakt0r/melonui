import Hero1 from "./index";

export default function Hero1Demo() {
  const customNavLinks = [
    { label: "Platform", href: "#", active: true },
    { label: "Solutions", href: "#" },
    { label: "Registry", href: "#" },
    { label: "Pricing", href: "#" },
  ];

  const customSocialLinks = [
    { label: "LinkedIn", href: "https://linkedin.com/company/melonui" },
    { label: "Twitter", href: "https://twitter.com/melonui" },
    { label: "GitHub", href: "https://github.com/melonui" },
  ];

  return (
    <div className="bg-background flex min-h-screen w-full flex-col justify-center">
      <Hero1
        brand="MelonUI"
        navLinks={customNavLinks}
        headline={
          <>
            The registry is the code,
            <br />
            delivery is the speed.
          </>
        }
        ctaLabel="Explore MelonUI Platform"
        ctaHref="#"
        description={"Premium UI components and building blocks that accelerate developers' workflows\n and elevate user experiences to next-generation heights."}
        socialLinks={customSocialLinks}
        signInLabel="Sign in"
        signInHref="#"
      />
    </div>
  );
}
