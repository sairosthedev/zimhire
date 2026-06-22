import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { ContactForm } from "@/components/marketing/contact-form"

export default function ContactPage() {
  return (
    <MarketingLayout
      title="Contact us"
      subtitle="Questions about hiring, partnerships or enterprise plans? We'd love to hear from you."
    >
      <ContactForm />
    </MarketingLayout>
  )
}
