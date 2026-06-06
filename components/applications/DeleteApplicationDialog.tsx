"use client";

import { Button } from "@/components/ui/button";
import { deleteApplication } from "@/actions/application-actions";

interface Props {
     applicationId: string;
}

export function DeleteApplicationDialog({
     applicationId,
}: Props) {
     return (
          <form
               action={async () => {
                    await deleteApplication(
                         applicationId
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