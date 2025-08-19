"use client"

import z from "zod"
import { zodResolver } from "@hookform/resolvers/zod"
import { useForm } from "react-hook-form"
import { useState, useEffect } from "react"
import { Loader2 } from "lucide-react"

import { Button } from "../ui/button"
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form"

import { Input } from "@/components/ui/input"
import { createUser, updateUser } from "../../../server/users"
import { toast } from "sonner"
import { useRouter } from "next/navigation"

const formSchema = z.object({
  username: z.string().min(2).max(50),
  email: z.string().email(),
})

interface UsersFormProps {
  userId?: string;     // kalau ada → edit mode
  defaultValues?: {    // data default buat prefill form
    username: string;
    email: string;
  }
}

export default function UsersForm({ userId, defaultValues }: UsersFormProps) {
  const router = useRouter()
  const [isLoading, setIsLoading] = useState(false)

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: defaultValues || {
      username: "",
      email: "",
    },
  })

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true)
    try {
      if (userId) {
        // UPDATE user
        await updateUser({
          id: userId,
          ...values,
          password: "def", // bisa diabaikan kalau tidak diupdate
        })
        toast.success("User updated successfully!")
      } else {
        // CREATE user
        await createUser({
          ...values,
          password: "def",
        })
        form.reset()
        toast.success("User created successfully!")
      }
      router.refresh()
    } catch (error) {
      console.error("Error saving user:", error)
      toast.error("Failed to save user.")
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
        <FormField
          control={form.control}
          name="username"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Username</FormLabel>
              <FormControl>
                <Input placeholder="Pak Ronal Henzem" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <FormField
          control={form.control}
          name="email"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Email</FormLabel>
              <FormControl>
                <Input placeholder="akunakun@gmail.com" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />

        <Button disabled={isLoading} type="submit">
          {isLoading ? (
            <Loader2 className="size-4 animate-spin" />
          ) : userId ? (
            "Update User"
          ) : (
            "Add User"
          )}
        </Button>
      </form>
    </Form>
  )
}
