import { PrismaClient } from "@prisma/client";

const prisma = new PrismaClient();

async function main() {
     // Clear existing data
     await prisma.application.deleteMany();
     await prisma.interview.deleteMany();
     await prisma.company.deleteMany();

     // Insert companies
     await prisma.company.createMany({
          data: [
               {
                    name: "Google",
                    role: "Software Engineer",
                    location: "Bangalore",
                    package: "45 LPA",
                    deadline: new Date("2026-08-15"),
               },
               {
                    name: "Microsoft",
                    role: "SDE",
                    location: "Hyderabad",
                    package: "42 LPA",
                    deadline: new Date("2026-08-20"),
               },
               {
                    name: "Amazon",
                    role: "Software Development Engineer",
                    location: "Bangalore",
                    package: "38 LPA",
                    deadline: new Date("2026-08-25"),
               },
          ],
     });

     console.log("🌱 Database seeded successfully");
}

main()
     .catch((e) => {
          console.error(e);
          process.exit(1);
     })
     .finally(async () => {
          await prisma.$disconnect();
     });