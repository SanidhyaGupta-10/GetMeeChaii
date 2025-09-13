"use client";
import { signIn } from "next-auth/react";
import { FcGoogle } from "react-icons/fc";
import { FaLinkedin, FaTwitter, FaFacebook, FaGithub, FaApple } from "react-icons/fa";
import { useSession, signin, signOut } from "next-auth/react";
import { useRouter } from "next/navigation";
import { useEffect } from "react";

export default function LoginPage() {
  const buttons = [
    { label: "Continue with Google", icon: <FcGoogle size={24} />, provider: "google" },
    { label: "Continue with LinkedIn", icon: <FaLinkedin size={24} className="text-blue-600" />, provider: "linkedin" },
    { label: "Continue with Twitter", icon: <FaTwitter size={24} className="text-sky-500" />, provider: "twitter" },
    { label: "Continue with Facebook", icon: <FaFacebook size={24} className="text-blue-700" />, provider: "facebook" },
    { label: "Continue with Github", icon: <FaGithub size={24} />, provider: "github" },
    { label: "Continue with Apple", icon: <FaApple size={24} />, provider: "apple" },
  ];
   const router = useRouter();
   const { data: session, status } = useSession();

   useEffect(() => {
     if (session) {
       router.push('/dashboard');
     }
   }, [session, router]);

//    const { data: session } = useSession()
// if(session) {
//   const router = useRouter(); 
//   router.push('/dashboard');
// }

  return (
    <div className="flex flex-col items-center gap-4 min-h-[82vh] p-10">
      <h1 className="text-2xl font-bold text-white mb-5">
        Login/Signup to Get your fans to Support you
      </h1>

      {buttons.map((btn) => (
        <button
          key={btn.provider}
          onClick={() => signIn(btn.provider)} // 👉 unified sign-in
          className="flex items-center gap-2 w-full max-w-xs bg-white border border-gray-300 
          rounded-2xl shadow-md px-6 py-3 text-sm font-medium text-gray-800 
          hover:bg-gray-100 transition focus:outline-none focus:ring-2 
          focus:ring-offset-2 focus:ring-gray-500"
        >
          <span className="w-6 h-6">{btn.icon}</span>
          <span className="flex-1 text-center">{btn.label}</span>
        </button>
      ))}
    </div>
  );
}
// Note: Ensure that the providers used in signIn() are configured in your NextAuth setup.

// "use client";

// import react from "react";
// import { useSession, signIn, signOut } from "next-auth/react";
// import { FcGoogle } from "react-icons/fc";
// import { FaLinkedin, FaTwitter, FaFacebook, FaGithub, FaApple } from "react-icons/fa";

// export default function LoginPage() {
//   const handleLogin = (provider) => {
//     console.log(`Login with ${provider}`);
//     // 👉 if using next-auth: signIn(provider)
//   };

//   const buttons = [
//     { label: "Continue with Google", icon: <FcGoogle size={24} />, provider: "google" },
//     { label: "Continue with LinkedIn", icon: <FaLinkedin size={24} className="text-blue-600" />, provider: "linkedin" },
//     { label: "Continue with Twitter", icon: <FaTwitter size={24} className="text-sky-500" />, provider: "twitter" },
//     { label: "Continue with Facebook", icon: <FaFacebook size={24} className="text-blue-700" />, provider: "facebook" },
//     { label: "Continue with Github", icon: <FaGithub size={24} />, provider: "github"},
//     { label: "Continue with Apple", icon: <FaApple size={24} />, provider: "apple" },
//   ];

//   return (
//     <div className="flex flex-col items-center gap-4 min-h-[82vh]  p-10">
//       <h1 className="text-2xl font-bold text-white mb-5">Login/Signup to Get your fans to Support you</h1>

//       {buttons.map((btn) => (
//         <button
//           key={btn.provider}
//           onClick={() => handleLogin(btn.provider)}
//           className="flex items-center gap-2 w-full max-w-xs bg-white border border-gray-300 
//           rounded-2xl shadow-md px-6 py-3 text-sm font-medium text-gray-800 
//           hover:bg-gray-100 transition focus:outline-none focus:ring-2 
//           focus:ring-offset-2 focus:ring-gray-500"
//         >
//           <span className="w-6 h-6">{btn.icon}</span>
//           <span className="flex-1 text-center">{btn.label}</span>
//         </button>
//       ))}
//     </div>
//   );
// }

