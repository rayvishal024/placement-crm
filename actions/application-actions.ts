"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createApplication(
     formData: FormData
) {
     await prisma.application.create({
          data: {
               companyId: formData.get(
                    "companyId"
               ) as string,

               status: formData.get(
                    "status"
               ) as any,

               appliedDate: new Date(
                    formData.get(
                         "appliedDate"
                    ) as string
               ),

               notes: formData.get(
                    "notes"
               ) as string,
          },
     });

     revalidatePath("/applications");
}

export async function updateApplication(
     id: string,
     formData: FormData
) {
     "use server";

     await prisma.application.update({
          where: {
               id,
          },
          data: {
               companyId: formData.get(
                    "companyId"
               ) as string,

               status: formData.get(
                    "status"
               ) as any,

               appliedDate: new Date(
                    formData.get(
                         "appliedDate"
                    ) as string
               ),

               notes: formData.get(
                    "notes"
               ) as string,
          },
     });

     revalidatePath("/applications");
}

export async function deleteApplication(
     id: string
) {
     await prisma.application.delete({
          where: {
               id,
          },
     });

     revalidatePath("/applications");
}