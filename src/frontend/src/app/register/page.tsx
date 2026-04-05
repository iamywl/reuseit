"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Eye, EyeOff, Mail, Lock, User, GraduationCap, CheckCircle } from "lucide-react";
import { api } from "@/lib/api";

const registerSchema = z
  .object({
    email: z
      .string()
      .min(1, "이메일을 입력해주세요")
      .email("올바른 이메일 형식이 아닙니다")
      .refine((v) => v.endsWith("ac.kr"), "학교 이메일(@ac.kr)만 사용 가능합니다"),
    password: z
      .string()
      .min(8, "비밀번호는 8자 이상이어야 합니다")
      .regex(/[A-Za-z]/, "영문을 포함해야 합니다")
      .regex(/[0-9]/, "숫자를 포함해야 합니다")
      .regex(/[^A-Za-z0-9]/, "특수문자를 포함해야 합니다"),
    confirmPassword: z.string().min(1, "비밀번호를 다시 입력해주세요"),
    nickname: z
      .string()
      .min(2, "닉네임은 2자 이상이어야 합니다")
      .max(10, "닉네임은 10자 이하이어야 합니다"),
    department: z.string().min(1, "학과를 선택해주세요"),
    entranceYear: z.string().min(1, "입학년도를 선택해주세요"),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "비밀번호가 일치하지 않습니다",
    path: ["confirmPassword"],
  });

type RegisterForm = z.infer<typeof registerSchema>;

const departments = [
  "컴퓨터공학과",
  "전자공학과",
  "기계공학과",
  "경영학과",
  "경제학과",
  "국어국문학과",
  "영어영문학과",
  "수학과",
  "물리학과",
  "화학과",
  "생명과학과",
  "심리학과",
  "사회학과",
  "정치외교학과",
  "법학과",
  "의학과",
  "간호학과",
  "약학과",
  "건축학과",
  "디자인학과",
  "음악학과",
  "체육학과",
  "교육학과",
  "통계학과",
  "신소재공학과",
  "산업공학과",
  "화학공학과",
  "기타",
];

export default function RegisterPage() {
  const router = useRouter();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<RegisterForm>({
    resolver: zodResolver(registerSchema),
  });

  const password = watch("password", "");
  const hasLetter = /[A-Za-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecial = /[^A-Za-z0-9]/.test(password);
  const hasLength = password.length >= 8;

  const currentYear = new Date().getFullYear();
  const years = Array.from({ length: 10 }, (_, i) => currentYear - i);

  const onSubmit = async (data: RegisterForm) => {
    setIsLoading(true);
    setError("");
    try {
      await api("/auth/register", {
        method: "POST",
        body: JSON.stringify({
          email: data.email,
          password: data.password,
          nickname: data.nickname,
          department: data.department,
          entranceYear: parseInt(data.entranceYear),
        }),
        skipAuth: true,
      });
      setIsSuccess(true);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "회원가입에 실패했습니다. 다시 시도해주세요."
      );
    } finally {
      setIsLoading(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
        <div className="w-full max-w-md text-center">
          <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-10">
            <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
              <CheckCircle className="text-secondary" size={32} />
            </div>
            <h2 className="text-2xl font-bold text-gray-900 mb-3">
              이메일 인증을 확인해주세요
            </h2>
            <p className="text-gray-500 mb-2 leading-relaxed">
              입력하신 학교 이메일로 인증 메일을 발송했습니다.
            </p>
            <p className="text-sm text-gray-400 mb-8">
              이메일의 인증 링크를 클릭하면 회원가입이 완료됩니다.
            </p>
            <Link
              href="/login"
              className="inline-block px-8 py-3 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 transition-colors"
            >
              로그인 페이지로
            </Link>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[calc(100vh-200px)] flex items-center justify-center py-12 px-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <h1 className="text-3xl font-extrabold text-gray-900 mb-2">
            회원가입
          </h1>
          <p className="text-gray-500">
            학교 이메일로 간편하게 가입하세요
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 p-8">
          {error && (
            <div className="mb-6 p-4 bg-red-50 text-danger text-sm rounded-xl border border-red-100">
              {error}
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                학교 이메일
              </label>
              <div className="relative">
                <Mail className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="email"
                  placeholder="student@university.ac.kr"
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.email ? "border-danger" : "border-gray-200"
                  } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
                  {...register("email")}
                />
              </div>
              {errors.email && (
                <p className="mt-1.5 text-xs text-danger">{errors.email.message}</p>
              )}
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                비밀번호
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showPassword ? "text" : "password"}
                  placeholder="8자 이상, 영문+숫자+특수문자"
                  className={`w-full pl-11 pr-12 py-3 rounded-xl border ${
                    errors.password ? "border-danger" : "border-gray-200"
                  } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
                  {...register("password")}
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {password && (
                <div className="mt-2 flex flex-wrap gap-2">
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${hasLength ? "bg-secondary/10 text-secondary" : "bg-gray-100 text-gray-400"}`}>
                    8자 이상
                  </span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${hasLetter ? "bg-secondary/10 text-secondary" : "bg-gray-100 text-gray-400"}`}>
                    영문 포함
                  </span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${hasNumber ? "bg-secondary/10 text-secondary" : "bg-gray-100 text-gray-400"}`}>
                    숫자 포함
                  </span>
                  <span className={`text-[11px] px-2 py-0.5 rounded-full ${hasSpecial ? "bg-secondary/10 text-secondary" : "bg-gray-100 text-gray-400"}`}>
                    특수문자 포함
                  </span>
                </div>
              )}
              {errors.password && (
                <p className="mt-1.5 text-xs text-danger">{errors.password.message}</p>
              )}
            </div>

            {/* Confirm Password */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                비밀번호 확인
              </label>
              <div className="relative">
                <Lock className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type={showConfirm ? "text" : "password"}
                  placeholder="비밀번호를 다시 입력하세요"
                  className={`w-full pl-11 pr-12 py-3 rounded-xl border ${
                    errors.confirmPassword ? "border-danger" : "border-gray-200"
                  } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
                  {...register("confirmPassword")}
                />
                <button
                  type="button"
                  onClick={() => setShowConfirm(!showConfirm)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  {showConfirm ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="mt-1.5 text-xs text-danger">{errors.confirmPassword.message}</p>
              )}
            </div>

            {/* Nickname */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                닉네임
              </label>
              <div className="relative">
                <User className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <input
                  type="text"
                  placeholder="2~10자 닉네임"
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.nickname ? "border-danger" : "border-gray-200"
                  } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm`}
                  {...register("nickname")}
                />
              </div>
              {errors.nickname && (
                <p className="mt-1.5 text-xs text-danger">{errors.nickname.message}</p>
              )}
            </div>

            {/* Department */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                학과
              </label>
              <div className="relative">
                <GraduationCap className="absolute left-3.5 top-1/2 -translate-y-1/2 text-gray-400" size={18} />
                <select
                  className={`w-full pl-11 pr-4 py-3 rounded-xl border ${
                    errors.department ? "border-danger" : "border-gray-200"
                  } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm appearance-none bg-white`}
                  {...register("department")}
                >
                  <option value="">학과를 선택해주세요</option>
                  {departments.map((dept) => (
                    <option key={dept} value={dept}>
                      {dept}
                    </option>
                  ))}
                </select>
              </div>
              {errors.department && (
                <p className="mt-1.5 text-xs text-danger">{errors.department.message}</p>
              )}
            </div>

            {/* Entrance Year */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                입학년도
              </label>
              <select
                className={`w-full px-4 py-3 rounded-xl border ${
                  errors.entranceYear ? "border-danger" : "border-gray-200"
                } focus:border-primary focus:ring-2 focus:ring-primary/20 outline-none text-sm appearance-none bg-white`}
                {...register("entranceYear")}
              >
                <option value="">입학년도를 선택해주세요</option>
                {years.map((year) => (
                  <option key={year} value={year}>
                    {year}년
                  </option>
                ))}
              </select>
              {errors.entranceYear && (
                <p className="mt-1.5 text-xs text-danger">{errors.entranceYear.message}</p>
              )}
            </div>

            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3.5 bg-primary text-white font-bold rounded-xl hover:bg-blue-600 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
            >
              {isLoading ? "가입 중..." : "회원가입"}
            </button>
          </form>
        </div>

        <p className="text-center mt-6 text-sm text-gray-500">
          이미 계정이 있으신가요?{" "}
          <Link href="/login" className="text-primary font-semibold hover:underline">
            로그인
          </Link>
        </p>
      </div>
    </div>
  );
}
