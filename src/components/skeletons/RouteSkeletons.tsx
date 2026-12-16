import { Skeleton } from "@/components/ui/skeleton";
import {
  FormSkeleton,
  MenuCardGridSkeleton,
  OrderCardsSkeleton,
  OrderTableSkeleton,
  PageHeaderSkeleton,
  StatCardsSkeleton,
  TablePanelSkeleton,
  TableSkeleton,
} from "@/components/skeletons/PageSkeletons";

/**
 * One skeleton per page shape.
 *
 * Each route's loading.tsx renders the matching component here, and the client
 * pages render the same one while they fetch, so a route looks identical
 * whether it is waiting on navigation or on its own request.
 */

export const AdminDashboardSkeleton = () => (
  <div className="space-y-8">
    <PageHeaderSkeleton />

    <StatCardsSkeleton
      count={6}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
    />

    <div className="rounded-xl border bg-surface p-5">
      <Skeleton className="mb-4 h-5 w-32" />
      <div className="flex flex-wrap gap-3">
        <Skeleton className="h-11 w-36 rounded-lg" />
        <Skeleton className="h-11 w-44 rounded-lg" />
        <Skeleton className="h-11 w-36 rounded-lg" />
      </div>
    </div>

    <TablePanelSkeleton columns={5} />
  </div>
);

export const AdminUsersSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl">
    <PageHeaderSkeleton />
    <div className="mt-6">
      <TableSkeleton
        columns={6}
        rows={6}
        className="overflow-x-auto rounded-2xl border border-ink/10 bg-surface"
        tableClassName="w-full min-w-3xl text-left text-sm"
        cellClassName="px-4 py-3"
      />
    </div>
  </div>
);

export const AdminMenuItemsSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl">
    <PageHeaderSkeleton />
    <div className="mt-6">
      <TableSkeleton
        columns={5}
        rows={6}
        className="overflow-x-auto rounded-2xl border border-ink/10 bg-surface"
        tableClassName="w-full min-w-3xl text-left text-sm"
        cellClassName="px-4 py-3"
      />
    </div>
  </div>
);

export const AdminTransactionsSkeleton = () => (
  <div className="p-6">
    <Skeleton className="mb-6 h-8 w-48" />
    <TableSkeleton
      columns={5}
      rows={6}
      className="overflow-x-auto rounded-lg border"
      cellClassName="p-3"
    />
  </div>
);

export const CustomerDashboardSkeleton = () => (
  <div className="space-y-8">
    <PageHeaderSkeleton />
    <StatCardsSkeleton
      count={3}
      className="grid grid-cols-1 gap-4 sm:grid-cols-3"
    />
    <TablePanelSkeleton columns={4} withThumbnail />
  </div>
);

export const CustomerOrdersSkeleton = () => (
  <div className="space-y-6">
    <PageHeaderSkeleton />
    <OrderTableSkeleton columns={5} />
  </div>
);

export const VendorDashboardSkeleton = () => (
  <div className="space-y-8">
    <PageHeaderSkeleton />
    <StatCardsSkeleton
      count={4}
      className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4"
    />
    <TablePanelSkeleton columns={5} />
  </div>
);

export const VendorOrdersSkeleton = () => (
  <div className="space-y-6">
    <PageHeaderSkeleton />
    <OrderCardsSkeleton />
  </div>
);

export const VendorMenuItemsSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl">
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <Skeleton className="h-8 w-48" />
        <Skeleton className="mt-2 h-4 w-64 max-w-full" />
      </div>
      <Skeleton className="h-10 w-36 rounded-xl" />
    </div>

    <div className="mt-6">
      <StatCardsSkeleton count={3} className="grid gap-4 sm:grid-cols-3" />
    </div>

    <div className="mt-8">
      <MenuCardGridSkeleton
        count={3}
        className="grid gap-6 sm:grid-cols-2 xl:grid-cols-3"
      />
    </div>
  </div>
);

export const AddItemFormSkeleton = () => (
  <div className="mx-auto w-full max-w-3xl space-y-6">
    <div>
      <Skeleton className="h-8 w-52" />
      <Skeleton className="mt-2 h-4 w-72 max-w-full" />
      <Skeleton className="mt-4 h-1.5 w-16 rounded-full" />
    </div>
    <FormSkeleton fields={6} />
  </div>
);

export const ProfileSkeleton = () => (
  <div className="mx-auto w-full max-w-4xl space-y-6 p-4 sm:p-6">
    <PageHeaderSkeleton />
    <FormSkeleton fields={5} withAvatar />
  </div>
);

export const SubscriptionSkeleton = () => (
  <div className="mx-auto w-full max-w-5xl">
    <div className="text-center">
      <Skeleton className="mx-auto h-8 w-48" />
      <Skeleton className="mx-auto mt-2 h-4 w-80 max-w-full" />
      <Skeleton className="mx-auto mt-6 h-14 w-full max-w-sm rounded-2xl" />
    </div>

    <div className="mt-8 grid gap-6 md:grid-cols-2">
      {Array.from({ length: 2 }).map((_, index) => (
        <div
          key={index}
          className="flex flex-col rounded-2xl border border-ink/10 bg-surface p-6 shadow-sm sm:p-7"
        >
          <Skeleton className="h-6 w-28 rounded-full" />
          <Skeleton className="mt-4 h-7 w-32" />
          <Skeleton className="mt-3 h-4 w-full max-w-xs" />
          <div className="mt-6 space-y-3">
            {Array.from({ length: 4 }).map((_, featureIndex) => (
              <div key={featureIndex} className="flex items-center gap-2">
                <Skeleton className="size-4 shrink-0 rounded-full" />
                <Skeleton className="h-4 w-40 max-w-full" />
              </div>
            ))}
          </div>
          <Skeleton className="mt-7 h-11 w-full rounded-xl" />
        </div>
      ))}
    </div>
  </div>
);

// The (root) layout paints this page on bg-cream. The default bg-muted skeleton
// tone is invisible there (1.01:1), so blocks sitting directly on the page use
// bg-ink/8. Blocks inside the white cards below keep the default tone.
export const BrowseMenuSkeleton = () => (
  <div className="mx-auto w-full max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
    <Skeleton className="h-10 w-72 max-w-full sm:h-12 bg-ink/8" />
    <Skeleton className="mt-4 h-5 w-full max-w-xl bg-ink/8" />

    <div className="mt-8 flex max-w-xl gap-3">
      <Skeleton className="h-12 flex-1 rounded-xl bg-ink/8" />
      <Skeleton className="h-12 w-28 shrink-0 rounded-xl bg-ink/8" />
    </div>

    <div className="mt-6">
      <Skeleton className="mb-3 h-4 w-24 bg-ink/8" />
      <div className="flex flex-wrap gap-3">
        {["w-16", "w-32", "w-40", "w-20", "w-24", "w-28"].map((width) => (
          <Skeleton key={width} className={`h-10 ${width} rounded-full bg-ink/8`} />
        ))}
      </div>
    </div>

    <div className="mt-10 flex items-center justify-between">
      <Skeleton className="h-5 w-40 bg-ink/8" />
    </div>

    <div className="mt-6">
      <MenuCardGridSkeleton count={8} />
    </div>
  </div>
);

// Page title sits on the cream (root) background, so it uses bg-ink/8; the
// card interiors are bg-surface and keep the default skeleton tone.
export const MakePaymentSkeleton = () => (
  <main className="mx-auto max-w-5xl px-4 py-10">
    <Skeleton className="mb-8 h-9 w-72 max-w-full bg-ink/8" />

    <div className="grid gap-8 md:grid-cols-2">
      <div className="overflow-hidden rounded-2xl border bg-surface shadow-sm">
        <Skeleton className="h-64 w-full rounded-none" />
        <div className="space-y-3 p-5">
          <Skeleton className="h-8 w-56 max-w-full" />
          <Skeleton className="h-4 w-full" />
          <Skeleton className="h-4 w-2/3" />
          <div className="border-t pt-4">
            <Skeleton className="h-6 w-28" />
          </div>
        </div>
      </div>

      <div className="rounded-2xl border bg-surface p-6 shadow-sm">
        <Skeleton className="h-7 w-44" />
        <Skeleton className="mt-2 h-4 w-full max-w-sm" />
        <div className="mt-6 space-y-4">
          {Array.from({ length: 3 }).map((_, index) => (
            <div key={index} className="space-y-2">
              <Skeleton className="h-4 w-28" />
              <Skeleton className="h-10 w-full rounded-md" />
            </div>
          ))}
          <Skeleton className="h-11 w-full rounded-xl" />
        </div>
      </div>
    </div>
  </main>
);
