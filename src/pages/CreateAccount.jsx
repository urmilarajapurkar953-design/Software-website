import React from "react";

const CreateAccount = () => {
  return (
    <div className="min-h-screen flex items-center justify-center px-4">
      <div className="max-w-md w-full p-8 border border-neutral-700 rounded-xl">
        <h1 className="text-3xl mb-6 text-center">Create Account</h1>

        <input
          type="text"
          placeholder="Name"
          className="w-full mb-4 p-3 rounded bg-neutral-900 border border-neutral-700"
        />

        <input
          type="email"
          placeholder="Email"
          className="w-full mb-4 p-3 rounded bg-neutral-900 border border-neutral-700"
        />

        <input
          type="password"
          placeholder="Password"
          className="w-full mb-6 p-3 rounded bg-neutral-900 border border-neutral-700"
        />

        <button className="w-full py-3 bg-linear-to-r from-orange-500 to-orange-800 rounded-md">
          Create Account
        </button>
      </div>
    </div>
  );
};

export default CreateAccount;
