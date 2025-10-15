"use client";
import { Formik, Form, Field, ErrorMessage } from "formik";
import { toFormikValidationSchema } from "zod-formik-adapter";
import { LoginSchema, loginSchema } from "@/lib/validation";
import { api } from "@/lib/api";
import { useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { Values } from "zod/v3";

export default function LoginPage() {
  const [error, setError] = useState();
  const [success, setSuccess] = useState();
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);

  const initialValues = {
    email: email,
    password: "",
  };

  const handleSubmit = async (values: LoginSchema) => {
    try {
      setLoading(true);
      const res = await api.post("/auth/sign-in/email", values, {});
      // simpan token di localStorage/sessionStorage
      console.log(values);
      localStorage.setItem("accesstoken", res.data.token);

      window.location.href = "/Organizations";
    } catch (error:any) {
      alert(error.response?.data?.message || "Login gagal");
    }
  };

  return (
    <div className="items-center justify-center flex flex-col h-screen bg-gray-50">
      <div className="flex flex-col items-center mb-6">
        <div className="w-14 h-14 rounded-full bg-black flex items-center justify-center mb-4">
          <span className="text-white text-2xl">📄</span>
        </div>
        <h1 className="text-3xl font-bold text-center text-black">
          Selamat datang kembali
        </h1>
        <p className="text-gray-500 text-sm text-center">
          Masuk untuk mengakses akun Anda
        </p>
      </div>
      <div className="w-full max-w-md p-8 bg-white rounded-2xl shadow-lg">
        {/* Icon + Title */}

        {/* Login Google */}
        <button
          type="button"
          className="w-46 h-9 text-sm px-0.5 py-0.5 mb-4 bg-blue-500 text-white rounded-sm hover:bg-blue-600 flex items-center gap-2"
          onClick={() => alert("Integrasikan Google OAuth di sini")}
        >
          <Image
            className="rounded-sm"
            src="/googleLOGOO.png"
            width={30}
            height={20}
            alt=""
          />
          Login dengan Google
        </button>

        {/* Divider */}
        <div className="flex items-center mb-4">
          <hr className="flex-grow border-gray-300" />
          <span className="px-2 text-gray-500 text-sm">atau</span>
          <hr className="flex-grow border-gray-300" />
        </div>

        {/* Formik Form */}
        <Formik initialValues={initialValues} onSubmit={handleSubmit}>
          <Form className="space-y-4">
            {/* Email */}
            <div>
              <label className="block text-sm font-medium text-black">
                Email
              </label>
              <Field
                type="email"
                name="email"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none text-black"
              />
              <ErrorMessage
                name="email"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-medium text-black">
                Kata Sandi
              </label>
              <Field
                type="password"
                name="password"
                className="w-full px-3 py-2 border rounded-lg focus:outline-none text-black"
              />
              <ErrorMessage
                name="password"
                component="div"
                className="text-red-500 text-sm mt-1"
              />
              <div className="flex justify-end">
                <a href="#" className="text-xs text-gray-500 hover:underline">
                  Lupa kata sandi?
                </a>
              </div>
            </div>

            {/* Error / Success */}
            {error && (
              <div className="text-red-600 text-sm bg-red-50 px-3 py-2 rounded">
                {error}
              </div>
            )}
            {success && (
              <div className="text-green-600 text-sm bg-green-50 px-3 py-2 rounded">
                {success}
              </div>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 bg-black text-white rounded-lg hover:bg-gray-800 disabled:opacity-50"
            >
              {loading ? "Loading..." : "Masuk"}
            </button>
          </Form>
        </Formik>

        {/* Register link */}
        <p className="text-center text-sm text-gray-500 mt-6">
          Belum punya akun?{" "}
          <a href="#" className="font-semibold text-black hover:underline">
            Daftar
          </a>
        </p>
      </div>
    </div>
  );
}
