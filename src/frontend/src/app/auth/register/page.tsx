"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import {
  Mail,
  Lock,
  User,
  GraduationCap,
  Building2,
  CheckCircle2,
  ArrowRight,
  Loader2,
} from "lucide-react";
import { useAuth } from "@/contexts/AuthContext";

const universities = [
  "서울대학교",
  "연세대학교",
  "고려대학교",
  "카이스트",
  "포항공대",
  "성균관대학교",
  "한양대학교",
  "서강대학교",
  "중앙대학교",
  "경희대학교",
  "이화여자대학교",
  "숙명여자대학교",
  "건국대학교",
  "동국대학교",
  "홍익대학교",
];

export default function RegisterPage() {
  const router = useRouter();
  const { register } = useAuth();
  const [step, setStep] = useState<1 | 2>(1);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirm, setPasswordConfirm] = useState("");
  const [university, setUniversity] = useState("");
  const [department, setDepartment] = useState("");
  const [verificationCode, setVerificationCode] = useState("");
  const [isCodeSent, setIsCodeSent] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState("");
  const [emailError, setEmailError] = useState("");

  const validateEmail = (value: string) => {
    if (!value) return "";
    const domain = value.split("@")[1];
    if (!domain) return "유효한 이메일을 입력해주세요.";
    if (!domain.endsWith(".ac.kr") && !domain.endsWith(".edu")) {
      return "학교 이메일(@*.ac.kr)만 사용 가능합니다.";
    }
    return "";
  };

  const handleEmailChange = (value: string) => {
    setEmail(value);
    setEmailError(validateEmail(value));
  };

  const handleSendCode = () => {
    const err = validateEmail(email);
    if (err) {
      setEmailError(err);
      return;
    }
    setIsCodeSent(true);
  };

  const handleVerify = () => {
    // Simulate verification (backend does not have email verification endpoint)
    setStep(2);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (password !== passwordConfirm) {
      setError("비밀번호가 일치하지 않습니다.");
      return;
    }

    if (password.length < 8) {
      setError("비밀번호는 8자 이상이어야 합니다.");
      return;
    }

    if (!name.trim()) {
      setError("이름을 입력해주세요.");
      return;
    }

    setIsLoading(true);
    try {
      await register(email, password, name);
      router.push("/");
    } catch (err: unknown) {
      const message =
        err instanceof Error ? err.message : "회원가입에 실패했습니다.";
      setError(message);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center bg-gray-50 py-12">
      <div className="w-full max-w-md mx-auto px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">회원가입</h1>
            <p className="text-gray-500">대학생 전용 중고거래 플랫폼</p>
          </div>

          {/* Step Indicator */}
          <div className="flex items-center justify-center gap-3 mb-8">
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                step === 1
                  ? "bg-primary-500 text-white"
                  : "bg-green-100 text-green-700"
              }`}
            >
              {step === 2 ? (
                <CheckCircle2 className="w-4 h-4" />
              ) : (
                <span>1</span>
              )}
              이메일 인증
            </div>
            <ArrowRight className="w-4 h-4 text-gray-300" />
            <div
              className={`flex items-center gap-2 px-4 py-2 rounded-full text-sm font-medium ${
                step === 2
                  ? "bg-primary-500 text-white"
                  : "bg-gray-100 text-gray-400"
              }`}
            >
              <span>2</span>
              정보 입력
            </div>
          </div>

          {/* Error Message */}
          {error && (
            <div className="mb-5 p-4 bg-red-50 border border-red-200 rounded-lg">
              <p className="text-sm text-red-600">{error}</p>
            </div>
          )}

          {step === 1 ? (
            /* Step 1: Email Verification */
            <div className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  학교 이메일
                </label>
                <div className="relative">
                  <Mail className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="email"
                    placeholder="student@university.ac.kr"
                    value={email}
                    onChange={(e) => handleEmailChange(e.target.value)}
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      emailError ? "border-red-300" : "border-gray-300"
                    }`}
                  />
                </div>
                {emailError ? (
                  <p className="text-xs text-red-500 mt-1">{emailError}</p>
                ) : (
                  <p className="text-xs text-gray-400 mt-1">
                    * 학교 이메일(@*.ac.kr)만 가입 가능합니다
                  </p>
                )}
              </div>

              {!isCodeSent ? (
                <button
                  onClick={handleSendCode}
                  disabled={!!emailError || !email}
                  className="w-full btn-primary text-lg py-3 rounded-lg disabled:opacity-50"
                >
                  인증번호 발송
                </button>
              ) : (
                <>
                  <div className="p-4 bg-green-50 border border-green-200 rounded-lg">
                    <p className="text-sm text-green-700">
                      <span className="font-semibold">{email}</span>로
                      인증번호를 발송했습니다.
                    </p>
                  </div>
                  <div>
                    <label className="block text-sm font-semibold text-gray-700 mb-2">
                      인증번호 6자리
                    </label>
                    <input
                      type="text"
                      placeholder="000000"
                      maxLength={6}
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="w-full px-4 py-3 border border-gray-300 rounded-lg text-center text-2xl tracking-[0.5em] focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                    />
                  </div>
                  <button
                    onClick={handleVerify}
                    className="w-full btn-primary text-lg py-3 rounded-lg"
                  >
                    인증 확인
                  </button>
                  <button
                    onClick={handleSendCode}
                    className="w-full text-sm text-gray-500 hover:text-primary-600 font-medium"
                  >
                    인증번호 재발송
                  </button>
                </>
              )}
            </div>
          ) : (
            /* Step 2: Info Form */
            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  이름
                </label>
                <div className="relative">
                  <User className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="이름을 입력하세요"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    required
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  인증된 이메일
                </label>
                <div className="flex items-center gap-2 px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg text-gray-600">
                  <Mail className="w-5 h-5 text-green-500" />
                  <span>{email}</span>
                  <CheckCircle2 className="w-4 h-4 text-green-500 ml-auto" />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  비밀번호
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="8자 이상 영문, 숫자 조합"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    minLength={8}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  비밀번호 확인
                </label>
                <div className="relative">
                  <Lock className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="password"
                    placeholder="비밀번호를 다시 입력하세요"
                    value={passwordConfirm}
                    onChange={(e) => setPasswordConfirm(e.target.value)}
                    required
                    className={`w-full pl-10 pr-4 py-3 border rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent ${
                      passwordConfirm && password !== passwordConfirm
                        ? "border-red-300"
                        : "border-gray-300"
                    }`}
                  />
                </div>
                {passwordConfirm && password !== passwordConfirm && (
                  <p className="text-xs text-red-500 mt-1">
                    비밀번호가 일치하지 않습니다.
                  </p>
                )}
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  대학교
                </label>
                <div className="relative">
                  <GraduationCap className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <select
                    value={university}
                    onChange={(e) => setUniversity(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg bg-white focus:outline-none focus:ring-2 focus:ring-primary-500 appearance-none"
                  >
                    <option value="">대학교를 선택하세요</option>
                    {universities.map((uni) => (
                      <option key={uni} value={uni}>
                        {uni}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  학과
                </label>
                <div className="relative">
                  <Building2 className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="학과를 입력하세요"
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 focus:border-transparent"
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={isLoading}
                className="w-full btn-primary text-lg py-3 rounded-lg disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-5 h-5 animate-spin" />
                    가입 중...
                  </>
                ) : (
                  "가입하기"
                )}
              </button>
            </form>
          )}

          {/* Login Link */}
          <p className="text-center text-sm text-gray-500 mt-6">
            이미 계정이 있으신가요?{" "}
            <Link
              href="/auth/login"
              className="text-primary-600 font-semibold hover:underline"
            >
              로그인
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
}
