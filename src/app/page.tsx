import { getUser } from "../../server/users";
import UsersTable from "@/components/users";
import { Button } from "@/components/ui/button";
import UsersForm from "@/components/form/users-form";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import { UserPlus } from "lucide-react";

export default async function Home() {
  const users = await getUser();
  return (
    <div className="flex flex-col gap-4 max-w-7xl mx-auto p-4 md:p-24">
      <h1 className="text-2xl font-bold">Member TI</h1>

      <div className="flex justify-end">
        <Dialog>
        <DialogTrigger asChild>
                <Button>Add User <UserPlus className="size-4"/>
                  </Button> 
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>Add User</DialogTitle>
            <DialogDescription>
              Add user to database ya.
            </DialogDescription>
          </DialogHeader>
        <UsersForm />
        </DialogContent>
      </Dialog>
      </div>
      <UsersTable/>
    </div>
  );
}
