
"use client";

import { useState } from "react";
import type { MenuItem } from "@/lib/api";
import { requireTokenFromClient } from "@/lib/getTokenFromClient";
import { toast } from "@/components/ui/toast";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";

const serverUrl =
  process.env.NEXT_PUBLIC_SERVER_URL || "http://localhost:5000";

type DeleteMenuItemDialogProps = {
  item: MenuItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onDeleted: () => void;
};

const DeleteMenuItemDialog = ({
  item,
  open,
  onOpenChange,
  onDeleted,
}: DeleteMenuItemDialogProps) => {
  const [isDeleting, setIsDeleting] = useState(false);

  const handleDelete = async () => {
    try {
      setIsDeleting(true);

      const token = await requireTokenFromClient();

      const response = await fetch(
        `${serverUrl}/api/vendor/menu/${item._id}`,
        {
          method: "DELETE",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`,
          },
          body: JSON.stringify({
            vendorId: item.vendorId,
          }),
        },
      );

      const result = await response.json();

      if (!response.ok) {
        throw new Error(
          result.message || result.error || "Could not delete the menu item.",
        );
      }

      toast.add({
        title: "Menu item deleted",
        description: `${item.name} has been deleted successfully.`,
        type: "success",
      });

      onOpenChange(false);
      onDeleted();
    } catch (error) {
      toast.add({
        title: "Delete failed",
        description:
          error instanceof Error
            ? error.message
            : "Could not delete the menu item.",
        type: "error",
      });
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <AlertDialog open={open} onOpenChange={onOpenChange}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Delete Menu Item?</AlertDialogTitle>

          <AlertDialogDescription>
            Are you sure you want to delete <strong>{item.name}</strong>?
            This action cannot be undone.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <AlertDialogCancel disabled={isDeleting}>
            Cancel
          </AlertDialogCancel>

          <AlertDialogAction
            onClick={(event) => {
              event.preventDefault();
              handleDelete();
            }}
            disabled={isDeleting}
            className="bg-red-600 text-white hover:bg-red-700"
          >
            {isDeleting ? "Deleting..." : "Yes, Delete"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeleteMenuItemDialog;
