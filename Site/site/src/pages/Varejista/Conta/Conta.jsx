import Sidebar from "../../../components/Sidebar/Sidebar";
import "./Conta.css";
import User from "../../../assets/images/user.png";
import { useState, useEffect } from "react";

export default function Conta() {
    const [usuario, setUsuario] = useState(null);
    const [senhaAtual, setSenhaAtual] = useState("");
    const [novaSenha, setNovaSenha] = useState("");

    useEffect(() => {
        const user = JSON.parse(localStorage.getItem("usuarioLogado"));
        if (user) setUsuario(user);
    }, []);

    function trocarSenha(e) {
        e.preventDefault();
        if (!usuario) return;

        if (senhaAtual !== usuario.senha) {
            alert("Senha atual incorreta!");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const atualizados = usuarios.map(u =>
            u.email === usuario.email ? { ...u, senha: novaSenha } : u
        );

        localStorage.setItem("usuarios", JSON.stringify(atualizados));
        localStorage.setItem("usuarioLogado", JSON.stringify({ ...usuario, senha: novaSenha }));
        alert("Senha alterada com sucesso!");
        setSenhaAtual("");
        setNovaSenha("");
    }

    return (
        <div style={{ display: "flex" }}>
            <Sidebar />
            <div className="conta-container">
                <div className="conta-info">
                    <img src={User} alt="User" />
                    <h2>{usuario?.nome || "Usuário não logado"}</h2>
                </div>
                {usuario && (
                    <form className="dados-container" onSubmit={trocarSenha}>
                        
                        <input
                            type="password"
                            id="senha"
                            value={senhaAtual}
                            onChange={(e) => setSenhaAtual(e.target.value)}
                            required
                        />
                        <label htmlFor="senha">Senha atual</label>
                        
                        <input
                            type="password"
                            id="nova-senha"
                            value={novaSenha}
                            onChange={(e) => setNovaSenha(e.target.value)}
                            required
                        />
                        <label htmlFor="nova-senha">Nova senha</label>
                        <input className="envio" type="submit" value="Alterar senha" />
                    </form>
                )}
            </div>
        </div>
    );
}
