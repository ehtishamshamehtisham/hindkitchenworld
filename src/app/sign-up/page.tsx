import { RegisterFormView } from "@/components/AuthViews";

export default function SignUpPage() {
  return (
    <div className="w-full bg-[#FAF9F6] px-4 py-12 sm:px-8 sm:py-16 lg:px-12 xl:px-14">
      <RegisterFormView title="Create your account" />
    </div>
  );
}

