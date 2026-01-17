import React from "react";

const Register = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="w-full max-w-md p-8 border border-neutral-700 rounded-xl">
        <h2 className="text-3xl text-center mb-6">Create Account</h2>

        <form className="space-y-5">
          <input
            type="text"
            placeholder="Full Name"
            className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-md"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-md"
          />

          <input
            type="password"
            placeholder="Password"
            className="w-full p-3 bg-neutral-900 border border-neutral-700 rounded-md"
          />

          <button className="w-full py-3 bg-orange-600 rounded-md hover:bg-orange-700 transition">
            Create Account
          </button>
        </form>
      </div>
    </div>
  );
};

export default Register;
