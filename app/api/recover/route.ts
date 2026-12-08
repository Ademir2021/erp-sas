import { API_URL } from '@/app/lib/auth'
import { TUser } from '@/app/models/TUser'
import { NextResponse } from 'next/server'

export async function POST(request: Request) {

  const userRecover: TUser = await request.json()

  if (!userRecover.login) {
    return NextResponse.json(
      { error: 'Favor preencher todos os campos.' },
      { status: userRecover.login == "" ? 422 : 400 }
    )
  };

  try {
    const res = await fetch(`${API_URL}/auth/recover`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify(userRecover),
    });

    if (!res.ok) {
      return NextResponse.json(
        { error: 'Erro no servidor ou Usuário não existe.' },
        { status: 500 })
    };

    return NextResponse.json({ success: true });

  } catch (err) {
    return NextResponse.json(
      { error: "Erro no servidor ou Usuário não existe." },
      { status: 500 }
    )
  }
}