import React, { useEffect, useMemo, useState } from 'react';
import { ArrowPathIcon, CheckCircleIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import { Loader } from '../components/common/Loader';
import { authService } from '../services/authService';
import { getRoleRoute, getStoredToken, getStoredUser, persistSession } from '../utils/authSession';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const generateTemporaryPassword = () => `Otp!${Math.random().toString(36).slice(2, 10)}A1`;

const RegisterPage = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', role: 'student' });
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [step, setStep] = useState('details');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendingOtp, setResendingOtp] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const token = getStoredToken();
    const user = getStoredUser();
    if (token && user?.role) {
      navigate(getRoleRoute(user.role), { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = window.setTimeout(() => setSecondsLeft((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const otpValue = useMemo(() => otp.join(''), [otp]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((current) => ({ ...current, [name]: value }));
  };

  const handleRegister = async (event) => {
    event.preventDefault();
    try {
      setSendingOtp(true);
      setMessage({ type: '', text: '' });
      await authService.register({
        name: formData.name.trim(),
        email: formData.email.trim(),
        role: formData.role,
        password: generateTemporaryPassword(),
      });
      setStep('otp');
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: 'success', text: 'OTP sent successfully. Verify it to create and activate your account.' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to start registration right now.' });
    } finally {
      setSendingOtp(false);
    }
  };

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);
    if (value && index < OTP_LENGTH - 1) {
      document.getElementById(`register-otp-${index + 1}`)?.focus();
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();
    try {
      setVerifyingOtp(true);
      setMessage({ type: '', text: '' });
      const response = await authService.verifyOtpLogin(formData.email.trim(), otpValue);
      const user = { ...response.user, phone: formData.phone.trim() };
      persistSession(response.token, user);
      setMessage({ type: 'success', text: 'Account created successfully. Redirecting to your dashboard...' });
      navigate(getRoleRoute(user.role), { replace: true });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'OTP verification failed.' });
    } finally {
      setVerifyingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendingOtp(true);
      setMessage({ type: '', text: '' });
      await authService.resendOtp(formData.email.trim());
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: 'success', text: 'A new OTP has been sent to your email.' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to resend OTP right now.' });
    } finally {
      setResendingOtp(false);
    }
  };

  const messageStyles =
    message.type === 'error'
      ? 'border-rose-200 bg-rose-50 text-rose-700'
      : 'border-emerald-200 bg-emerald-50 text-emerald-700';

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.96),_rgba(20,184,166,0.26)_24%,_rgba(248,250,252,1)_74%)] px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl items-center justify-center">
        <div className="grid w-full max-w-4xl gap-8 overflow-hidden rounded-[40px] border border-white/70 bg-white/85 shadow-[0_40px_120px_-48px_rgba(15,23,42,0.45)] backdrop-blur xl:grid-cols-[1fr_0.95fr]">
          <section className="bg-slate-950 px-8 py-10 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-emerald-200">OTP Registration</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight">Create your event workspace in two quick steps.</h1>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Tell us who you are, receive a one-time code by email, and verify it to activate your student or organizer access.
            </p>
            <div className="mt-10 rounded-[28px] border border-white/10 bg-white/5 p-5">
              <p className="text-sm font-semibold text-white">Included</p>
              <p className="mt-2 text-sm leading-6 text-slate-300">Professional registration flow, OTP verification, role-based redirect, and clean SaaS-style UI.</p>
            </div>
          </section>

          <section className="flex items-center px-6 py-8 sm:px-8">
            <div className="w-full rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_-45px_rgba(15,23,42,0.35)]">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">{step === 'details' ? 'Step 1' : 'Step 2'}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{step === 'details' ? 'Send OTP' : 'Verify OTP'}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {step === 'details' ? 'Enter your details to create an account and receive your OTP.' : `Enter the 6-digit code sent to ${formData.email}.`}
              </p>

              {message.text ? <div className={`mt-6 rounded-2xl border px-4 py-3 text-sm ${messageStyles}`}>{message.text}</div> : null}

              {step === 'details' ? (
                <form onSubmit={handleRegister} className="mt-8 space-y-4">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <input name="name" value={formData.name} onChange={handleChange} placeholder="Full name" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100" />
                    <input name="phone" value={formData.phone} onChange={handleChange} placeholder="Phone number" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100" />
                  </div>
                  <input name="email" type="email" value={formData.email} onChange={handleChange} placeholder="name@college.edu" className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100" />
                  <select name="role" value={formData.role} onChange={handleChange} className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100">
                    <option value="student">Student</option>
                    <option value="organizer">Organizer</option>
                  </select>
                  <button
                    type="submit"
                    disabled={sendingOtp || !formData.name.trim() || !formData.email.trim() || !formData.phone.trim()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {sendingOtp ? <Loader size="sm" /> : 'Send OTP'}
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="mt-8 space-y-6">
                  <div className="flex justify-center gap-3">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`register-otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(event) => handleOtpChange(index, event.target.value)}
                        className="h-14 w-12 rounded-2xl border border-slate-200 bg-slate-50 text-center text-xl font-semibold text-slate-900 outline-none transition focus:border-emerald-400 focus:bg-white focus:ring-4 focus:ring-emerald-100"
                      />
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={verifyingOtp || otpValue.length !== OTP_LENGTH}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {verifyingOtp ? <Loader size="sm" /> : <><CheckCircleIcon className="h-4 w-4" /> Verify OTP</>}
                  </button>
                  <div className="flex flex-col items-center gap-3 text-sm">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={secondsLeft > 0 || resendingOtp}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {resendingOtp ? <Loader size="sm" /> : <ArrowPathIcon className="h-4 w-4" />}
                      {resendingOtp ? 'Sending...' : 'Resend OTP'}
                    </button>
                    <p className="text-slate-500">{secondsLeft > 0 ? `Resend available in ${secondsLeft}s` : 'You can request a new OTP now.'}</p>
                  </div>
                </form>
              )}

              <p className="mt-6 text-sm text-slate-500">
                Already registered?{' '}
                <Link to="/login" className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4">
                  Login
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default RegisterPage;
