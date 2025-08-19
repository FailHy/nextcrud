import { getUser } from "../../server/users";

import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"

import { Button } from "@/components/ui/button"
import { Pencil } from "lucide-react"
import DeleteUserButton from "./delete-users-btn"

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import UsersForm from "./form/users-form"  // form yang sudah dibuat (support create+update)

export default async function UsersTable() {
  const users = await getUser()

  return (
    <Table>
      <TableCaption>List of TI member</TableCaption>
      <TableHeader>
        <TableRow>
          <TableHead className="w-[100px]">Username</TableHead>
          <TableHead>Email</TableHead>
          <TableHead>Created At</TableHead>
          <TableHead className="text-right">Action</TableHead>
        </TableRow>
      </TableHeader>

      <TableBody>
        {users.map((user) => (
          <TableRow key={user.id}>
            <TableCell>{user.username}</TableCell>
            <TableCell className="font-medium">{user.email}</TableCell>
            <TableCell>
              {user.createdAt ? new Date(user.createdAt).toLocaleString() : "-"}
            </TableCell>
            <TableCell className="text-right flex justify-end gap-2">
              <Dialog>
                <DialogTrigger asChild>
                  <Button variant="ghost">
                    <Pencil className="h-4 w-4" />
                  </Button>
                </DialogTrigger>
                <DialogContent>
                  <DialogHeader>
                    <DialogTitle>Edit User</DialogTitle>
                  </DialogHeader>
                  <UsersForm
                    userId={user.id}
                    defaultValues={{
                      username: user.username,
                      email: user.email,
                    }}
                  />
                </DialogContent>
              </Dialog>
              <DeleteUserButton userId={user.id} />
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
    </Table>
  )
}
