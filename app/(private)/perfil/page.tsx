'use client'

import PerfilComponents from "@/app/components/PerfilComponents";
import { userAuth } from "@/app/lib/userAuth"
import { TUser, UserRole } from "@/app/models/TUser";
import { useRouter } from 'next/navigation';
import { useState } from "react";

export default function Perfil() {

    const { user } = userAuth() as any;
    const router = useRouter()
    const [msg, setMsg] = useState('')
    const [flag, setFlag] = useState(false)
    const [userUpdate, setUserUpdate] = useState<TUser | any>({
        id: 0,
        login: '',
        role: UserRole.USER,
        password: '',
        pass_repeat: ''

    })

    const updateUser = async () => {

        if (userUpdate.password !== userUpdate.pass_repeat) {
            setMsg("Senhas não coincidem, por favor verifique.");
            return;
        }

        const { id, login } = user;

        // Monta o objeto atualizado
        const dataUpdate = {
            ...userUpdate,
            id,
            login,
            role: user.role.includes("ROLE_ADMIN") ? "ADMIN" : "USER",
            pass_repeat:'****'
        };

        try {
            const res = await fetch('/api/register', {
                method: 'PUT',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(dataUpdate),
            });

            if (!res.ok) {
                const resp = await res.json();
                setMsg(`${resp.error}, status: ${res.status}`);
                return;
            }

            if(flag === false){
                setMsg('Usuário atualizado com sucesso');
                setFlag(true)
            }else{
                setMsg("Usuário já foi Atualizado com sucesso")
                setUserUpdate({})
            }


            router.push('/perfil');
            router.refresh();

        } catch {
            setMsg('Erro na API.');
        }
    };

    return (
        <PerfilComponents
            user={user}
            setUserUpdate={setUserUpdate}
            userUpdate={userUpdate}
            msg={msg}
            updateUser={updateUser}
        />)
}