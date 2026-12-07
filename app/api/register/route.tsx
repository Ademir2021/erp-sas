import { API_URL } from '@/app/lib/auth'
import { loadToken } from '@/app/lib/endPoint'
import { TUser } from '@/app/models/TUser'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {

  const userUpdate: TUser = await request.json()

  if (!userUpdate.login || !userUpdate.password) {
    return NextResponse.json(
      { error: 'Favor preencher todos os campos.' },
      { status: userUpdate.login == "" ? 422 : 400 }
    )
  };

  try {
    const res = await fetch(`${API_URL}/auth/register`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userUpdate),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Erro no servidor ou Usuário já existe.' },
        { status: 500 })
    };

    return NextResponse.json({ success: true });

  } catch (err) {
    return NextResponse.json(
      { error: "Erro no servidor ou Usuário já existe." },
      { status: 500 }
    )
  }
}

export async function PUT(request: Request) {

  const userUpdate: TUser = await request.json()
  const token = await loadToken()

  console.log(userUpdate)

  if (!userUpdate.login || !userUpdate.password) {
    return NextResponse.json(
      { error: 'Favor preencher todos os campos.' },
      { status: userUpdate.login == "" ? 422 : 400 }
    )
  };

  try {
    const res = await fetch(`${API_URL}/auth/update/${userUpdate.id}`, {
      method: 'PUT',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${token.token}`
      },
      body: JSON.stringify(userUpdate),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Erro no servidor Usuário não atualizado.' },
        { status: 500 })
    };

    return NextResponse.json({ success: true });

  } catch (err) {
    return NextResponse.json(
      { error: "Erro no servidor Usuario Não atualizado." },
      { status: 500 }
    )
  }
}