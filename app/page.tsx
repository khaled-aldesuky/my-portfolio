import { notFound } from "next/navigation"
import { PortfolioView } from "@/components/portfolio-view"
import { cms } from "@/lib/cms"

export default async function PortfolioPage() {
  const entry = await cms.getEntry("portfolio", "main")

  if (!entry || entry.data.status !== "published") {
    notFound()
  }

  return <PortfolioView data={entry.data} />
}
