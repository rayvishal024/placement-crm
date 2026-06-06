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

import { createCompany } from "@/actions/company-actions";

export function AddCompanyDialog() {
     const [open, setOpen] = useState(false);

     return (
          <Dialog
               open={open}
               onOpenChange={setOpen}>
               <DialogTrigger asChild>
                    <Button>
                         Add Company
                    </Button>
               </DialogTrigger>

               <DialogContent>
                    <DialogHeader>
                         <DialogTitle>
                              Add Company
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await createCompany(formData);
                              setOpen(false);
                         }}
                         className="space-y-4"
                    >
                         <Input
                              name="name"
                              placeholder="Company Name"
                         />

                         <Input
                              name="role"
                              placeholder="Role"
                         />

                         <Input
                              name="location"
                              placeholder="Location"
                         />

                         <Input
                              name="package"
                              placeholder="Package"
                         />

                         <Input
                              name="deadline"
                              type="date"
                         />

                         <Button
                              type="submit"
                              className="w-full"
                         >
                              Create Company
                         </Button>
                    </form>
               </DialogContent>
          </Dialog>
     );
}