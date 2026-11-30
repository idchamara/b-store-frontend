
import { useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";
import toast from "react-hot-toast";
import {
    MdOutlineEmail,
    MdArrowBack,
    MdLockReset,
    MdMarkEmailRead
} from "react-icons/md";
import { WiSnow } from "react-icons/wi";

export default function ForgetPassword() {

    const [email, setEmail] = useState("");
    const [loading, setLoading] = useState(false);
    const [emailSent, setEmailSent] = useState(false);
    const [otp, setOtp] = useState("");
    const [newPassword, setNewPassword] = useState("");
    const [confirmPassword, setConfirmPassword] = useState("");
    const [resetLoading, setResetLoading] = useState(false);

    async function sendEmail(e) {
        e.preventDefault();

        if (!email.trim()) {
            toast.error("Please enter your email address");
            return;
        }

        try {
            setLoading(true);

            // Connect this endpoint to your backend
            await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/user/send-mail`,
                { email: email.trim() }
            );

            setEmailSent(true);
            toast.success("Email sent successfully!");

        } catch (error) {
            toast.error(
                error.response?.data?.message ||
                "Unable to process your request. Please try again."
            );
        } finally {
            setLoading(false);
        }
    }

    async function changePassword(e) {
        e.preventDefault();
        if ( newPassword !== confirmPassword) {
            toast.error("Password do not match");
            return;
        }
        try{
            setLoading(true);
            await axios.post(
                `${import.meta.env.VITE_BACKEND_URL}/api/user/change-password`, {
                    email: email.trim(),
                    otp: otp.trim(),
                    password: newPassword.trim()
                }
            );
            toast.success("Password changed successfully")
            window.location.href = "/login";

        } catch(e){
            console.log(e);
            toast.error(e.response?.data?.message ||"Something went wrong")
            window.location.reload();

        } finally {
            setLoading(false);
        }
    }

    return (
        <div className="min-h-screen w-full flex items-center
            justify-center bg-[#080404] relative overflow-hidden px-4 py-10">

            {/* Background Effects */}
            <div className="absolute w-[350px] h-[350px]
                bg-red-700/10 blur-[120px] rounded-full
                -top-20 -left-20" />

            <div className="absolute w-[350px] h-[350px]
                bg-red-900/10 blur-[120px] rounded-full
                -bottom-20 -right-20" />

            {/* Main Container */}
            <div className="relative z-10 w-full max-w-[450px]
                p-7 sm:p-10 rounded-3xl
                bg-white/[0.04] backdrop-blur-2xl
                border border-red-900/30
                shadow-[0_0_60px_rgba(220,38,38,0.08)]">

                {/* Logo */}
                <Link to="/"
                    className="block text-center text-3xl
                    font-black tracking-[4px] text-white mb-10">
                    B<span className="text-red-600">.</span>STORE
                </Link>

                {emailSent ? (

                    /* OTP Verification & Password Reset */

                    <div className="text-center">

                        {/* Icon */}
                        <div className="w-20 h-20 mx-auto mb-6
                            rounded-2xl bg-green-500/10
                            border border-green-500/20
                            flex items-center justify-center">
                            
                            <MdMarkEmailRead
                                className="text-green-400"
                                size={42}
                            />
                        </div>

                        <h1 className="text-2xl font-bold text-white mb-3">
                            Verify & Reset Password
                        </h1>

                        <p className="text-gray-400 text-sm leading-6 mb-2">
                            We have sent an OTP code to your email address.
                        </p>

                        <p className="text-red-400 font-semibold mb-7 break-all">
                            {email}
                        </p>

                        <form className="text-left" onSubmit={changePassword}>

                            {/* OTP */}
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                OTP Verification Code
                            </label>

                            <input
                                type="text"
                                placeholder="Enter 6-digit OTP"
                                value={otp}
                                onChange={(e) => setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))}
                                maxLength={6}
                                required
                                className="w-full px-4 py-3 mb-5
                                bg-black/40 border border-white/10
                                rounded-xl text-white text-center
                                tracking-[8px] text-lg font-bold
                                placeholder:text-gray-600 placeholder:tracking-normal
                                outline-none focus:border-red-600
                                focus:ring-2 focus:ring-red-600/10
                                transition-all duration-300"
                            />

                            {/* New Password */}
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                New Password
                            </label>

                            <input
                                type="password"
                                placeholder="Enter new password"
                                value={newPassword}
                                onChange={(e) => setNewPassword(e.target.value)}
                                required
                                minLength={8}
                                className="w-full px-4 py-3 mb-5
                                bg-black/40 border border-white/10
                                rounded-xl text-white text-sm
                                placeholder:text-gray-600
                                outline-none focus:border-red-600
                                focus:ring-2 focus:ring-red-600/10
                                transition-all duration-300"
                            />

                            {/* Confirm Password */}
                            <label className="block text-sm font-semibold text-gray-300 mb-2">
                                Confirm New Password
                            </label>

                            <input
                                type="password"
                                placeholder="Confirm your new password"
                                value={confirmPassword}
                                onChange={(e) => setConfirmPassword(e.target.value)}
                                required
                                minLength={8}
                                className="w-full px-4 py-3 mb-7
                                bg-black/40 border border-white/10
                                rounded-xl text-white text-sm
                                placeholder:text-gray-600
                                outline-none focus:border-red-600
                                focus:ring-2 focus:ring-red-600/10
                                transition-all duration-300"
                            />

                            {/* Submit Button */}
                            <button
                                type="submit"
                                disabled={resetLoading}
                                className="w-full py-3.5 rounded-xl
                                bg-gradient-to-r from-red-800 to-red-600
                                hover:from-red-700 hover:to-red-500
                                text-white font-bold text-sm
                                shadow-[0_0_20px_rgba(220,38,38,0.2)]
                                transition-all duration-300
                                disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {resetLoading ? "Resetting Password..." : "Reset Password"}
                            </button>

                        </form>

                        {/* Back to Login */}
                        <div className="mt-7">
                            <Link
                                to="/login"
                                className="inline-flex items-center gap-2
                                text-sm text-gray-400
                                hover:text-red-400 transition"
                            >
                                <MdArrowBack size={18} />
                                Back to Login
                            </Link>
                        </div>

                    </div>


                ) : (

                    /* Forgot Password Form */
                    <>
                        <div className="text-center mb-8">

                            <div className="w-16 h-16 mx-auto mb-5
                                rounded-2xl bg-red-600/10
                                border border-red-600/20
                                flex items-center justify-center">
                                <MdLockReset
                                    className="text-red-500"
                                    size={35}
                                />
                            </div>

                            <h1 className="text-2xl sm:text-3xl
                                font-bold text-white mb-3">
                                Forgot Password?
                            </h1>

                            <p className="text-sm text-gray-400 leading-6">
                                No worries! Enter your registered email
                                address and we'll send the OTP code for reset your password.
                            </p>

                        </div>

                        <form onSubmit={sendEmail}>

                            {/* Email */}
                            <label className="block text-sm
                                font-semibold text-gray-300 mb-2">
                                Email Address
                            </label>

                            <div className="relative mb-7">

                                <MdOutlineEmail
                                    className="absolute left-4 top-1/2
                                    -translate-y-1/2 text-red-500"
                                    size={21}
                                />

                                <input
                                    type="email"
                                    placeholder="Enter your email address"
                                    value={email}
                                    onChange={(e) => setEmail(e.target.value)}
                                    required
                                    className="w-full h-13 pl-12 pr-4 py-3
                                    bg-black/40 border border-white/10
                                    rounded-xl text-white text-sm
                                    placeholder:text-gray-600
                                    outline-none
                                    focus:border-red-600
                                    focus:ring-2 focus:ring-red-600/10
                                    transition-all duration-300"
                                />

                            </div>

                            {/* Submit */}
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full py-3.5 rounded-xl
                                bg-gradient-to-r from-red-800 to-red-600
                                hover:from-red-700 hover:to-red-500
                                text-white font-bold text-sm
                                shadow-[0_0_20px_rgba(220,38,38,0.2)]
                                hover:shadow-[0_0_25px_rgba(220,38,38,0.4)]
                                transition-all duration-300
                                disabled:opacity-50 disabled:cursor-not-allowed cursor-pointer"
                            >
                                {loading ? "Sending..." : "Send the OTP"}
                            </button>

                        </form>

                        {/* Back to Login */}
                        <div className="mt-8 text-center">

                            <Link to="/login"
                                className="inline-flex items-center gap-2
                                text-sm text-gray-400
                                hover:text-red-400 transition">
                                <MdArrowBack size={18} />
                                Back to Login
                            </Link>

                        </div>
                    </>
                )}

                {/* Footer */}
                <div className="mt-10 pt-5 border-t border-white/10 text-center">
                    <p className="text-[11px] text-gray-600 tracking-wider">
                        © {new Date().getFullYear()} B.STORE. ALL RIGHTS RESERVED.
                    </p>
                </div>

            </div>
        </div>
    );
}
