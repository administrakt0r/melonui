import Hero31 from './index';

export default function Demo() {
  return (
    <div className="h-screen w-full">
      <Hero31
        logoText="MelonUI"
        navItems={['Product', 'About Us', 'Features', 'FAQ', 'Contact']}
        signUpText="Sign up"
        title="Innovation that Drives Impact."
        subtitle="MelonUI empowers teams to build, scale, and transform with technology that drives real results."
        ctaText="Request a Demo"
        trustedByText="TRUSTED BY AMBITIOUS TEAMS"
        backgroundImage="/media/placeholder-preview.svg"
      />
    </div>
  );
}
