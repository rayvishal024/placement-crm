import {
     Table,
     TableBody,
     TableCell,
     TableHead,
     TableHeader,
     TableRow,
} from "@/components/ui/table";

import { EditInterviewDialog } from "./EditInterviewDialog";
import { DeleteInterviewDialog } from "./DeleteInterviewDialog";

interface Props {
     interviews: any[];
     companies: {
          id: string;
          name: string;
     }[];
}

export function InterviewTable({
     interviews,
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
                                   Round
                              </TableHead>

                              <TableHead>
                                   Date
                              </TableHead>

                              <TableHead>
                                   Result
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
                         {interviews.map(
                              (interview) => (
                                   <TableRow
                                        key={interview.id}
                                   >
                                        <TableCell>
                                             {
                                                  interview.company
                                                       .name
                                             }
                                        </TableCell>

                                        <TableCell>
                                             {interview.round}
                                        </TableCell>

                                        <TableCell>
                                             {new Date(
                                                  interview.date
                                             ).toLocaleDateString()}
                                        </TableCell>

                                        <TableCell>
                                             {interview.result}
                                        </TableCell>

                                        <TableCell>
                                             {interview.notes}
                                        </TableCell>

                                        <TableCell className="flex gap-2">
                                             <EditInterviewDialog
                                                  interview={
                                                       interview
                                                  }
                                                  companies={
                                                       companies
                                                  }
                                             />

                                             <DeleteInterviewDialog
                                                  interviewId={
                                                       interview.id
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