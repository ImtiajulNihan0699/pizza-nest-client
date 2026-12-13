
import { Suspense } from "react";
import BrowseMenu from "@/components/menu/BrowseMenu";

const MenuPage = () => {
  return (
    <Suspense fallback={<p className="p-6">Loading menu...</p>}>
      <BrowseMenu />
    </Suspense>
  );
};

export default MenuPage;
