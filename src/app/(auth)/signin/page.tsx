import { Suspense } from "react";

import SignIn from "@/components/auth/SignIn";

const SignInPage = () => {
  return (
    // SignIn reads the ?redirect= value that proxy.ts adds, and reading search
    // params on a prerendered page needs a Suspense boundary around it.
    <Suspense>
      <SignIn />
    </Suspense>
  );
};

export default SignInPage;
