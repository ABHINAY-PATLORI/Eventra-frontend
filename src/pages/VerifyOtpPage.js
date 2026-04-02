import React, { useEffect, useMemo, useState } from 'react';
import { ArrowPathIcon, EnvelopeIcon } from '@heroicons/react/24/outline';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Button from '../components/common/Button';
import { useToast } from '../context/ToastContext';
import { authService } from '../services/authService';
import { LOCAL_STORAGE_KEYS, ROUTES } from '../utils/constants';

const OTP_LENGTH = 6;
const RESEND_SECONDS = 60;

const VerifyOtpPage = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { success, error } = useToast();
  const emailFromState = location.state?.email;
  const email = useMemo(
    () => emailFromState || sessionStorage.getItem(LOCAL_STORAGE_KEYS.PENDING_OTP_EMAIL) || '',
    [emailFromState]
  );
  const [otp, setOtp] = useState(Array(OTP_LENGTH).fill(''));
  const [submitting, setSubmitting] = useState(false);
  const [resending, setResending] = useState(false);
  const [secondsLeft, setSecondsLeft] = useState(RESEND_SECONDS);

  useEffect(() => {
    if (!email) {
      navigate(ROUTES.REGISTER, { replace: true });
    }
  }, [email, navigate]);

  useEffect(() => {
    if (secondsLeft <= 0) return undefined;
    const timer = window.setTimeout(() => setSecondsLeft((prev) => prev - 1), 1000);
    return () => window.clearTimeout(timer);
  }, [secondsLeft]);

  const handleOtpChange = (index, value) => {
    if (!/^\d?$/.test(value)) return;
    const nextOtp = [...otp];
    nextOtp[index] = value;
    setOtp(nextOtp);

    if (value && index < OTP_LENGTH - 1) {
      document.getElementById(`otp-${index + 1}`)?.focus();
    }
  };

  const handleKeyDown = (index, event) => {
    if (event.key === 'Backspace' && !otp[index] && index > 0) {
      document.getElementById(`otp-${index - 1}`)?.focus();
    }
  };

  const otpValue = otp.join('');
  const otpInvalid = otpValue.length !== OTP_LENGTH;

  const handleVerify = async (event) => {
    event.preventDefault();
    if (otpInvalid) {
      error('Enter the full 6-digit OTP.');
      return;
    }

    try {
      setSubmitting(true);
      await authService.verifyOtp(email, otpValue);
      sessionStorage.removeItem(LOCAL_STORAGE_KEYS.PENDING_OTP_EMAIL);
      success('Email verified successfully. You can sign in now.');
      navigate(ROUTES.LOGIN, { replace: true });
    } catch (err) {
      error(err.message || 'Invalid or expired OTP.');
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    try {
      setResending(true);
      await authService.resendOtp(email);
      setSecondsLeft(RESEND_SECONDS);
      success('A new OTP has been sent to your email.');
    } catch (err) {
      error(err.message || 'Unable to resend OTP.');
    } finally {
      setResending(false);
    }
  };

  return (
    <div className="min-h-screen bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.95),_rgba(30,41,59,0.75)_35%,_rgba(241,245,249,1)_36%,_rgba(248,250,252,1)_100%)] px-4 py-12">
      <div className="mx-auto flex min-h-[calc(100vh-6rem)] max-w-2xl items-center justify-center">
        <div className="w-full rounded-[36px] border border-white/60 bg-white/90 p-8 shadow-2xl backdrop-blur">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-900 text-white">
            <EnvelopeIcon className="h-7 w-7" />
          </div>
          <div className="mt-6 text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.28em] text-slate-500">Email verification</p>
            <h1 className="mt-3 text-3xl font-semibold text-slate-900">Enter your 6-digit OTP</h1>
            <p className="mt-3 text-sm leading-6 text-slate-500">
              We sent a verification code to <span className="font-semibold text-slate-900">{email}</span>.
            </p>
          </div>

          <form onSubmit={handleVerify} className="mt-8 space-y-6">
            <div className="flex justify-center gap-3 sm:gap-4">
              {otp.map((digit, index) => (
                <input
                  key={index}
                  id={`otp-${index}`}
                  type="text"
                  inputMode="numeric"
                  maxLength={1}
                  value={digit}
                  onChange={(event) => handleOtpChange(index, event.target.value)}
                  onKeyDown={(event) => handleKeyDown(index, event)}
                  className="h-14 w-12 rounded-2xl border border-slate-200 bg-white text-center text-xl font-semibold text-slate-900 shadow-sm outline-none transition focus:border-slate-400 focus:ring-4 focus:ring-slate-100 sm:h-16 sm:w-14"
                />
              ))}
            </div>

            <Button type="submit" fullWidth size="lg" disabled={submitting || otpInvalid}>
              {submitting ? 'Verifying...' : 'Verify OTP'}
            </Button>
          </form>

          <div className="mt-6 flex flex-col items-center gap-3 text-sm">
            <button
              type="button"
              onClick={handleResend}
              disabled={secondsLeft > 0 || resending}
              className="inline-flex items-center gap-2 rounded-full px-4 py-2 font-medium text-slate-700 transition hover:bg-slate-100 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <ArrowPathIcon className="h-4 w-4" />
              {resending ? 'Sending...' : 'Resend OTP'}
            </button>
            <p className="text-slate-500">
              {secondsLeft > 0 ? `Resend available in ${secondsLeft}s` : 'You can request a new OTP now.'}
            </p>
          </div>

          <p className="mt-6 text-center text-sm text-slate-500">
            Want to change your email?{' '}
            <Link to={ROUTES.REGISTER} className="font-semibold text-slate-900 underline decoration-slate-300 underline-offset-4">
              Go back
            </Link>
          </p>
        </div>
      </div>
    </div>
  );
};

export default VerifyOtpPage;
