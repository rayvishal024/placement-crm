import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
     try {
          const applications =
               await prisma.application.findMany();

          return NextResponse.json({
               success: true,
               message:
                    "Applications fetched successfully",
               data: applications,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to fetch applications",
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

          const application =
               await prisma.application.create({
                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Application created successfully",
               data: application,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to create application",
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

          const application =
               await prisma.application.update({
                    where: {
                         id: body.id,
                    },

                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Application updated successfully",
               data: application,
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

          await prisma.application.delete({
               where: {
                    id,
               },
          });

          return NextResponse.json({
               success: true,
               message:
                    "Application deleted successfully",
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