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

import { updateInterview } from "@/actions/interview-actions";

interface Props {
     interview: any;
     companies: {
          id: string;
          name: string;
     }[];
}

export function EditInterviewDialog({
     interview,
     companies,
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
                              Edit Interview
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await updateInterview(
                                   interview.id,
                                   formData
                              );

                              setOpen(false);
                         }}
                         className="space-y-4"
                    >
                         <select
                              name="companyId"
                              defaultValue={
                                   interview.companyId
                              }
                              className="w-full rounded-md border p-2"
                         >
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
                              name="round"
                              defaultValue={
                                   interview.round
                              }
                         />

                         <Input
                              name="date"
                              type="date"
                              defaultValue={new Date(
                                   interview.date
                              )
                                   .toISOString()
                                   .split("T")[0]}
                         />

                         <Input
                              name="result"
                              defaultValue={
                                   interview.result ?? ""
                              }
                         />

                         <Textarea
                              name="notes"
                              defaultValue={
                                   interview.notes ?? ""
                              }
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