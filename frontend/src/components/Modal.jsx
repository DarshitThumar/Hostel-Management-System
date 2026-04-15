import { useEffect } from "react";

export default function Modal({ open, title, children, onClose, size = "md", variant = "default" }) {
  useEffect(() => {
    if (!open) return;
    function onKeyDown(e) {
      if (e.key === "Escape") onClose?.();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  if (!open) return null;

  const sizeClasses = {
    sm: "max-w-md",
    md: "max-w-lg",
    lg: "max-w-2xl",
    xl: "max-w-4xl",
    full: "max-w-6xl"
  };

  const variantClasses = {
    default: "bg-white/95 dark:bg-slate-900/95 border-white/20 dark:border-slate-700/50",
    success: "bg-linear-to-br from-emerald-50 to-green-50 dark:from-emerald-950/30 dark:to-green-950/30 border-emerald-200/50 dark:border-emerald-800/50",
    warning: "bg-linear-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/30 border-amber-200/50 dark:border-amber-800/50",
    error: "bg-linear-to-br from-red-50 to-rose-50 dark:from-red-950/30 dark:to-rose-950/30 border-red-200/50 dark:border-red-800/50"
  };

  return (
    <div className="fixed inset-0 z-50 animate-fade-in">
      {/* Enhanced Backdrop */}
      <div className="absolute inset-0 bg-linear-to-br from-slate-900/80 via-slate-900/60 to-slate-900/80 backdrop-blur-md transition-all duration-300">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_50%,rgba(120,119,198,0.1),rgba(255,255,255,0))]"></div>
      </div>

      {/* Modal */}
      <div className={`relative mx-auto mt-16 w-[95%] ${sizeClasses[size]} animate-bounce-in`}>
        <div className={`glass rounded-3xl border ${variantClasses[variant]} p-8 shadow-2xl backdrop-blur-2xl`}>
          {/* Enhanced Header */}
          <div className="flex items-center justify-between gap-4 border-b border-slate-200/60 pb-6 dark:border-slate-700/60">
            <div className="flex items-center gap-4">
              <div className={`flex h-12 w-12 items-center justify-center rounded-2xl ${
                variant === 'success' ? 'bg-linear-to-br from-emerald-500 to-green-600' :
                variant === 'warning' ? 'bg-linear-to-br from-amber-500 to-orange-600' :
                variant === 'error' ? 'bg-linear-to-br from-red-500 to-rose-600' :
                'bg-linear-to-br from-blue-500 to-purple-600'
              } text-white shadow-lg`}>
                {variant === 'success' ? '✅' :
                 variant === 'warning' ? '⚠️' :
                 variant === 'error' ? '❌' :
                 '📋'}
              </div>
              <div>
                <div className="text-xl font-bold text-slate-900 dark:text-white">
                  {title}
                </div>
                <div className="text-sm text-slate-600 dark:text-slate-300">
                  {variant === 'success' ? 'Operation completed successfully' :
                   variant === 'warning' ? 'Please review the information' :
                   variant === 'error' ? 'An error occurred' :
                   'Manage your data'}
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              className="group flex h-10 w-10 items-center justify-center rounded-xl text-slate-500 transition-all duration-200 hover:bg-slate-100 hover:text-slate-700 hover:scale-110 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-white"
            >
              <span className="text-lg transition-transform duration-200 group-hover:rotate-90">✕</span>
            </button>
          </div>

          {/* Enhanced Content */}
          <div className="mt-8 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-slate-300 scrollbar-track-transparent dark:scrollbar-thumb-slate-600">
            {children}
          </div>

          {/* Footer with subtle gradient */}
          <div className="mt-8 flex justify-end">
            <div className="absolute bottom-0 left-0 right-0 h-1 bg-linear-to-r from-blue-500 via-purple-500 to-indigo-500 rounded-b-3xl opacity-80"></div>
          </div>
        </div>
      </div>
    </div>
  );
}

