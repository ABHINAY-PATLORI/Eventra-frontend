import React, { useEffect, useMemo, useState } from 'react';
import { ArrowPathIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';
import { Link, useNavigate } from 'react-router-dom';
import { Loader } from '../components/common/Loader';
import { authService } from '../services/authService';
import { getStoredToken, persistSession } from '../utils/authSession';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 30;

const messageClassNames = {
  success: 'border-emerald-200 bg-emerald-50 text-emerald-700',
  error: 'border-rose-200 bg-rose-50 text-rose-700',
};

const LoginPage = () => {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [step, setStep] = useState('email');
  const [message, setMessage] = useState({ type: '', text: '' });
  const [sendingOtp, setSendingOtp] = useState(false);
  const [verifyingOtp, setVerifyingOtp] = useState(false);
  const [resendingOtp, setResendingOtp] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(0);

  useEffect(() => {
    const token = getStoredToken();
    if (token) {
      navigate('/dashboard', { replace: true });
    }
  }, [navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = window.setTimeout(() => setSecondsLeft((current) => current - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const otpValue = useMemo(() => otp.join(''), [otp]);

  const handleSendOtp = async (event) => {
    event.preventDefault();

    if (!email.trim()) {
      setMessage({ type: 'error', text: 'Please enter your email address first.' });
      return;
    }

    try {
      setSendingOtp(true);
      setMessage({ type: '', text: '' });
      setOtp(Array(OTP_LENGTH).fill(''));
      await authService.sendOtp(email.trim());
      setStep('otp');
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: 'success', text: 'OTP sent successfully. Check your email for the 6-digit code.' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'We could not send your OTP right now.' });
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
      document.getElementById(`login-otp-${index + 1}`)?.focus();
    }
  };

  const handleVerifyOtp = async (event) => {
    event.preventDefault();

    if (otpValue.length !== OTP_LENGTH) {
      setMessage({ type: 'error', text: 'Enter the full 6-digit OTP to continue.' });
      return;
    }

    try {
      setVerifyingOtp(true);
      setMessage({ type: '', text: '' });
      const response = await authService.verifyOtpLogin(email.trim(), otpValue);
      if (!response?.token) {
        throw new Error('Login succeeded but no JWT token was returned.');
      }
      persistSession(response.token, response.user);
      setMessage({ type: 'success', text: 'Logged in successfully. Redirecting to your dashboard...' });
      window.localStorage.setItem('token', response.token);
      navigate('/dashboard', { replace: true });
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
      await authService.resendOtp(email.trim());
      setSecondsLeft(RESEND_SECONDS);
      setMessage({ type: 'success', text: 'A fresh OTP has been sent to your email.' });
    } catch (error) {
      setMessage({ type: 'error', text: error.message || 'Unable to resend OTP right now.' });
    } finally {
      setResendingOtp(false);
    }
  };

  return (
    <div className="min-h-screen bg-[linear-gradient(180deg,_#f8fafc_0%,_#e0f2fe_48%,_#f8fafc_100%)] px-4 py-10">
      <div className="mx-auto flex min-h-[calc(100vh-5rem)] max-w-5xl items-center justify-center">
        <div className="grid w-full max-w-4xl gap-0 overflow-hidden rounded-[36px] border border-slate-200 bg-white shadow-[0_30px_90px_-40px_rgba(15,23,42,0.35)] xl:grid-cols-[1.05fr_0.95fr]">
          <section className="bg-[linear-gradient(160deg,_#082f49_0%,_#0f172a_58%,_#111827_100%)] px-8 py-10 text-white">
            <p className="text-xs font-semibold uppercase tracking-[0.32em] text-cyan-200">OTP Login</p>
            <h1 className="mt-6 text-4xl font-semibold tracking-tight">Clean email sign-in for your dashboard.</h1>
            <p className="mt-5 text-sm leading-7 text-slate-300">
              Enter your email, request an OTP, verify it, and continue straight into the app without a password.
            </p>
            <div className="mt-10 space-y-4">
              <div className="rounded-[24px] border border-white/10 bg-white/5 p-5">
                <p className="text-sm font-semibold text-white">Step 1</p>
                <p className="mt-2 text-sm leading-6 text-slate-300">Type your email and send the one-time password.</p>
              </div>
              <div className="rounded-[24px] border border-cyan-400/20 bg-cyan-400/10 p-5">
                <p className="text-sm font-semibold text-white">Step 2</p>
                <p className="mt-2 text-sm leading-6 text-slate-200">Enter the OTP, save the JWT locally, and redirect to the dashboard.</p>
              </div>
            </div>
          </section>

          <section className="flex items-center px-6 py-8 sm:px-8">
            <div className="w-full rounded-[28px] border border-slate-200 bg-white p-8">
              <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">{step === 'email' ? 'Step 1' : 'Step 2'}</p>
              <h2 className="mt-3 text-3xl font-semibold tracking-tight text-slate-950">{step === 'email' ? 'Send OTP' : 'Verify OTP'}</h2>
              <p className="mt-3 text-sm leading-6 text-slate-500">
                {step === 'email' ? 'Enter your email to receive your OTP.' : `Enter the 6-digit code sent to ${email}.`}
              </p>

              {message.text ? <div className={`mt-6 rounded-2xl border px-4 py-3 text-sm ${messageClassNames[message.type]}`}>{message.text}</div> : null}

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
                    disabled={sendingOtp || !email.trim()}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-cyan-600 px-4 py-3 text-sm font-semibold text-white transition hover:bg-cyan-500 disabled:cursor-not-allowed disabled:opacity-60"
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
                        id={`login-otp-${index}`}
                        type="text"
                        inputMode="numeric"
                        maxLength={1}
                        value={digit}
                        onChange={(event) => handleOtpChange(index, event.target.value)}
                        className="h-14 w-12 rounded-2xl border border-slate-200 bg-slate-50 text-center text-xl font-semibold text-slate-900 outline-none transition focus:border-cyan-400 focus:bg-white focus:ring-4 focus:ring-cyan-100"
                      />
                    ))}
                  </div>
                  <button
                    type="submit"
                    disabled={verifyingOtp || otpValue.length !== OTP_LENGTH}
                    className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-slate-950 px-4 py-3 text-sm font-semibold text-white transition hover:bg-slate-800 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {verifyingOtp ? <Loader size="sm" /> : <><ShieldCheckIcon className="h-4 w-4" /> Verify OTP</>}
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
                  <button
                    type="button"
                    onClick={() => {
                      setStep('email');
                      setOtp(Array(OTP_LENGTH).fill(''));
                      setMessage({ type: '', text: '' });
                    }}
                    className="w-full text-sm font-medium text-slate-500 transition hover:text-slate-900"
                  >
                    Change email
                  </button>
                </form>
              )}

              <p className="mt-6 text-sm text-slate-500">
                Need an account?{' '}
                <Link to="/register" className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4">
                  Register
                </Link>
              </p>
            </div>
          </section>
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
