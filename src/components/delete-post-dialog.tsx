
"use client"

import { Trash2 } from "lucide-react"

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogMedia,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog"

type DeletePostDialogProps = {
  id: string
  lang: string
  title: string
  deleteAction: (formData: FormData) => void | Promise<void>
  dict: {
    delete: string
    deleteTitle: string
    deleteDescription: string
    cancel: string
    confirmDelete: string
  }
}

export function DeletePostDialog({
  id,
  lang,
  title,
  deleteAction,
  dict,
}: DeletePostDialogProps) {
  return (
    <AlertDialog>
      <AlertDialogTrigger
        render={
          <button
            type="button"
            aria-label={`${dict.delete} ${title}`}
            className="inline-flex cursor-pointer h-8 items-center gap-1 rounded-full border border-transparent px-3 text-xs font-medium text-muted-foreground transition-colors hover:border-destructive/30 hover:bg-destructive/10 hover:text-destructive"
          />
        }
      >
        <Trash2 className="size-3.5" />
        <span>{dict.delete}</span>
      </AlertDialogTrigger>

      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogMedia>
            <Trash2 className="text-destructive" />
          </AlertDialogMedia>

          <AlertDialogTitle>
            {dict.deleteTitle}
          </AlertDialogTitle>

          <AlertDialogDescription>
            {dict.deleteDescription}
          </AlertDialogDescription>

          <p className="mt-1 line-clamp-2 text-sm font-medium text-foreground">
            {title}
          </p>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel  className="cursor-pointer">
            {dict.cancel}
          </AlertDialogCancel>

          <form action={deleteAction}>
            <input type="hidden" name="lang" value={lang} />
            <input type="hidden" name="id" value={id} />

            <AlertDialogAction
              variant="destructive" className="cursor-pointer"
              type="submit"
            >
              {dict.confirmDelete}
            </AlertDialogAction>
          </form>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  )
}
