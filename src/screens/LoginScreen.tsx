import { motion } from 'framer-motion';
import { LockKeyhole, Mail } from 'lucide-react';
import { useAppStore } from '../store/appStore';

export function LoginScreen() {
  const authForm = useAppStore((state) => state.authForm);
  const setAuthForm = useAppStore((state) => state.setAuthForm);
  const loginDemo = useAppStore((state) => state.loginDemo);

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="mx-auto flex min-h-screen w-full max-w-md flex-col justify-center px-6 py-10">
      <motion.div initial={{ opacity: 0, y: -18 }} animate={{ opacity: 1, y: 0 }} className="mb-8 text-center">
        <div className="mx-auto mb-4 flex size-16 items-center justify-center rounded-[28px] bg-ink text-2xl font-bold text-white">L</div>
        <h1 className="text-3xl font-semibold tracking-tight text-slate-900">Logotec Agent App</h1>
        <p className="mt-2 text-sm text-slate-500">Pannello operativo rete vendita Logotec</p>
      </motion.div>

      <motion.div initial={{ opacity: 0, y: 28 }} animate={{ opacity: 1, y: 0 }} className="surface p-5">
        <div className="space-y-4">
          <label className="block">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Email</div>
            <div className="relative">
              <Mail className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input className="field pl-11" value={authForm.email} onChange={(event) => setAuthForm({ email: event.target.value })} />
            </div>
          </label>
          <label className="block">
            <div className="mb-2 text-xs font-semibold uppercase tracking-[0.16em] text-slate-500">Password</div>
            <div className="relative">
              <LockKeyhole className="pointer-events-none absolute left-4 top-1/2 size-4 -translate-y-1/2 text-slate-400" />
              <input type="password" className="field pl-11" value={authForm.password} onChange={(event) => setAuthForm({ password: event.target.value })} />
            </div>
          </label>
          <label className="flex items-center gap-3 text-sm text-slate-600">
            <input type="checkbox" checked={authForm.rememberMe} onChange={(event) => setAuthForm({ rememberMe: event.target.checked })} className="size-4 rounded border-border" />
            Ricordami su questo dispositivo
          </label>
          <div className="grid gap-3 pt-2">
            <button type="button" onClick={loginDemo} className="btn-primary">Accedi</button>
            <button type="button" onClick={loginDemo} className="btn-secondary">Accesso demo</button>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
}
