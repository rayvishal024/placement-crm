import { prisma } from "@/lib/prisma";

import { AddApplicationDialog } from "@/components/applications/AddApplicationDialog";
import { ApplicationTable } from "@/components/applications/ApplicationTable";

export default async function ApplicationsPage() {
  const applications = await prisma.application.findMany({
      include: {
        company: true,
      },

      orderBy: {
        createdAt: "desc",
      },
    });

  const companies = await prisma.company.findMany();

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-3xl font-bold">
          Applications
        </h1>

        <AddApplicationDialog
          companies={companies}
        />
      </div>

      <ApplicationTable
        applications={
          applications
        }
        companies={companies}
      />
    </div>
  );
}