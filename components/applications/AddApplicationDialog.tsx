"use client";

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
import { Textarea } from "@/components/ui/textarea";

import { createApplication } from "@/actions/application-actions";

interface Props {
     companies: {
          id: string;
          name: string;
     }[];
}

export function AddApplicationDialog({
     companies,
}: Props) {
     const [open, setOpen] = useState(false);

     return (
          <Dialog
               open={open}
               onOpenChange={setOpen}
          >
               <DialogTrigger asChild>
                    <Button>
                         Add Application
                    </Button>
               </DialogTrigger>

               <DialogContent>
                    <DialogHeader>
                         <DialogTitle>
                              Add Application
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await createApplication(formData);
                              setOpen(false);
                         }}
                         className="space-y-4"
                    >
                         <select
                              name="companyId"
                              className="w-full rounded-md border p-2"
                              required
                         >
                              <option value="">
                                   Select Company
                              </option>

                              {companies.map((company) => (
                                   <option
                                        key={company.id}
                                        value={company.id}
                                   >
                                        {company.name}
                                   </option>
                              ))}
                         </select>

                         <Input
                              name="appliedDate"
                              type="date"
                              required
                         />

                         <select
                              name="status"
                              className="w-full rounded-md border p-2"
                              required
                         >
                              <option value="APPLIED">
                                   APPLIED
                              </option>

                              <option value="OA_CLEARED">
                                   OA_CLEARED
                              </option>

                              <option value="INTERVIEW_SCHEDULED">
                                   INTERVIEW_SCHEDULED
                              </option>

                              <option value="REJECTED">
                                   REJECTED
                              </option>

                              <option value="SELECTED">
                                   SELECTED
                              </option>
                         </select>

                         <Textarea
                              name="notes"
                              placeholder="Notes"
                         />

                         <Button
                              type="submit"
                              className="w-full"
                         >
                              Create Application
                         </Button>
                    </form>
               </DialogContent>
          </Dialog>
     );
}