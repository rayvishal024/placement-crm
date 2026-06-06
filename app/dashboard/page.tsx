import { prisma } from "@/lib/prisma";

import { StatsCard } from "@/components/dashboard/StatsCard";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
     const totalCompanies = await prisma.company.count();

     const totalApplications = await prisma.application.count();

     const totalInterviews = await prisma.interview.count();

     const totalOffers =  await prisma.application.count({
               where: {
                    status: "SELECTED",
               },
          });

     const recentApplications = await prisma.application.findMany({
               include: {
                    company: true,
               },

               orderBy: {
                    createdAt: "desc",
               },

               take: 5,
          });

     const upcomingInterviews = await prisma.interview.findMany({
               include: {
                    company: true,
               },

               orderBy: {
                    date: "asc",
               },

               take: 5,
          });

     return (
          <div className="space-y-8">
               <h1 className="text-3xl font-bold">
                    Dashboard
               </h1>

               <div className="grid gap-4 md:grid-cols-4">
                    <StatsCard
                         title="Companies"
                         value={totalCompanies}
                    />

                    <StatsCard
                         title="Applications"
                         value={totalApplications}
                    />

                    <StatsCard
                         title="Interviews"
                         value={totalInterviews}
                    />

                    <StatsCard
                         title="Offers"
                         value={totalOffers}
                    />
               </div>

               <div className="grid gap-6 md:grid-cols-2">
                    <div className="rounded-lg border p-4">
                         <h2 className="mb-4 text-xl font-semibold">
                              Recent Applications
                         </h2>

                         {recentApplications.map(
                              (application : any) => (
                                   <p key={application.id}>
                                        {
                                             application.company
                                                  .name
                                        }{" "}
                                        - {application.status}
                                   </p>
                              )
                         )}
                    </div>

                    <div className="rounded-lg border p-4">
                         <h2 className="mb-4 text-xl font-semibold">
                              Upcoming Interviews
                         </h2>

                         {upcomingInterviews.map(
                              (interview : any) => (
                                   <p key={interview.id}>
                                        {
                                             interview.company
                                                  .name
                                        }{" "}
                                        - {interview.round}
                                   </p>
                              )
                         )}
                    </div>
               </div>
          </div>
     );
}