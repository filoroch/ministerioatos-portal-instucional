/*
Construindo um componente de Login para o novo portal da Ad Ministerio Atos. O objetivo é entender como o react funciona e como tirar proveito dele no next

Para não esquecer: alteração de valores precisam ser feitas usando o useState, não da pra setar valores diretamente


*/

import './Login.css'
import { useState } from 'react'

export default function Login(){

    const [user, setUser] = useState(null)

    function handleLogin(e){
        e.preventDefault()

        const loginData = new FormData(e.target)
        const user = {
            username: loginData.get('username'),
            password: loginData.get('password')
        }

        setUser(user)
    }

    return (
        <main className='login-main'>
            {!user ? (
                <form className='login-form' onSubmit={handleLogin}>
                <h2>Login</h2>
                <input 
                    type="text" 
                    name="username"
                    placeholder="user" 
                    autoComplete='username' // Ferramenta usada pelo navegador para ajudar no preenchimento de dados
                    required
                    minLength='4'
                />
                <input 
                    type="password" 
                    name="password"
                    placeholder="password" 
                    autoComplete='current-password'
                    minLength='8'
                    required
                />
                <button type='submit'>Login</button>
            </form>
            ) : (
                <div>
                    <h2>Bem-vindo {user.username}</h2>
                    <button onClick={() => setUser(null)}>Logout</button>
                </div>
            )}
        </main>
    )
}