import { MarketingLayout } from "@/components/marketing/marketing-layout"

const sections = [
  {
    title: "Information we collect",
    body: "We collect information you provide when registering, creating a profile, applying for jobs, or contacting us. This may include your name, email, phone number, CV, work history, skills and application activity.",
  },
  {
    title: "How we use your data",
    body: "Your data powers job matching, AI career tools, employer recruitment, and platform analytics. We do not sell personal data to third parties. Employers only see information relevant to your applications.",
  },
  {
    title: "Data security",
    body: "We use industry-standard encryption, secure cloud hosting and access controls to protect your information. All payment processing is handled by certified payment providers.",
  },
  {
    title: "Your rights",
    body: "You can access, update or delete your profile at any time. Contact us at privacy@zimhire.co.zw to request data export or account deletion.",
  },
  {
    title: "Cookies",
    body: "We use cookies to keep you signed in, remember preferences and analyse platform usage. You can manage cookie preferences in your browser settings.",
  },
]

export default function PrivacyPage() {
  return (
    <MarketingLayout
      title="Privacy policy"
      subtitle="Last updated: June 2026"
    >
      <div className="mx-auto max-w-3xl space-y-8">
        <p className="text-muted-foreground leading-relaxed">
          ZimHire (&quot;we&quot;, &quot;us&quot;) is committed to protecting your privacy.
          This policy explains how we collect, use and safeguard your personal information
          when you use our platform.
        </p>
        {sections.map((s) => (
          <section key={s.title}>
            <h2 className="text-lg font-semibold text-foreground">{s.title}</h2>
            <p className="mt-2 leading-relaxed text-muted-foreground">{s.body}</p>
          </section>
        ))}
      </div>
    </MarketingLayout>
  )
}
