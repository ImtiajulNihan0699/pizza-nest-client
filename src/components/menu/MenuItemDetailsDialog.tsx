
"use client";

import Image from "next/image";
import { useRouter } from "next/navigation";
import type { MenuItem } from "@/lib/api";
import { useSession } from "@/lib/auth-client";
import { toast } from "@/components/ui/toast";

import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";

type MenuItemDetailsDialogProps = {
  item: MenuItem;
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const MenuItemDetailsDialog = ({
  item,
  open,
  onOpenChange,
}: MenuItemDetailsDialogProps) => {
  const router = useRouter();
  const { data: session } = useSession();

const handleOrderNow = () => {
  if (session?.user?.role !== "customer") {
    toast.add({
      title: "Order not allowed",
      description: "Only customers can place orders.",
      type: "error",
    });

    return;
  }

  onOpenChange(false);
  router.push(`/makepayment?itemId=${item._id}`);
};

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{item.name}</DialogTitle>
          <DialogDescription>
            Complete details of this menu item.
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          <div className="relative h-56 w-full overflow-hidden rounded-xl">
            <Image
              src={item.image}
              alt={item.name}
              fill
              className="object-cover"
              sizes="(max-width: 640px) 100vw, 500px"
            />
          </div>

          <div>
            <div className="flex items-center justify-between gap-3">
              <h3 className="text-xl font-semibold text-ink">
                {item.name}
              </h3>

              <span className="text-lg font-bold text-brand">
                ৳{item.price}
              </span>
            </div>

            <p className="mt-2 text-sm leading-relaxed text-ink-muted">
              {item.description}
            </p>

            <div className="mt-4 flex items-center gap-2 text-sm">
              <span className="rounded-full bg-brand/10 px-3 py-1 font-medium text-brand">
                {item.category}
              </span>
            </div>
          </div>
        </div>

        <DialogFooter>
          <button
            type="button"
            onClick={handleOrderNow}
            className="w-full rounded-lg bg-brand px-4 py-3 font-medium text-white hover:opacity-90"
          >
            Order Now
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default MenuItemDetailsDialog;
