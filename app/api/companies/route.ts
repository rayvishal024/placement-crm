import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
     try {
          const companies =
               await prisma.company.findMany();

          return NextResponse.json({
               success: true,
               message:
                    "Companies fetched successfully",
               data: companies,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to fetch companies",
               },
               {
                    status: 500,
               }
          );
     }
}

export async function POST(
     request: Request
) {
     try {
          const body =
               await request.json();

          const company =
               await prisma.company.create({
                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Company created successfully",
               data: company,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to create company",
               },
               {
                    status: 500,
               }
          );
     }
}

export async function PUT(
     request: Request
) {
     try {
          const body =
               await request.json();

          const company =
               await prisma.company.update({
                    where: {
                         id: body.id,
                    },

                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Company updated successfully",
               data: company,
          });
     } catch {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Update failed",
               },
               {
                    status: 500,
               }
          );
     }
}


export async function DELETE(
     request: Request
) {
     try {
          const { id } =
               await request.json();

          await prisma.company.delete({
               where: {
                    id,
               },
          });

          return NextResponse.json({
               success: true,
               message:
                    "Company deleted successfully",
          });
     } catch {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Delete failed",
               },
               {
                    status: 500,
               }
          );
     }
}