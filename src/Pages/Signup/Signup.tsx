import { useForm } from "react-hook-form";
import {
  LuKeyRound,
  LuUser,
  LuAtSign,
  LuUsers,
  LuCalendar,
} from "react-icons/lu";
import * as zod from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import axios, { isAxiosError } from "axios";
import toast from "react-hot-toast";
import { Circles } from "react-loader-spinner";
import { useState } from "react";
import { useNavigate } from "react-router";

const RegisterSchema = zod
  .object({
    name: zod
      .string()
      .nonempty("Full name is required")
      .min(3, "Minimum Character is 3")
      .max(20, "Maximum Characte isr 20"),
    username: zod
      .string()
      .nonempty("Username is required")
      .min(3, "Minimum Character is 3")
      .max(20, "Maximum Character is 20"),
    email: zod.email("Enter Valid Email"),
    gender: zod.string().nonempty("Gender is required"),
    dateOfBirth: zod.date().refine(
      (dateOfBirthValue) => {
        const year = new Date(dateOfBirthValue).getFullYear();
        const nowYear = new Date().getFullYear();
        if (nowYear - year >= 16) {
          return true;
        } else {
          return false;
        }
      },
      { error: "Minimum Age is 16" },
    ),
    password: zod
      .string()
      .nonempty("Password is required")
      .regex(
        /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&])[A-Za-z\d@$!%*?&]{8,}$/,
        "Minimum eight characters, at least one uppercase letter, one lowercase letter, one number and one special character",
      ),
    rePassword: zod.string().nonempty("rePassword is required"),
  })
  .refine(
    (objectValue) => {
      return objectValue.password === objectValue.rePassword;
    },
    { error: "Confirmed Password Not Matched", path: ["rePassword"] },
  );

type RegisterValue = {
  name: string;
  username: string;
  email: string;
  gender: string;
  dateOfBirth: Date;
  password: string;
  rePassword: string;
};

export default function Signup() {
  const [loading, setLoading] = useState(false);
  const navigate = useNavigate();
  const { handleSubmit, register, formState } = useForm<RegisterValue>({
    defaultValues: {
      name: "",
      username: "",
      email: "",
      gender: "",
      dateOfBirth: new Date(),
      password: "",
      rePassword: "",
    },
    resolver: zodResolver(RegisterSchema),
  });

  async function handleRegister(Values: RegisterValue) {
    setLoading(true);
    try {
      const { data } = await axios.post(
        "https://route-posts.routemisr.com/users/signup",
        Values,
      );
      toast.success(data.message);
      setTimeout(() => {
        navigate("/auth/login");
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
        Create a new account
      </h2>
      <p className="mt-1 text-sm text-slate-500">It is quick and easy.</p>

      <form
        onSubmit={handleSubmit(handleRegister)}
        className="mt-5 space-y-3.5"
      >
        <div className="relative">
          <LuUser className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            {...register("name")}
            placeholder="Full name"
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.name
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.name && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.name.message}
          </p>
        )}
        <div className="relative">
          <LuAtSign className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            {...register("username")}
            placeholder="Username (optional)"
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.username
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.username && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.username.message}
          </p>
        )}
        <div className="relative">
          <LuAtSign className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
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
          <LuUsers className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <select
            {...register("gender")}
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.gender
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          >
            <option value="">Select gender</option>
            <option value="male">Male</option>
            <option value="female">Female</option>
          </select>
        </div>
        {formState.errors.gender && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.gender.message}
          </p>
        )}
        <div className="relative">
          <LuCalendar className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            placeholder="Date of birth"
            type="date"
            {...register("dateOfBirth", { valueAsDate: true })}
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.dateOfBirth
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.dateOfBirth && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.dateOfBirth.message}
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
        <div className="relative">
          <LuKeyRound className="w-5 h-5 text-[#94a3b8] absolute left-3.5 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="password"
            {...register("rePassword")}
            placeholder="Confirm password"
            className={`w-full rounded-xl border bg-slate-50 py-3 pl-11 pr-4 text-sm text-slate-800 outline-none transition focus:bg-white ${
              formState.errors.rePassword
                ? "border-red-700 focus:border-red-700"
                : "border-slate-200 focus:border-[#00298d]"
            }`}
          />
        </div>
        {formState.errors.rePassword && (
          <p className="mt-1 text-xs text-red-700">
            {formState.errors.rePassword.message}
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
            Create New Account
          </button>
        )}
      </form>
    </>
  );
}
