import { AnimatePresence, motion } from 'framer-motion';
import { useAppStore } from '../store/appStore';

export function ToastViewport() {
  const toasts = useAppStore((state) => state.ui.toasts);
  return (
    <div className="pointer-events-none fixed inset-x-0 top-4 z-50 mx-auto flex w-full max-w-md flex-col gap-2 px-4">
      <AnimatePresence>
        {toasts.map((toast) => (
          <motion.div
            key={toast.id}
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            className="rounded-2xl border border-border bg-white/95 p-3 shadow-lift backdrop-blur"
          >
            <div className="text-sm font-semibold text-slate-900">{toast.title}</div>
            <div className="mt-1 text-xs text-slate-500">{toast.description}</div>
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
