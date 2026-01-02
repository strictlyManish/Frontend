import { useState } from "react"
import { useForm } from "react-hook-form"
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
  } = useForm<FormValues>({
    shouldUnregister: true,
  })

  const onSubmit = (data: FormValues) => {
    console.log("FORM DATA:", data)
    console.log(state)
  }

  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <SoftBackdrop />

      <form
        onSubmit={handleSubmit(onSubmit)}
        className="sm:w-[350px] w-full text-center  rounded-2xl py-6 "
      >
        <h1 className="text-gray-100 text-3xl mt-6 font-medium">
          {state === "login" ? "Login" : "Sign up"}
        </h1>

        <p className="text-gray-500 text-sm mt-2">
          Please sign in to continue
        </p>

        {/* NAME (REGISTER ONLY) */}
        {state === "register" && (
          <div className="mt-6">
            <div className="flex items-center w-full border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
              <input
                type="text"
                placeholder="Name"
                className="border-none outline-none ring-0 w-full bg-transparent text-white"
                {...register("name", { required: "Name is required" })}
              />
            </div>
            {errors.name && (
              <p className="text-red-500 text-xs mt-1 text-left">
                {errors.name.message}
              </p>
            )}
          </div>
        )}

        {/* EMAIL */}
        <div className="mt-4">
          <div className="flex items-center w-full border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <input
              type="email"
              placeholder="Email"
              className="border-none outline-none ring-0 w-full bg-transparent text-white"
              {...register("email", {
                required: "Email is required",
              })}
            />
          </div>
          {errors.email && (
            <p className="text-red-500 text-xs mt-1 text-left">
              {errors.email.message}
            </p>
          )}
        </div>

        {/* PASSWORD */}
        <div className="mt-4">
          <div className="flex items-center w-full border border-gray-300/80 h-12 rounded-full overflow-hidden pl-6 gap-2">
            <input
              type="password"
              placeholder="Password"
              className="border-none outline-none ring-0 w-full bg-transparent text-white"
              {...register("password", {
                required: "Password is required",
                minLength: {
                  value: 6,
                  message: "Password must be at least 6 characters",
                },
              })}
            />
          </div>
          {errors.password && (
            <p className="text-red-500 text-xs mt-1 text-left">
              {errors.password.message}
            </p>
          )}
        </div>

        {/* RESET */}
        <div className="mt-4 text-left">
          <button
            type="button"
            onClick={() => reset()}
            className="text-sm text-indigo-500"
          >
            Forgot password?
          </button>
        </div>

        {/* SUBMIT */}
        <button
          type="submit"
          className="mt-4 w-full h-11 rounded-full text-white bg-indigo-500 hover:opacity-90 transition-opacity"
        >
          {state === "login" ? "Login" : "Sign up"}
        </button>

        {/* TOGGLE */}
        <p
          onClick={() => {
            reset()
            setState(prev => (prev === "login" ? "register" : "login"))
          }}
          className="text-gray-500 text-sm mt-4 mb-8 cursor-pointer"
        >
          {state === "login"
            ? "Don't have an account?"
            : "Already have an account?"}{" "}
          <span className="text-indigo-500 hover:underline">
            Click here
          </span>
        </p>
      </form>
    </div>
  )
}

export default Login