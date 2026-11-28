import { LoginFormView } from "@/components/AuthViews";

export default function AccountLoginPage() {
  return (
    <div className="w-full px-4 py-14 sm:px-8 lg:px-12 xl:px-14">
      <LoginFormView redirectTo="/account/profile" />
    </div>
  );
}

