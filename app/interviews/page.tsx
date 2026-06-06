import { prisma } from "@/lib/prisma";

import { AddInterviewDialog } from "@/components/interviews/AddInterviewDialog";

import { InterviewTable } from "@/components/interviews/InterviewTable";

export default async function InterviewsPage() {
  const interviews = await prisma.interview.findMany({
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
          Interviews
        </h1>

        <AddInterviewDialog
          companies={companies}
        />
      </div>

      <InterviewTable
        interviews={interviews}
        companies={companies}
      />
    </div>
  );
}