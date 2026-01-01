import { useState } from "react"
import { useForm,} from "react-hook-form"
import SoftBackdrop from "./SoftBackdrop"


type FormValues = {
  name?: string
  email: string
  password: string
}

const Login = () => {
  const [state, setState] = useState<"login" | "register">("login")

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<FormValues>()

    const onSubmit = (data: FormValues) => {}

  return (
    
    <div className="min-h-screen flex items-center justify-center px-4">
        <SoftBackdrop/>
         <form
      onSubmit={handleSubmit(onSubmit)}
      className="sm:w-[350px] w-full text-center  border-gray-300/60 rounded-2xl b py-6 "
    >
      <h1 className="text-gray-100 text-3xl mt-10 font-medium">
        {state === "login" ? "Login" : "Sign up"}
      </h1>

      <p className="text-gray-500 text-sm mt-2">
        Please sign in to continue
      </p>

      {state !== "login" && (
        <div className="flex items-center mt-6 w-full  border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
          <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="8" r="5" />
            <path d="M20 21a8 8 0 0 0-16 0" />
          </svg>

          <input
            type="text"
            placeholder="Name"
            className="border-none outline-none ring-0 w-full"
            {...register("name", { required: state === "register" })}
          />
        </div>
      )}

      <div className="flex items-center w-full mt-4  border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="m22 7-8.991 5.727a2 2 0 0 1-2.009 0L2 7" />
          <rect x="2" y="4" width="20" height="16" rx="2" />
        </svg>

        <input
          type="email"
          placeholder="Email id"
          className="border-none outline-none ring-0 w-full"
          {...register("email", { required: true })}
        />
      </div>

      <div className="flex items-center mt-4 w-full  border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
        <svg xmlns="http://www.w3.org/2000/svg" width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="#6B7280" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect width="18" height="11" x="3" y="11" rx="2" ry="2" />
          <path d="M7 11V7a5 5 0 0 1 10 0v4" />
        </svg>

        <input
          type="password"
          placeholder="Password"
          className="border-none outline-none ring-0 w-full"
          {...register("password", { required: true, minLength: 6 })}
        />
      </div>

      <div className="mt-4 text-left text-indigo-500">
        <button type="reset" onClick={() => reset()} className="text-sm">
          Forget password?
        </button>
      </div>

      <button
        type="submit"
        className="mt-2 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
      >
        {state === "login" ? "Login" : "Sign up"}
      </button>

      <p
        onClick={() =>
          setState((prev) => (prev === "login" ? "register" : "login"))
        }
        className="text-gray-500 text-sm mt-3 mb-11 cursor-pointer"
      >
        {state === "login"
          ? "Don't have an account?"
          : "Already have an account?"}{" "}
        <span className="text-indigo-500 hover:underline">
          click here
        </span>
      </p>
    </form>
    </div>
  )
}

export default Login