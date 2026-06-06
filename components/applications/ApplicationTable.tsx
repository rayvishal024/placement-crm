import {
     Table,
     TableBody,
     TableCell,
     TableHead,
     TableHeader,
     TableRow,
} from "@/components/ui/table";

import { Badge } from "@/components/ui/badge";

import { DeleteApplicationDialog } from "./DeleteApplicationDialog";
import { EditApplicationDialog } from "./EditApplicationDialog";

interface Application {
     id: string;
     companyId: string;
     company: {
          id: string;
          name: string;
     };
     status: string;
     appliedDate: Date;
     notes: string | null;
}

interface Company {
     id: string;
     name: string;
}

interface Props {
     applications: Application[];
     companies: Company[];
}

export function ApplicationTable({
     applications,
     companies,
}: Props) {
     return (
          <div className="rounded-lg border">
               <Table>
                    <TableHeader>
                         <TableRow>
                              <TableHead>
                                   Company
                              </TableHead>

                              <TableHead>
                                   Applied Date
                              </TableHead>

                              <TableHead>
                                   Status
                              </TableHead>

                              <TableHead>
                                   Notes
                              </TableHead>

                              <TableHead>
                                   Actions
                              </TableHead>
                         </TableRow>
                    </TableHeader>

                    <TableBody>
                         {applications.map(
                              (application) => (
                                   <TableRow
                                        key={application.id}
                                   >
                                        <TableCell>
                                             {
                                                  application.company
                                                       .name
                                             }
                                        </TableCell>

                                        <TableCell>
                                             {new Date(
                                                  application.appliedDate
                                             ).toLocaleDateString()}
                                        </TableCell>

                                        <TableCell>
                                             <Badge>
                                                  {
                                                       application.status
                                                  }
                                             </Badge>
                                        </TableCell>

                                        <TableCell>
                                             {application.notes}
                                        </TableCell>

                                        <TableCell className="flex gap-2">
                                             <EditApplicationDialog
                                                  application={
                                                       application
                                                  }
                                                  companies={
                                                       companies
                                                  }
                                             />

                                             <DeleteApplicationDialog
                                                  applicationId={
                                                       application.id
                                                  }
                                             />
                                        </TableCell>
                                   </TableRow>
                              )
                         )}
                    </TableBody>
               </Table>
          </div>
     );
}