import { useForm } from "react-hook-form";
import { LuKeyRound, LuUser  } from "react-icons/lu";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { Circles } from "react-loader-spinner";
import { useContext, useState } from "react";
import { useNavigate } from "react-router";
import { AuthContext } from "../../Context/AuthContext";

const LoginSchema = zod.object({
  email: zod.email("Enter Valid Email"),
  password: zod
    .string()
    .nonempty("Password is required")
    .regex(
      /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
      "Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character",
    ),
});

type LoginValue = {
  email: string;
  password: string;
};
export default function Login() {
const {AddTokenData} = useContext(AuthContext)
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { handleSubmit, register, formState } = useForm<LoginValue>({
    defaultValues: {
      email: "",
      password: "",
    },
    resolver: zodResolver(LoginSchema),
  });

  async function handleLogin(Values: LoginValue) {
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signin",
        Values,
       
      );
      console.log(data);
      toast.success(data.message);
      localStorage.setItem("user", JSON.stringify(data.data.user));
      AddTokenData(data.data.token, data.data.user)
      
      setTimeout(() => {
        navigate("/feed");
      }, 2000);
    } catch (error) {
      if (isAxiosError(error)) {
        toast.error(error.response?.data.message);
      }
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      <h2 className="text-2xl font-extrabold text-slate-900">
        Log in to Route Posts
      </h2>
      <p className="mt-1 text-sm text-slate-500">
        Log in and continue your social journey.
      </p>

      <form
        onSubmit={handleSubmit(handleLogin)}
        className="mt-5 space-y-3.5"
      >
        <div className="relative">
          <LuUser  className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="email"
            {...register("email")}
            placeholder="Email address"
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.email
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.email && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.email.message}
          </p>
        )}

        <div className="relative">
          <LuKeyRound className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="password"
            {...register("password")}
            placeholder="Password"
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.password
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.password && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.password.message}
          </p>
        )}

        {loading ? (
          <button
            type="button"
            disabled
            className="flex w-full items-center justify-center rounded-xl bg-[#00298d] py-3 text-base font-extrabold text-white transition disabled:opacity-60"
          >
            <Circles
              height="35"
              width="35"
              color="#fff"
              ariaLabel="circles-loading"
              wrapperStyle={{}}
              wrapperClass=""
              visible={true}
            />
          </button>
        ) : (
          <button
            type="submit"
            className="w-full rounded-xl py-3 text-base font-extrabold text-white transition disabled:opacity-60 bg-[#00298d] hover:bg-[#001f6b]"
          >
            Log In
          </button>
        )}
        <button type="button" className="mx-auto block text-sm font-semibold text-[#00298d] transition hover:underline hover:cursor-pointer">Forgot password?</button>
      </form>
    </>
  );
}
