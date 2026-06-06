"use client";

import { Button } from "@/components/ui/button";

import { deleteInterview } from "@/actions/interview-actions";

interface Props {
     interviewId: string;
}

export function DeleteInterviewDialog({
     interviewId,
}: Props) {
     return (
          <form
               action={async () => {
                    await deleteInterview(
                         interviewId
                    );
               }}
          >
               <Button
                    variant="destructive"
                    type="submit"
               >
                    Delete
               </Button>
          </form>
     );
}