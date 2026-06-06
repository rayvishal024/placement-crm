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

import { updateApplication } from "@/actions/application-actions";

interface Application {
     id: string;
     companyId: string;
     status: string;
     appliedDate: Date;
     notes: string | null;
}

interface Company {
     id: string;
     name: string;
}

interface Props {
     application: Application;
     companies: Company[];
}

export function EditApplicationDialog({
     application,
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
                              Edit Application
                         </DialogTitle>
                    </DialogHeader>

                    <form
                         action={async (formData) => {
                              await updateApplication(
                                   application.id,
                                   formData
                              );

                              setOpen(false);
                         }}
                         className="space-y-4"
                    >
                         {/* Company */}

                         <select
                              name="companyId"
                              defaultValue={application.companyId}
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

                         {/* Applied Date */}

                         <Input
                              name="appliedDate"
                              type="date"
                              defaultValue={
                                   new Date(application.appliedDate)
                                        .toISOString()
                                        .split("T")[0]
                              }
                         />

                         {/* Status */}

                         <select
                              name="status"
                              defaultValue={application.status}
                              className="w-full rounded-md border p-2"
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

                         {/* Notes */}

                         <Textarea
                              name="notes"
                              defaultValue={
                                   application.notes ?? ""
                              }
                              placeholder="Notes"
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