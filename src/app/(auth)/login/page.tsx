/* eslint-disable react-hooks/exhaustive-deps */
/* eslint-disable @typescript-eslint/no-explicit-any */

"use client";

import { useCallback, useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { toast } from "sonner";
import { Label } from "@/components/ui/label";
import { ClipLoader } from "react-spinners";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { setAxiosHeader } from "@/lib/http";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const router = useRouter();

  const handleOnClick = useCallback(async () => {
    setSubmitting(true);
    try {
      const response = await fetch("/api/auth/login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          identifier: email,
          password,
        }),
      });

      const data = await response.json();

      if (response.ok) {
        if (data.token) {
          setAxiosHeader(data.token);
        }

        router.replace("/");
      } else {
        throw new Error(data.error || data.message || "Authentication failed");
      }
    } catch (err: any) {
      toast.error(err?.message || "An error occurred!");
    } finally {
      setSubmitting(false);
    }
  }, [email, password, router]);

  return (
    <div className="flex">
      <Image src="/logo.png" width={89} height={67} alt="logo" />
      <div className="w-[50vw] flex items-center justify-center flex-col h-screen fixed left-0">
        <section className="flex flex-col gap-8 w-[60%] overflow-y-auto">
          <div className="my-4">
            <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight self-start">
              Welcome back!
            </h3>
            <p>Enter your Email & Password to access your account</p>
          </div>
          <div className="flex gap-1 flex-col">
            <Label htmlFor="">Email:</Label>
            <Input
              placeholder="Email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border border-gray-600 p-6 rounded-md"
            />
          </div>
          <div className="flex gap-1 flex-col">
            <Label htmlFor="">Password:</Label>
            <Input
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Password"
              type="password"
              className="border border-gray-600 p-6 rounded-md"
            />
          </div>
          <Button
            disabled={submitting}
            onClick={handleOnClick}
            variant="outline"
            className={`mt-10 w-full p-7 rounded-md hover:opacity-85 hover:bg-[#1F507B] hover:text-white ${
              submitting ? "hover:cursor-not-allowed" : "hover:cursor-pointer"
            } bg-[#1F507B] text-white my-2`}
          >
            {submitting ? <ClipLoader size={29} /> : <p>Sign In</p>}
          </Button>
          <p className="text-center -mt-5">OR</p>
          <Button
            disabled={true}
            onClick={() => null}
            variant="outline"
            className={`-mt-5 items-center flex gap-2 border-2 border-[#1F507B] w-full p-7 rounded-md hover:opacity-85 hover:bg-[#FFFFFF] hover:text-black ${
              submitting ? "hover:cursor-not-allowed" : "hover:cursor-pointer"
            } bg-[#ffffff] text-black`}
          >
            <Image src="/google.png" width={20} height={20} alt="Google icon" />
            <p>Continue With Google</p>
          </Button>
        </section>
      </div>
      <div className="w-[50vw] bg-[#1F507BCC] fixed top-0 bottom-0 right-0">
        <Image
          src="/login-side.png"
          height={1000}
          width={720}
          alt="login-side-image"
          className="opacity-20"
        />
      </div>
    </div>
  );
}
