"use client";

import { useRegister } from "../hooks/useRegister";
import RegisterInput from "./RegisterInput";
import AgreementCheckbox from "./AgreementCheckbox";
import InterestSelector from "./InterestSelector";

const PRIVACY_CONTENT = `수집 항목: 이름, 생년월일, 전화번호, 닉네임, 아이디, 비밀번호, 이메일

수집 목적: 회원 식별 및 서비스 제공, 본인 확인

보유 기간: 회원 탈퇴 시까지 보관 후 즉시 파기

귀하는 개인정보 수집에 동의하지 않을 권리가 있으며,
동의 거부 시 회원가입이 제한됩니다.`;

const MARKETING_CONTENT = `수집 항목: 이메일, 전화번호

수집 목적: 이벤트, 프로모션, 신규 서비스 안내

보유 기간: 동의 철회 시까지

마케팅 정보 수신에 동의하지 않아도 서비스 이용이 가능합니다.
동의 후에도 언제든지 수신 거부가 가능합니다.`;

export default function RegisterForm() {
  const {
    name, setName,
    birth, setBirth,
    phone, setPhone,
    nickname, setNickname,
    id, setId,
    pw, setPw,
    email, setEmail,
    privacyAgree, setPrivacyAgree,
    marketingAgree, setMarketingAgree,
    interests, toggleInterest,
    errors, clearError,
    handleRegister,
  } = useRegister();

  return (
    <div className="max-w-md mx-auto bg-white border border-gray-200 rounded-2xl p-8 shadow-2xl">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-black text-gray-900 tracking-tight">스토리슈페너</h1>
        <p className="text-sm text-gray-500 mt-1">회원가입</p>
      </div>

      <RegisterInput placeholder="이름" value={name}
        onChange={(v) => { setName(v); clearError("name"); }} error={errors.name} />
      <RegisterInput placeholder="생년월일" value={birth} type="date"
        onChange={(v) => { setBirth(v); clearError("birth"); }} error={errors.birth} />
      <RegisterInput placeholder="전화번호 예: 010-1234-5678" value={phone}
        onChange={(v) => { setPhone(v); clearError("phone"); }} error={errors.phone} />
      <RegisterInput placeholder="닉네임" value={nickname}
        onChange={(v) => { setNickname(v); clearError("nickname"); }} error={errors.nickname} />
      <RegisterInput placeholder="아이디" value={id}
        onChange={(v) => { setId(v); clearError("id"); }} error={errors.id} />
      <RegisterInput placeholder="비밀번호" value={pw} type="password"
        onChange={(v) => { setPw(v); clearError("pw"); }} error={errors.pw} />
      <RegisterInput placeholder="이메일" value={email} type="email"
        onChange={(v) => { setEmail(v); clearError("email"); }} error={errors.email} />

      <InterestSelector selected={interests} onToggle={toggleInterest} />

      <AgreementCheckbox
        checked={privacyAgree}
        onChange={(v) => { setPrivacyAgree(v); clearError("privacyAgree"); }}
        label="개인정보 수집 및 이용에 동의합니다."
        required
        error={errors.privacyAgree}
        modalTitle="개인정보 수집 및 이용 동의"
        modalContent={PRIVACY_CONTENT}
      />
      <AgreementCheckbox
        checked={marketingAgree}
        onChange={setMarketingAgree}
        label="마케팅 및 광고성 정보 수신에 동의합니다."
        modalTitle="마케팅 및 광고성 정보 수신 동의"
        modalContent={MARKETING_CONTENT}
      />

      <button
        onClick={handleRegister}
        className="w-full py-3 bg-gray-900 text-white rounded-lg hover:bg-gray-700 transition font-bold mt-2"
      >
        가입하기
      </button>
    </div>
  );
}