"use client"

import { useState } from "react";

export default function RegisterPage() {
    const [formData, setFormData] = useState({
        name: "",
        email: "",
        role: "STUDENT"
    });

    const [otp, setOtp] = useState("")
    const [step, setStep] = useState(1)
    const [message, setMessage] = useState("")
    const [error, setError] = useState("")
    const [loading, setLoading] = useState(false)

    const handleChange = (e) => {
        setFormData({ ...formData, [e.target.name]: e.target.value })
    }

    const handleRegisterSubmit = async (e) => {
        e.preventDefault();
        setLoading(true);
        setMessage("")
        setError("")

        try {
            const res = await fetch("/api/auth/register", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formData),
            })

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Failed to register")

            setMessage(data.message);
            setStep(2);

        } catch (error) {
            setError(error.message);
        } finally {
            setLoading(false);
        }
    }

    const handleOtpSubmit = async (e) => {
        e.preventDefault();
        setLoading(true)
        setMessage("")
        setError("")

        try {
            const res = await fetch("/api/auth/verify-otp", {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ ...formData, otp })
            })

            const data = await res.json();

            if (!res.ok) throw new Error(data.error || "Invalid OTP")

            setMessage(data.message);
            setStep(3);

        } catch (error) {
            setError(error.message)

        } finally {
            setLoading(false);
        }

    }

    return (
        <main className="min-h-screen bg-gray-900 textwhite flex flex-col items-center justify-center p-6">
            <div className="bg-gray-800 p-8 rounded-xl shadow-xl w-full max-w-md border border-gray-700">
                <h2 className="text-2xl font-bold mb-2"></h2>
                <h1 className="text-2xl font-bold mb-2 text-center text-indigo-400">
                    AI-LMS Portal
                </h1>
                {step === 1 && (
                    <>
                        <p className="text-gray-400 text-sm text-center mb-6">Create your account to get started</p>
                        <form onSubmit={handleRegisterSubmit} className="space-y-4">
                            <div>
                                <label className=" block text-sm font-medium text-gray-300 mb-1">Full Name</label>
                                <input
                                    type="text"
                                    name="name"
                                    value={formData.name}
                                    onChange={handleChange}
                                    placeholder="Sahan Rashmika"
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-indigo-500 text-white"
                                    required
                                />
                            </div>
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Email Address</label>
                                <input
                                    type="email"
                                    name="email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    placeholder="sahan@gmail.com"
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-indigo-500 text-white"
                                    required
                                />
                            </div>

                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-1">Select Role</label>
                                <select
                                    name="role"
                                    value={formData.role}
                                    onChange={handleChange}
                                    className="w-full px-4 py-2 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-indigo-500 text-white"
                                >
                                    <option value="STUDENT">Student</option>
                                    <option value="INSTRUCTOR">Instructor (Teacher)</option>
                                </select>
                            </div>

                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-indigo-600 hover:bg-indigo-500 transition py-2.5 rounded-lg font-medium disabled:opacity-50"
                            >
                                {loading ? "Sending OTP..." : "Send Verification Code"}
                            </button>


                        </form>
                    </>
                )}

                {step === 2 && (
                    <>
                        <p className="text-center text-sm text-gray-400 mb-6">
                            We sent a 6-digit OTP code to <br />
                            <span className="text-indigo-300 font-semibold">{formData.email}</span>
                        </p>
                        <form onSubmit={handleOtpSubmit} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-gray-300 mb-2 text-center">Enter OTP code</label>
                                <input
                                    type="text"
                                    name="otp"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value)}
                                    maxLength={6}
                                    placeholder="123456"
                                    className="w-full text-center tracking-[1em] font-bold text-xl px-4 py-3 rounded-lg bg-gray-700 border border-gray-600 focus:outline-none focus:border-indigo-500 text-white"
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading}
                                className="w-full bg-green-600 hover:bg-green-500 transition py-2.5 rounded-lg font-medium disabled:opacity-50"
                            >
                                {loading ? "Verifying..." : "Verify & Create Account"}
                            </button>

                            <button
                                type="button"
                                onClick={() => setStep(1)}
                                className="w-full text-sm text-gray-400 hover:text-white transition text-center mt-2 underline"
                            >
                                Go Back
                            </button>
                        </form>
                    </>
                )}
                {step === 3 && (
                    <div className="text-center py-6 space-y-4">
                        <div className="text-5xl">🎉</div>
                        <h2 className="text-xl font-bold text-green-400">Account Created!</h2>
                        <p className="text-gray-300 text-sm">
                            Hi <span className="font-semibold text-white">{formData.name}</span>, your email has been successfully verified. Welcome to the LMS!
                        </p>
                        <button
                            onClick={() => setStep(1)}
                            className="mt-4 bg-indigo-600 hover:bg-indigo-500 px-6 py-2 rounded-lg text-sm font-medium"
                        >
                            Create Another Account
                        </button>
                    </div>
                )}

                {message && step !== 3 && (
                    <div className="mt-4 p-3 bg-green-900/50 border border-green-500 text-green-300 text-sm rounded-lg text-center">
                        {message}
                    </div>
                )}
                {error && (
                    <div className="mt-4 p-3 bg-red-900/50 border border-red-500 text-red-300 text-sm rounded-lg text-center">
                        {error}
                    </div>
                )}

            </div>

        </main>
    )


}