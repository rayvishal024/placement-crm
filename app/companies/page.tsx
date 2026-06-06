import { prisma } from "@/lib/prisma";
import { CompanyTable } from "@/components/companies/CompanyTable";
import { AddCompanyDialog } from "@/components/companies/AddCompanyDialog";

export const revalidate = 60;

export default async function CompaniesPage() {
  const companies = await prisma.company.findMany({
    orderBy: {
      createdAt: "desc",
    },
  });

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Companies
        </h1>

        <AddCompanyDialog />
      </div>

      <CompanyTable companies={companies} />
    </div>
  );
}