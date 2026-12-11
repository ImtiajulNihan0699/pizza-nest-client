import { GoogleIcon } from "@/components/shared/BrandIcons";

// label is "Sign in" or "Sign up".
const GoogleAuthButton = ({ label }: { label: string }) => {
  return (
    <button
      type="button"
      className="flex h-11 w-full items-center justify-center gap-3 rounded-xl border border-ink/15 bg-white text-sm font-semibold text-ink hover:bg-ink/5"
    >
      <GoogleIcon className="size-5" />
      {label} with Google
    </button>
  );
};

export default GoogleAuthButton;
