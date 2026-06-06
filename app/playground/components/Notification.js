"use client";

export function Notification({ message, type }) {
  if (!message) {
    return null;
  }

  const isSuccess = type === "success";

  return (
    <div
      className={`fixed right-5 top-5 z-50 rounded-2xl px-5 py-4 text-sm font-bold shadow-lg ring-1 ${
        isSuccess
          ? "bg-emerald-500 text-white ring-emerald-600/20"
          : "bg-red-500 text-white ring-red-600/20"
      }`}
      role="status"
    >
      {message}
    </div>
  );
}
