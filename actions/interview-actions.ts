"use server";

import { prisma } from "@/lib/prisma";
import { revalidatePath } from "next/cache";

export async function createInterview(
     formData: FormData
) {
     await prisma.interview.create({
          data: {
               companyId: formData.get("companyId" ) as string,

               round: formData.get("round") as string,

               date: new Date( formData.get("date") as string),

               result: formData.get("result") as string,

               notes: formData.get("notes") as string,
          },
     });

     revalidatePath("/interviews");
}

export async function updateInterview(
     id: string,
     formData: FormData
) {
     await prisma.interview.update({
          where: {
               id,
          },

          data: {
               companyId: formData.get(
                    "companyId"
               ) as string,

               round: formData.get(
                    "round"
               ) as string,

               date: new Date(
                    formData.get("date") as string
               ),

               result: formData.get(
                    "result"
               ) as string,

               notes: formData.get(
                    "notes"
               ) as string,
          },
     });

     revalidatePath("/interviews");
}

export async function deleteInterview(
     id: string
) {
     await prisma.interview.delete({
          where: {
               id,
          },
     });

     revalidatePath("/interviews");
}