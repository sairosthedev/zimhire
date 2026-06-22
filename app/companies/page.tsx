import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { CompanyCard } from "@/components/companies/company-card"
import { companies } from "@/lib/mock-data"

export default function CompaniesPage() {
  return (
    <MarketingLayout
      title="Browse companies"
      subtitle="Discover verified employers hiring across Zimbabwe."
    >
      <div className="flex flex-col gap-4">
        {companies.map((company) => (
          <CompanyCard key={company.id} company={company} />
        ))}
      </div>
    </MarketingLayout>
  )
}
