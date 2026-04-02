import React, { useEffect, useMemo, useState } from 'react';
import { ArrowPathIcon, ArrowRightIcon, EnvelopeIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { useNavigate } from 'react-router-dom';
import { Loader } from '../components/common/Loader';
import { authService } from '../services/authService';
import { LOCAL_STORAGE_KEYS } from '../utils/constants';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const OtpLoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [step, setStep] = useState('email' as 'email' | 'otp');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendingOtp, setResendingOtp] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const existingToken = localStorage.getItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN);
    if (existingToken) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = window.setTimeout(() => setSecondsLeft((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const otpValue = useMemo(() => otp.join(''), [otp]);

  const handleSendOtp = async (event: any) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Enter your email address to receive an OTP.' });
      return;
    }

    try {
      setSendingOtp(true);
      setMessage({ type: '', text: '' });
      await authService.sendOtp(email.trim());
      setStep('otp');
      setSecondsLeft(RESEND_SECONDS);
      setOtp(Array(OTP_LENGTH).fill(''));
      setMessage({ type: 'success', text: 'OTP sent successfully. Check your inbox for the 6-digit code.' });
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'We could not send your OTP right now.' });
    } finally {
      setSendingOtp(false);
    }
  };

  const handleOtpChange = (index: number, value: string) => {
    if (!/^\d?$/.test(value)) return;
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);

    if (value && index < OTP_LENGTH - 1) {
      document.getElementById(`otp-login-${index + 1}`)?.focus();
    }
  };

  const handleOtpKeyDown = (index: number, event: any) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-login-${index - 1}`)?.focus();
    }
  };

  const handleVerifyOtp = async (event: any) => {
    event.preventDefault();

    if (otpValue.length !== OTP_LENGTH) {
      setMessage({ type: 'error', text: 'Enter the full 6-digit OTP to continue.' });
      return;
    }

    try {
      setVerifyingOtp(true);
      setMessage({ type: '', text: '' });
      const response = await authService.verifyOtpLogin(email.trim(), otpValue);
      localStorage.setItem(LOCAL_STORAGE_KEYS.AUTH_TOKEN, response.token || `otp-session-${Date.now()}`);
      localStorage.setItem(
        LOCAL_STORAGE_KEYS.USER_DATA,
        JSON.stringify(
          response.user || {
            email: email.trim(),
            name: email.trim().split('@')[0],
            role: 'student',
          }
        )
      );
      setMessage({ type: 'success', text: 'OTP verified successfully. Redirecting to your dashboard...' });
      navigate('/dashboard', { replace: true });
    } catch (error: any) {
      setMessage({ type: 'error', text: error.message || 'OTP verification failed. Please try again.' });
    } finally {
      setVerifyingOtp(false);
    }
  };

  const handleResendOtp = async () => {
    try {
      setResendingOtp(true);
      setMessage({ type: '', text: '' });
      await authService.resendOtp(email.trim());
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: 'success', text: 'A fresh OTP has been sent to your email.' });
    } catch (error: any) {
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
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.96),_rgba(14,116,144,0.35)_26%,_rgba(248,250,252,1)_70%)] px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-6xl items-center justify-center">
        <div className="grid w-full max-w-5xl gap-8 overflow-hidden rounded-[40px] border border-white/70 bg-white/90 shadow-[0_40px_120px_-48px_rgba(15,23,42,0.65)] backdrop-blur xl:grid-cols-[1.05fr_0.95fr]">
          <section className="bg-slate-950 px-8 py-10 text-white sm:px-10">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/10 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.32em] text-cyan-200">
              <span className="h-2 w-2 rounded-full bg-emerald-400" />
              OTP Access
            </div>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight sm:text-5xl">Passwordless email login for your event workspace.</h1>
            <p className="mt-5 max-w-lg text-sm leading-7 text-slate-300 sm:text-base">
              Enter your email, receive a one-time code, and get into the dashboard without a password.
            </p>

            <div className="mt-10 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[28px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Fast sign-in</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Request a 6-digit OTP and verify it in a clean two-step flow.</p>
              </div>
              <div className="rounded-[28px] border border-cyan-400/20 bg-cyan-400/10 p-5">
                <p className="text-sm font-semibold text-white">Secure access</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">After verification, the token is stored locally and used to unlock the dashboard route.</p>
              </div>
            </div>
          </section>

          <section className="flex items-center px-6 py-8 sm:px-8">
            <div className="w-full rounded-[32px] border border-slate-200 bg-white p-8 shadow-[0_24px_80px_-45px_rgba(15,23,42,0.4)]">
              <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-cyan-50 text-cyan-700">
                {step === 'email' ? <EnvelopeIcon className="h-7 w-7" /> : <ShieldCheckIcon className="h-7 w-7" />}
              </div>
              <div className="mt-6 text-center">
                <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">
                  {step === 'email' ? 'Step 1' : 'Step 2'}
                </p>
                <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">
                  {step === 'email' ? 'Send OTP to your email' : 'Verify your one-time code'}
                </h2>
                <p className="mt-3 text-sm leading-6 text-slate-500">
                  {step === 'email'
                    ? 'Use your email address to request a login code.'
                    : `Enter the 6-digit OTP sent to ${email}.`}
                </p>
              </div>

              {message.text ? <div className={`mt-6 rounded-2xl border px-4 py-3 text-sm ${messageStyles}`}>{message.text}</div> : null}

              {step === 'email' ? (
                <form onSubmit={handleSendOtp} className="mt-8 space-y-5">
                  <div>
                    <label className="mb-2 block text-sm font-semibold text-slate-700">Email</label>
                    <input
                      type="email"
                      value={email}
                      onChange={(event) => setEmail(event.target.value)}
                      placeholder="name@college.edu"
                      className="w-full rounded-2xl border border-slate-200 bg-slate-50 px-4 py-3 text-sm text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                    />
                  </div>

                  <button
                    type="submit"
                    disabled={sendingOtp}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {sendingOtp ? <Loader size="sm" /> : <ArrowRightIcon className="h-4 w-4" />}
                    <span>{sendingOtp ? 'Sending OTP...' : 'Send OTP'}</span>
                  </button>
                </form>
              ) : (
                <form onSubmit={handleVerifyOtp} className="mt-8 space-y-6">
                  <div className="flex justify-center gap-3 sm:gap-4">
                    {otp.map((digit, index) => (
                      <input
                        key={index}
                        id={`otp-login-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(event) => handleOtpChange(index, event.target.value)}
                        onKeyDown={(event) => handleOtpKeyDown(index, event)}
                        className="h-14 w-12 rounded-2xl border border-slate-200 bg-slate-50 text-center text-xl font-semibold text-slate-900 shadow-sm outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100 sm:h-16 sm:w-14"
                      />
                    ))}
                  </div>

                  <button
                    type="submit"
                    disabled={verifyingOtp}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-70"
                  >
                    {verifyingOtp ? <Loader size="sm" /> : <ShieldCheckIcon className="h-4 w-4" />}
                    <span>{verifyingOtp ? 'Verifying OTP...' : 'Verify OTP'}</span>
                  </button>

                  <div className="flex flex-col items-center gap-3 text-sm">
                    <button
                      type="button"
                      onClick={handleResendOtp}
                      disabled={secondsLeft > 0 || resendingOtp}
                      className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
                    >
                      {resendingOtp ? <Loader size="sm" /> : <ArrowPathIcon className="h-4 w-4" />}
                      <span>{resendingOtp ? 'Sending...' : 'Resend OTP'}</span>
                    </button>
                    <p className="text-slate-500">
                      {secondsLeft > 0 ? `Resend available in ${secondsLeft}s` : 'You can request a new OTP now.'}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => {
                      setStep('email');
                      setOtp(Array(OTP_LENGTH).fill(''));
                      setMessage({ type: '', text: '' });
                    }}
                    className="w-full text-sm font-medium text-slate-500 transition hover:text-slate-900"
                  >
                    Change email address
                  </button>
                </form>
              )}
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default OtpLoginPage;
