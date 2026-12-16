
import { Suspense } from "react";
import BrowseMenu from "@/components/menu/BrowseMenu";
import { BrowseMenuSkeleton } from "@/components/skeletons/RouteSkeletons";

const MenuPage = () => {
  return (
    <Suspense fallback={<BrowseMenuSkeleton />}>
      <BrowseMenu />
    </Suspense>
  );
};

export default MenuPage;
