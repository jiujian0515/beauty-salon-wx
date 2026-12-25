import { http } from '@/services/request'
import type {
  ChangePasswordRequest,
  CustomerInfo,
  CustomerProfile,
  ForgotPasswordRequest,
  LoginRequest,
  LoginResponse,
  RegisterRequest,
  SmsCodeRequest,
  WechatPhoneLoginRequest
} from '@/types'

const AUTH_BASE = '/api/v1/customer/auth'

/** 发送注册短信验证码（公开接口，60 秒内不可重复发送） */
export function sendRegisterSmsCode(payload: SmsCodeRequest) {
  return http.post<void>(`${AUTH_BASE}/sms-code`, payload, { skipAuth: true })
}

/** 发送忘记密码短信验证码（公开接口，60 秒内不可重复发送） */
export function sendPasswordResetSmsCode(payload: SmsCodeRequest) {
  return http.post<void>(`${AUTH_BASE}/forgot-password/sms-code`, payload, { skipAuth: true })
}

/** 校验短信验证码并重置密码（公开接口，成功后不自动登录） */
export function resetPassword(payload: ForgotPasswordRequest) {
  return http.post<void>(`${AUTH_BASE}/forgot-password`, payload, { skipAuth: true })
}

/** 手机号 + 短信验证码 + 密码自助注册（公开接口，注册成功即登录并返回 token） */
export function registerCustomer(payload: RegisterRequest) {
  return http.post<LoginResponse>(`${AUTH_BASE}/register`, payload, { skipAuth: true })
}

/** 手机号 + 密码登录（公开接口，无需携带 token） */
export function loginByPassword(payload: LoginRequest) {
  return http.post<LoginResponse>(`${AUTH_BASE}/login`, payload, { skipAuth: true })
}

/** 微信手机号快速登录（公开接口，无需携带 token） */
export function loginByWechatPhone(payload: WechatPhoneLoginRequest) {
  return http.post<LoginResponse>(`${AUTH_BASE}/wechat/login`, payload, { skipAuth: true })
}

/** 已登录顾客修改密码（请求层自动携带 token） */
export function changePassword(payload: ChangePasswordRequest) {
  return http.post<void>(`${AUTH_BASE}/change-password`, payload)
}

/** 当前登录顾客信息（请求层自动携带 token） */
export function fetchCurrentCustomer() {
  return http.get<CustomerInfo>(`${AUTH_BASE}/me`)
}

/** 当前登录顾客个人信息 + 预约统计（个人中心用，一次请求拿到资料与统计） */
export function fetchCustomerProfile() {
  return http.get<CustomerProfile>('/api/v1/customer/profile')
}

/** 退出登录 */
export function logout() {
  return http.post<void>(`${AUTH_BASE}/logout`)
}
