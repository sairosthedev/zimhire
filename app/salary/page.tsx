import { MarketingLayout } from "@/components/marketing/marketing-layout"
import { SalaryBrowser } from "@/components/salary/salary-browser"

export default function SalaryPage() {
  return (
    <MarketingLayout
      title="Salary intelligence"
      subtitle="Explore salary ranges across roles and industries in Zimbabwe. Data updated monthly."
    >
      <SalaryBrowser />
    </MarketingLayout>
  )
}
