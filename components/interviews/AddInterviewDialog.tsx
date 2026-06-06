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

import { createInterview } from "@/actions/interview-actions";

interface Props {
     companies: {
          id: string;
          name: string;
     }[];
}

export function AddInterviewDialog({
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
                         Add Interview
                    </Button>
               </DialogTrigger>

               <DialogContent>
                    <DialogHeader>
                         <DialogTitle>
                              Add Interview
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await createInterview(
                                   formData
                              );
                              setOpen(false);
                         }}
                         className="space-y-4"
                    >
                         <select
                              name="companyId"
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
                              placeholder="Technical Round"
                         />

                         <Input
                              name="date"
                              type="date"
                         />

                         <Input
                              name="result"
                              placeholder="Pending"
                         />

                         <Textarea
                              name="notes"
                              placeholder="Notes"
                         />

                         <Button
                              type="submit"
                              className="w-full"
                         >
                              Create Interview
                         </Button>
                    </form>
               </DialogContent>
          </Dialog>
     );
}