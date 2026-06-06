import { DeleteCompanyDialog } from "./DeleteCompanyDialog";
import { EditCompanyDialog } from "./EditCompanyDialog";
import {
     Table,
     TableBody,
     TableCell,
     TableHead,
     TableHeader,
     TableRow,
} from "@/components/ui/table";

interface Company {
     id: string;
     name: string;
     role: string;
     location: string;
     package: string;
     deadline: Date;
}

interface CompanyTableProps {
     companies: Company[];
}

export function CompanyTable({
     companies,
}: CompanyTableProps) {
     return (
          <div className="rounded-lg border">
               <Table>
                    <TableHeader>
                         <TableRow>
                              <TableHead>Company</TableHead>
                              <TableHead>Role</TableHead>
                              <TableHead>Location</TableHead>
                              <TableHead>Package</TableHead>
                              <TableHead>Deadline</TableHead>
                              <TableHead>Actions</TableHead>
                         </TableRow>
                    </TableHeader>

                    <TableBody>
                         {companies.map((company) => (
                              <TableRow key={company.id}>
                                   <TableCell>{company.name}</TableCell>
                                   <TableCell>{company.role}</TableCell>
                                   <TableCell>{company.location}</TableCell>
                                   <TableCell>{company.package}</TableCell>
                                   <TableCell>
                                        {new Date(
                                             company.deadline
                                        ).toLocaleDateString()}
                                   </TableCell>
                                   <TableCell>
                                        <EditCompanyDialog
                                             company={company}
                                        />
                                        
                                        <DeleteCompanyDialog
                                             companyId={company.id}
                                        />
                                   </TableCell>
                              </TableRow>
                         ))}
                    </TableBody>
               </Table>
          </div>
     );
}