"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createCompany(formData: FormData) {
     const name = formData.get("name") as string;
     const role = formData.get("role") as string;
     const location = formData.get("location") as string;
     const packageValue = formData.get("package") as string;
     const deadline = formData.get("deadline") as string;

     if (!name || !role || !location || !packageValue ||!deadline) {
          throw new Error("All fields are required");
     }

     await prisma.company.create({
          data: {
               name,
               role,
               location,
               package: packageValue,
               deadline: new Date(deadline),
          },
     });

     revalidatePath("/companies");
}

export async function deleteCompany(id: string) {
     "use server";

     await prisma.company.delete({
          where: {
               id,
          },
     });

     revalidatePath("/companies");
}

export async function updateCompany(
     id: string,
     formData: FormData
) {
     "use server";

     await prisma.company.update({
          where: {
               id,
          },
          data: {
               name: formData.get("name") as string,
               role: formData.get("role") as string,
               location: formData.get("location") as string,
               package: formData.get("package") as string,
               deadline: new Date(
                    formData.get("deadline") as string
               ),
          },
     });

     revalidatePath("/companies");
}