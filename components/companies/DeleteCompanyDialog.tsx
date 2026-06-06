"use client";

import { deleteCompany } from "@/actions/company-actions";
import { Button } from "@/components/ui/button";

interface Props {
     companyId: string;
}

export function DeleteCompanyDialog({
     companyId,
}: Props) {
     return (
          <form
               action={async () => {
                    await deleteCompany(companyId);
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