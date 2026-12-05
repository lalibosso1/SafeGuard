import { useNavigate } from "react-router-dom";
import { useState } from "react";
import "./Login.css";
import img5 from "../../assets/images/img5.jpg";

export default function Login() {
    const navigate = useNavigate();
    const [isLogin, setIsLogin] = useState(true);
    const [perfil, setPerfil] = useState("lojista");
    const [formData, setFormData] = useState({
        nome: "",
        email: "",
        senha: "",
        confirmarSenha: ""
    });

    function handleChange(e) {
        setFormData({ ...formData, [e.target.name]: e.target.value });
    }

    function trocarFormulario() {
        setIsLogin(!isLogin);
        setFormData({ nome: "", email: "", senha: "", confirmarSenha: "" });
    }

    function handleLogin(e) {
        e.preventDefault();

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
        const usuario = usuarios.find(
            (u) => u.email === formData.email && u.senha === formData.senha
        );

        if (usuario) {
            localStorage.setItem("usuarioLogado", JSON.stringify(usuario));
            alert(`Bem-vindo(a), ${usuario.nome}!`);
            navigate("/lojista/registrar");
        } else {
            alert("E-mail ou senha incorretos!");
        }
    }

    function handleSignup(e) {
        e.preventDefault();

        if (formData.senha !== formData.confirmarSenha) {
            alert("As senhas não coincidem!");
            return;
        }

        const usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

        if (usuarios.some((u) => u.email === formData.email)) {
            alert("E-mail já cadastrado!");
            return;
        }

        const novoUsuario = {
            nome: formData.nome,
            email: formData.email,
            senha: formData.senha,
            perfil
        };

        usuarios.push(novoUsuario);
        localStorage.setItem("usuarios", JSON.stringify(usuarios));
        alert("Conta criada com sucesso!");
        setIsLogin(true);
    }

    return (
        <div className="container">
            <div className="formulario-container">
                {isLogin ? (
                    <div className="formulario" id="login">
                        <h2>Bem vindo(a) de volta</h2>
                        <form onSubmit={handleLogin}>
                            <input
                                type="email"
                                name="email"
                                placeholder="e-mail"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />
                            <input
                                type="password"
                                name="senha"
                                placeholder="senha"
                                value={formData.senha}
                                onChange={handleChange}
                                required
                            />
                            <button className="botao-envio" type="submit">ENTRAR</button>
                            <button type="button" className="botao-troca" onClick={trocarFormulario}>CRIAR CONTA</button>
                        </form>
                    </div>
                ) : (
                    <div className="formulario" id="cadastro">
                        <h2>Crie uma conta</h2>
                        <form onSubmit={handleSignup}>
                            <input type="text" name="nome" placeholder="nome" value={formData.nome} onChange={handleChange} required />
                            <input type="email" name="email" placeholder="e-mail" value={formData.email} onChange={handleChange} required />
                            <input type="password" name="senha" placeholder="senha" value={formData.senha} onChange={handleChange} required />
                            <input type="password" name="confirmarSenha" placeholder="confirmar senha" value={formData.confirmarSenha} onChange={handleChange} required />

                            <div className="perfil-opcoes">
                                <label>
                                    <input
                                        type="radio"
                                        name="perfil"
                                        value="lojista"
                                        checked={perfil === "lojista"}
                                        onChange={(e) => setPerfil(e.target.value)}
                                    />
                                    Lojista
                                </label>

                                <label>
                                    <input
                                        type="radio"
                                        name="perfil"
                                        value="atacadista"
                                        checked={perfil === "atacadista"}
                                        onChange={(e) => setPerfil(e.target.value)}
                                    />
                                    Atacadista
                                </label>
                            </div>
                            <button className="botao-envio" type="submit">CADASTRAR</button>
                            <button type="button" className="botao-troca" onClick={trocarFormulario}>FAZER LOGIN</button>
                        </form>
                    </div>
                )}
            </div>
            <div className="image" style={{ backgroundImage: `url(${img5})` }}></div>
        </div>
    );
}
