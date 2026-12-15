
"use client";

import { useState } from "react";
import type { MenuItem } from "@/lib/api";
import { updateMenuItem, type NewMenuItem } from "@/lib/actions";
import { toast } from "@/components/ui/toast";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";

type EditMenuItemDialogProps = {
  item: MenuItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onUpdated: () => void;
};

const EditMenuItemDialog = ({
  item,
  open,
  onOpenChange,
  onUpdated,
}: EditMenuItemDialogProps) => {
  const [isSaving, setIsSaving] = useState(false);

  const [formData, setFormData] = useState<NewMenuItem>({
    name: item.name,
    description: item.description,
    price: item.price,
    category: item.category,
    image: item.image,
  });

  const handleSave = async () => {
    try {
      setIsSaving(true);

      await updateMenuItem(item.vendorId, item._id, {
        ...formData,
        price: Number(formData.price),
      });

      toast.add({
        title: "Menu item updated",
        description: "Your menu item has been updated successfully.",
        type: "success",
      });

      onOpenChange(false);
      onUpdated();
    } catch (error) {
      toast.add({
        title: "Update failed",
        description:
          error instanceof Error
            ? error.message
            : "Could not update the menu item.",
        type: "error",
      });
    } finally {
      setIsSaving(false);
    }
  };

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>Edit Menu Item</DialogTitle>
        </DialogHeader>

        <div className="space-y-4">
          <div>
            <label className="mb-1 block text-sm font-medium">Name</label>
            <input
              value={formData.name}
              onChange={(e) =>
                setFormData({ ...formData, name: e.target.value })
              }
              className="w-full rounded-lg border border-ink/15 bg-surface p-2 text-ink placeholder:text-ink-muted"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Description
            </label>
            <textarea
              value={formData.description}
              onChange={(e) =>
                setFormData({ ...formData, description: e.target.value })
              }
              className="w-full rounded-lg border border-ink/15 bg-surface p-2 text-ink placeholder:text-ink-muted"
              rows={3}
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">Price</label>
            <input
              type="number"
              min="0"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: Number(e.target.value),
                })
              }
              className="w-full rounded-lg border border-ink/15 bg-surface p-2 text-ink placeholder:text-ink-muted"
            />
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Category
            </label>
            <select
              value={formData.category}
              onChange={(e) =>
                setFormData({ ...formData, category: e.target.value })
              }
              className="w-full rounded-lg border border-ink/15 bg-surface p-2 text-ink placeholder:text-ink-muted"
            >
              <option value="Pizza">Pizza</option>
              <option value="Burgers">Burgers</option>
              <option value="Drinks">Drinks</option>
              <option value="Desserts">Desserts</option>
            </select>
          </div>

          <div>
            <label className="mb-1 block text-sm font-medium">
              Image URL
            </label>
            <input
              value={formData.image}
              onChange={(e) =>
                setFormData({ ...formData, image: e.target.value })
              }
              className="w-full rounded-lg border border-ink/15 bg-surface p-2 text-ink placeholder:text-ink-muted"
            />
          </div>
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={() => onOpenChange(false)}
            disabled={isSaving}
            className="rounded-lg border border-ink/15 px-4 py-2 text-sm text-ink"
          >
            Cancel
          </button>

          <button
            type="button"
            onClick={handleSave}
            disabled={isSaving}
            className="rounded-lg bg-brand px-4 py-2 text-sm font-medium text-white disabled:opacity-50"
          >
            {isSaving ? "Saving..." : "Save Now"}
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default EditMenuItemDialog;
