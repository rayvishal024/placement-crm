import { prisma } from "@/lib/prisma";
import { NextResponse } from "next/server";

export async function GET() {
     try {
          const interviews =
               await prisma.interview.findMany();

          return NextResponse.json({
               success: true,
               message:
                    "Interviews fetched successfully",
               data: interviews,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to fetch interviews",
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

          const interview =
               await prisma.interview.create({
                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Interview created successfully",
               data: interview,
          });
     } catch (error) {
          return NextResponse.json(
               {
                    success: false,
                    message:
                         "Failed to create interview",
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

          const interview =
               await prisma.interview.update({
                    where: {
                         id: body.id,
                    },

                    data: body,
               });

          return NextResponse.json({
               success: true,
               message:
                    "Interview updated successfully",
               data: interview,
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

          await prisma.interview.delete({
               where: {
                    id,
               },
          });

          return NextResponse.json({
               success: true,
               message:
                    "Interview deleted successfully",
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