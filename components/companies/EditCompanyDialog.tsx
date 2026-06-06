"use client"
import { useState } from "react";

import {
     Dialog,
     DialogContent,
     DialogHeader,
     DialogTitle,
     DialogTrigger,
} from "@/components/ui/dialog";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

import { updateCompany } from "@/actions/company-actions";

interface Company {
     id: string;
     name: string;
     role: string;
     location: string;
     package: string;
     deadline: Date;
}

interface Props {
     company: Company;
}

export function EditCompanyDialog({
     company,
}: Props) {

     const [open, setOpen] = useState(false);

     return (
          <Dialog
               open={open}
               onOpenChange={setOpen}
          >
               <DialogTrigger asChild>
                    <Button variant="outline">
                         Edit
                    </Button>
               </DialogTrigger>

               <DialogContent>
                    <DialogHeader>
                         <DialogTitle>
                              update Company
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await updateCompany(
                                   company.id,
                                   formData
                              );

                              setOpen(false);
                         }}
                    >
                         <Input
                              name="name"
                              defaultValue={company.name}
                         />

                         <Input
                              name="role"
                              defaultValue={company.role}
                         />

                         <Input
                              name="location"
                              defaultValue={company.location}
                         />

                         <Input
                              name="package"
                              defaultValue={company.package}
                         />

                         <Input
                              name="deadline"
                              defaultValue={new Date(
                                   company.deadline
                              ).toISOString().split("T")[0]}
                              type="date"
                         />

                         <Button
                              type="submit"
                              className="w-full"
                         >
                              Save Changes
                         </Button>
                    </form>
               </DialogContent>
          </Dialog>
     );
}