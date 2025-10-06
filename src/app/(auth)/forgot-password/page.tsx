import signinImage from "@/assets/auth/forgotpassword.png";
import logo from "@/assets/logo/logo.png";
import ForgotPasswordForm from "@/components/ui/form/ForgotPasswordForm";
import Image from "next/image";

const ForgotPasswordPage = () => {
  return (
    <div className="h-full flex items-center justify-center  px-4 sm:px-6 lg:px-8 py-10">
      <div className="w-full max-w-6xl xl:max-w-7xl  bg-white rounded-xl shadow-lg overflow-hidden grid grid-cols-1 lg:grid-cols-2">
        {/* Left Image (hidden on mobile) */}
        <div className="hidden lg:block relative">
          <Image
            src={signinImage}
            alt="Login background"
            width={800}
            height={800}
            className="h-full w-full object-cover"
            priority
          />
          {/* content */}
          <div className="absolute left-0 top-0 w-full h-full bg-black/40 z-20 flex items-center justify-center flex-col text-white gap-5 p-10">
            <Image
              src={logo}
              alt="logo"
              width={300}
              height={200}
              className="object-contain"
            />
            <h3 className="text-xl font-bold">
              Welcome to Our Clinic Management System
            </h3>
            <p className="text-lg text-center">
              A secure cloud-based platform designed to streamline operations,
              improve efficiency, and provide a centralized user-friendly
              experience for hospitals and clinics.
            </p>
          </div>
        </div>

        {/* Right Form */}
        <div className="flex flex-col justify-center p-6 sm:p-10 lg:p-16">
          <ForgotPasswordForm />
        </div>
      </div>
    </div>
  );
};

export default ForgotPasswordPage;
