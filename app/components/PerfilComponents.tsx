import { Dispatch, useState } from "react";
import CloseForm from "@/app/components/CloseForm";
import { globalStyles_form } from "@/app/components/GlobalStyles";
import { TUser } from "../models/TUser";
import EyePass from "./login/EyePass";

type Props = {
    user: TUser | any
    setUserUpdate: Dispatch<TUser | any>
    userUpdate: TUser | any
    msg: string
    updateUser: () => Promise<void>
}

export default function PerfilComponents({
    user,
    setUserUpdate,
    userUpdate,
    msg,
    updateUser }: Props
) {

    const [closeForm, setCloseForm] = useState(false)
    const [showPassword, setShowPassword] = useState(false);

    return (
        <>
            <main className={`${globalStyles_form}`} >
                <h1 className="text-2xl font-bold">Perfil do Usuário</h1>
                <div className="my-8 h-px bg-gray-800 from-transparent via-zinc-500 to-transparent" />
                {user && (
                    <div className="bg-zinc-900 border border-zinc-700 rounded-2xl p-6 shadow-xl max-w-xl mx-auto">
                        <div className="flex items-center gap-4 mb-6">
                            <div className="w-16 h-16 rounded-full bg-blue-600 flex items-center justify-center text-2xl font-bold text-white">
                                {user?.login?.charAt(0)?.toUpperCase()}
                            </div>

                            <div>
                                <h2 className="text-xl font-bold text-white">
                                    {user?.login}
                                </h2>
                                <p className="text-zinc-400 text-sm">
                                    Usuário do Sistema
                                </p>
                            </div>
                        </div>

                        <div className="space-y-3 text-sm">
                            <div className="flex justify-between border-b border-zinc-700 pb-2">
                                <span className="text-zinc-400">ID</span>
                                <span className="font-semibold text-white">
                                    {String(user?.id).padStart(4, "0")}
                                </span>
                            </div>

                            <div className="flex justify-between border-b border-zinc-700 pb-2">
                                <span className="text-zinc-400">Login</span>
                                <span className="font-semibold text-white">
                                    {user?.login}
                                </span>
                            </div>

                            <div className="flex justify-between border-b border-zinc-700 pb-2">
                                <span className="text-zinc-400">Email</span>
                                <span className="font-semibold text-white">
                                    {user?.login}
                                </span>
                            </div>

                            <div className="flex justify-between items-center">
                                <span className="text-zinc-400">Perfis</span>

                                <div className="flex flex-wrap gap-2">
                                    {user?.role?.map((role: string) => (
                                        <span
                                            key={role}
                                            className="px-2 py-1 text-xs font-semibold bg-blue-600/20 text-blue-400 rounded-full"
                                        >
                                            {role}
                                        </span>
                                    ))}
                                </div>
                            </div>
                        </div>

                        <div className="pt-6 flex gap-3">
                            <button
                                className="flex-1 cursor-pointer bg-blue-600 hover:bg-blue-700 transition rounded-lg py-2 font-semibold"
                                onClick={() => setCloseForm(prev => !prev)}
                            >
                                ✏️ Editar
                            </button>

                            <button
                                className="flex-1 cursor-pointer bg-red-600 hover:bg-red-700 transition rounded-lg py-2 font-semibold"
                                onClick={() => { window.location.replace('/dashboard') }}
                            >
                                🚪 Sair
                            </button>
                        </div>

                    </div>)}
            </main>
            {/* Modal Update User */}
            {closeForm && <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 mt-12">
                {/* Modal */}
                <div className="relative w-full max-w-2xl bg-zinc-900 text-gray-200 rounded-xl p-5 shadow-2xl border border-zinc-700">

                    <CloseForm setCloseForm={() => setCloseForm((prev => !prev))} />

                    <div className="space-y-5 text-sm">

                        {/* Dados do usuário */}
                        <div className="space-y-3">
                            <h3 className="text-white font-semibold text-base">
                                Dados da conta
                            </h3>

                            {[
                                { label: "ID", value: String(user?.id ?? "").padStart(4, "0") },
                                { label: "Login", value: user?.login },
                                { label: "Email", value: user?.login }
                            ].map((item) => (
                                <div
                                    key={item.label}
                                    className="flex justify-between gap-3 border-b border-zinc-700 pb-2"
                                >
                                    <span className="text-zinc-400">{item.label}</span>
                                    <span className="font-semibold text-white break-all text-right">
                                        {item.value || "-"}
                                    </span>
                                </div>
                            ))}
                        </div>

                        {/* Alteração de senha */}
                        <div className="space-y-4">
                            <h3 className="text-white font-semibold text-base">
                                Alterar senha
                            </h3>

                            {/* Nova senha */}
                            <div className="space-y-2">
                                <label className="text-zinc-400 block">
                                    Digite a nova senha
                                </label>

                                <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-lg px-3">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="w-full bg-transparent text-white py-3 outline-none"
                                        placeholder="Digite a nova senha"
                                        value={userUpdate.password ?? ""}
                                        onChange={(e) => setUserUpdate({
                                            ...userUpdate,
                                            password: e.target.value
                                        })}
                                    />
                                    <div className="flex-1 absolute right-4 top-69">
                                        <EyePass
                                            setShowPassword={setShowPassword}
                                            showPassword={showPassword}
                                        /></div>
                                </div>
                            </div>

                            {/* Confirmar senha */}
                            <div className="space-y-2">
                                <label className="text-zinc-400 block">
                                    Confirme a nova senha
                                </label>

                                <div className="flex items-center gap-2 bg-zinc-800 border border-zinc-700 rounded-lg px-3">
                                    <input
                                        type={showPassword ? "text" : "password"}
                                        className="w-full bg-transparent text-white py-3 outline-none"
                                        placeholder="Confirme a nova senha"
                                        value={userUpdate.pass_repeat ?? ""}
                                        onChange={(e) => setUserUpdate({
                                            ...userUpdate,
                                            pass_repeat: e.target.value
                                        })}
                                    />
                                    <div className="flex-1 absolute right-4 top-91">
                                    <EyePass
                                        setShowPassword={setShowPassword}
                                        showPassword={showPassword}
                                    /></div>
                            </div>
                        </div>
                    </div>

                    {/* Mensagem */}
                    {msg && (
                        <div className="text-sm text-center text-amber-400">
                            {msg}
                        </div>
                    )}

                    {/* Botão */}
                    <button
                        type="button"
                        className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg transition cursor-pointer"
                        onClick={() => updateUser()}
                    >
                        Atualizar dados
                    </button>

                </div>

            </div>
            </div >}
        </>
    )
}