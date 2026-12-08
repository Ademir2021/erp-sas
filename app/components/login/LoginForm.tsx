import { TLogin } from "@/app/models/TUser";
import Link from "next/link";
import {
  globalStyles_login_btn,
  globalStyles_login_div,
  globalStyles_login_div_hight,
  globalStyles_login_div_left,
  globalStyles_login_input,
  globalStyles_login_main,
} from "../GlobalStyles";
import LogoCompany from "../LogoCompany";
import { useState } from "react";

type Props = {
  children: TLogin;
  handleLogin: any;
  handleChange: any;
  error: string;
  msg: string;
  recoverUser: Function | any
};

export default function LoginForm({
  children,
  handleLogin,
  handleChange,
  error,
  msg,
  recoverUser
}: Props) {

  const [showRecover, setShowRecover] = useState(false)

  return (
    <div className={`${globalStyles_login_div}`}>
      <main className={`${globalStyles_login_main}`}>
        {/* Lateral Esquerdo*/}
        <div className={`${globalStyles_login_div_left}`}>
          <div className="bg-transparent mb-3">
            <LogoCompany />
          </div>
          <p className="font-normal  text-lg ml-12">Entre com sua Conta!</p>
          <span className="flex-1 px-1 text-center text-gray-400 text-sm sm:text-base md:text-lg lg:text-xl">
            Gerencie a gestão de sua Empresa com a segurança que só o ERP-SAS te
            oferece.
          </span>
        </div>
        <div className={`${globalStyles_login_div_hight}`}>
          <p className="flex justify-center text-gray-300 font-bold text-2xl p-1 mb-6">
            {!showRecover ? "Sign in." : "Recuperar Conta"}
          </p>
          <form onSubmit={handleLogin} className="space-y-4 ">
            <input
              type="email"
              name="login"
              placeholder="Email"
              value={children.login}
              required
              onChange={handleChange}
              className={`${globalStyles_login_input}`}
            />
            {!showRecover ? <input
              type="password"
              name="password"
              placeholder="Senha"
              value={children.password}
              required
              onChange={handleChange}
              className={`${globalStyles_login_input}`}
            /> : <div className="bg-blue-500/10 border border-blue-500/20 rounded-lg p-3 mb-4">
              <p className="text-sm text-blue-300 leading-relaxed flex items-start gap-2">
                <span className="text-lg">ℹ️</span>
                <span>
                  Informe seu endereço de e-mail para receber as instruções
                  de recuperação de senha.
                </span>
              </p>
            </div>}
            {(error || msg) && (
              <p
                className={`text-sm text-center
                ${error ? "text-red-600" : "text-blue-700"}`}
              >
                {error || msg}
              </p>
            )}
            {error && <p 
            className="text-sm text-center text-blue-700"
            >{msg}</p>}
            {!showRecover && <button type="submit" className={`${globalStyles_login_btn}`}>
              Entrar
            </button>}
          </form>

          <div className="flex flex-col gap-4 mt-5">

            {/* Recuperar senha */}
            {showRecover && <button
              className={`${globalStyles_login_btn} w-full transition-all duration-300 hover:brightness-110`}
              onClick={recoverUser}
            >
              Recuperar senha
            </button>}

            {/* Esqueceu a senha / Login */}
            <button
              onClick={() => setShowRecover(prev => !prev)}
              className="flex items-center justify-center gap-2 text-sm text-blue-400 hover:text-blue-300 transition-colors cursor-pointer"
            >
              {!showRecover ? "Esqueceu a senha?" : "Voltar para login"}
            </button>

            {/* Cadastro */}
            <div className="flex items-center justify-center gap-1 text-sm">
              <span className="text-gray-400">Não possui uma conta?</span>

              <Link
                className="text-blue-400 font-medium hover:text-blue-300 hover:underline transition-all"
                href="/register"
              >
                Registrar-se
              </Link>
            </div>

          </div>
          {/* <div className="min-h-screenxx flex items-center justify-center p-3">
                    <button
                        onClick={() => signIn("github", { callbackUrl: '/dashboard' })}
                        className="bg-black text-white px-6 py-3 rounded-lg cursor-pointer"
                    >Entrar com GitHub</button>
                </div> */}
          {/* <div className="min-h-screenxx flex items-center justify-center p-3">
                    <button
                        onClick={() => signIn("google", { callbackUrl: '/dashboard' })}
                        className="bg-black text-white px-6 py-3 rounded-lg cursor-pointer"
                    >Entrar com google</button>
                </div> */}
          <p className="text-end mt-4">
            <Link href="/">Sair</Link>
          </p>
        </div>
      </main>
    </div>
  );
}
