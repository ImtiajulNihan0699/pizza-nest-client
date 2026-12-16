import { Skeleton } from "@/components/ui/skeleton";

/**
 * Shared building blocks for the loading states.
 *
 * Each one mirrors a shape that already exists in the app, and reuses the same
 * container classes as the real markup, so the skeleton lines up with the
 * content that replaces it and stays responsive at the same breakpoints.
 * Skeleton itself is bg-muted, which follows the light and dark themes.
 */

/** The page title and the one-line description under it. */
export const PageHeaderSkeleton = () => (
  <div>
    <Skeleton className="h-8 w-56 max-w-full" />
    <Skeleton className="mt-2 h-4 w-80 max-w-full" />
  </div>
);

/**
 * A row of statistic cards. The grid classes are passed in so each dashboard
 * keeps the column counts it actually uses.
 */
export const StatCardsSkeleton = ({
  count,
  className,
}: {
  count: number;
  className: string;
}) => (
  <div className={className}>
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="rounded-xl border bg-surface p-5">
        <Skeleton className="h-4 w-24" />
        <Skeleton className="mt-3 h-9 w-16" />
      </div>
    ))}
  </div>
);

/** A bordered table with a header row and `rows` body rows. */
export const TableSkeleton = ({
  columns,
  rows = 5,
  className = "overflow-x-auto rounded-xl border bg-surface",
  tableClassName = "w-full text-left text-sm",
  cellClassName = "p-4",
}: {
  columns: number;
  rows?: number;
  className?: string;
  tableClassName?: string;
  cellClassName?: string;
}) => (
  <div className={className}>
    <table className={tableClassName}>
      <thead className="border-b bg-muted/50">
        <tr>
          {Array.from({ length: columns }).map((_, index) => (
            <th key={index} className={cellClassName}>
              <Skeleton className="h-4 w-20" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <tr key={rowIndex} className="border-b last:border-0">
            {Array.from({ length: columns }).map((_, colIndex) => (
              <td key={colIndex} className={cellClassName}>
                <Skeleton className="h-4 w-full max-w-28" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/**
 * A table whose first column is a thumbnail next to a name, which is how the
 * order tables render their menu item.
 */
export const OrderTableSkeleton = ({
  columns,
  rows = 5,
}: {
  columns: number;
  rows?: number;
}) => (
  <div className="overflow-x-auto rounded-xl border bg-surface">
    <table className="w-full text-left text-sm">
      <thead className="border-b bg-muted/50">
        <tr>
          {Array.from({ length: columns }).map((_, index) => (
            <th key={index} className="p-4">
              <Skeleton className="h-4 w-20" />
            </th>
          ))}
        </tr>
      </thead>
      <tbody>
        {Array.from({ length: rows }).map((_, rowIndex) => (
          <tr key={rowIndex} className="border-b last:border-0">
            <td className="p-4">
              <div className="flex min-w-48 items-center gap-3">
                <Skeleton className="size-12 shrink-0 rounded-lg" />
                <Skeleton className="h-4 w-32" />
              </div>
            </td>
            {Array.from({ length: columns - 1 }).map((_, colIndex) => (
              <td key={colIndex} className="p-4">
                <Skeleton className="h-4 w-full max-w-24" />
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  </div>
);

/** The bordered panel that wraps a table, with its own heading and link. */
export const TablePanelSkeleton = ({
  columns,
  rows = 5,
  withThumbnail = false,
}: {
  columns: number;
  rows?: number;
  withThumbnail?: boolean;
}) => (
  <div className="rounded-xl border bg-surface">
    <div className="flex flex-wrap items-center justify-between gap-3 border-b p-5">
      <div>
        <Skeleton className="h-5 w-40" />
        <Skeleton className="mt-2 h-4 w-56 max-w-full" />
      </div>
      <Skeleton className="h-4 w-20" />
    </div>
    <div className="overflow-x-auto">
      <table className="w-full text-left text-sm">
        <thead className="border-b bg-muted/50">
          <tr>
            {Array.from({ length: columns }).map((_, index) => (
              <th key={index} className="p-4">
                <Skeleton className="h-4 w-20" />
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {Array.from({ length: rows }).map((_, rowIndex) => (
            <tr key={rowIndex} className="border-b last:border-0">
              {Array.from({ length: columns }).map((_, colIndex) => (
                <td key={colIndex} className="p-4">
                  {withThumbnail && colIndex === 0 ? (
                    <div className="flex min-w-48 items-center gap-3">
                      <Skeleton className="size-12 shrink-0 rounded-lg" />
                      <Skeleton className="h-4 w-32" />
                    </div>
                  ) : (
                    <Skeleton className="h-4 w-full max-w-24" />
                  )}
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  </div>
);

/** Menu item cards, matching the shape of MenuItemCard. */
export const MenuCardGridSkeleton = ({
  count = 8,
  className = "grid gap-6 sm:grid-cols-2 lg:grid-cols-4",
}: {
  count?: number;
  className?: string;
}) => (
  <div className={className}>
    {Array.from({ length: count }).map((_, index) => (
      <div
        key={index}
        className="flex h-full flex-col overflow-hidden rounded-2xl border border-ink/10 bg-surface"
      >
        <Skeleton className="h-44 w-full rounded-none" />
        <div className="flex flex-1 flex-col p-4">
          <Skeleton className="h-5 w-3/4" />
          <Skeleton className="mt-2 h-4 w-full" />
          <Skeleton className="mt-1.5 h-4 w-2/3" />
          <Skeleton className="mt-4 h-6 w-20" />
          <div className="mt-auto flex gap-2 pt-4">
            <Skeleton className="h-9 flex-1 rounded-lg" />
            <Skeleton className="h-9 w-20 rounded-lg" />
          </div>
        </div>
      </div>
    ))}
  </div>
);

/** Stacked order cards, as the vendor orders page lists them. */
export const OrderCardsSkeleton = ({ count = 3 }: { count?: number }) => (
  <div className="space-y-4">
    {Array.from({ length: count }).map((_, index) => (
      <div key={index} className="rounded-xl border bg-surface p-5">
        <div className="flex flex-col gap-5 sm:flex-row">
          <Skeleton className="size-24 shrink-0 rounded-lg" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-6 w-48 max-w-full" />
            <Skeleton className="h-4 w-64 max-w-full" />
            <Skeleton className="h-4 w-40" />
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-4 w-32" />
            <div className="flex flex-wrap gap-3 pt-2">
              <Skeleton className="h-10 w-28 rounded-lg" />
              <Skeleton className="h-10 w-28 rounded-lg" />
            </div>
          </div>
        </div>
      </div>
    ))}
  </div>
);

/** Labelled form fields inside the bordered panel the forms use. */
export const FormSkeleton = ({
  fields = 5,
  withAvatar = false,
}: {
  fields?: number;
  withAvatar?: boolean;
}) => (
  <div className="space-y-6 rounded-2xl border border-ink/10 bg-surface p-5 shadow-sm sm:p-8">
    {withAvatar && (
      <div className="space-y-3">
        <Skeleton className="h-5 w-32" />
        <div className="flex items-center gap-4">
          <Skeleton className="size-20 shrink-0 rounded-full" />
          <div className="flex-1 space-y-2">
            <Skeleton className="h-9 w-full max-w-sm" />
            <Skeleton className="h-3 w-48 max-w-full" />
          </div>
        </div>
      </div>
    )}

    {Array.from({ length: fields }).map((_, index) => (
      <div key={index} className="space-y-2">
        <Skeleton className="h-4 w-28" />
        <Skeleton className="h-9 w-full" />
      </div>
    ))}

    <div className="flex justify-end border-t border-ink/10 pt-5">
      <Skeleton className="h-10 w-36 rounded-md" />
    </div>
  </div>
);
