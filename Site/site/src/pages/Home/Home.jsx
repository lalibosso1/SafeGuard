import { useEffect, useState } from "react"
import { Chart } from "chart.js/auto"
import { Link } from "react-router-dom";
import "./Home.css"
import Hero from "../../assets/images/hero.png"
import WhiteArrowRight from "../../assets/images/white-arrow-right.png"
import ImgLanding from "../../assets/images/img-landing.png"
import QrScan from "../../assets/images/qr-scan.png"
import ArrowDown from "../../assets/images/arrow-down.png"
import FaqImage from "../../assets/images/faq-image.png"
import img1 from "../../assets/images/img1.jpg"
import img2 from "../../assets/images/img2.jpg"
import img3 from "../../assets/images/img3.jpg"
import img4 from "../../assets/images/img4.jpg"
import img5 from "../../assets/images/img5.jpg"
import img6 from "../../assets/images/img6.jpg"

export default function Home() {
    useEffect(() => {
        const ctx = document.getElementById("grafico-p")
        if (!ctx) return // segurança

        if (Chart.getChart(ctx)) {
            Chart.getChart(ctx).destroy()
        }


        new Chart(ctx, {
            type: "pie",
            data: {
                labels: ["Reposições esquecidas", "Falta de controle de estoque", "Perda de oportunidades"],
                datasets: [
                    {
                        label: "Causas de perda de vendas no varejo",
                        data: [45, 35, 20],
                        backgroundColor: [
                            "#344E41",
                            "#588157",
                            "#DAD7CD",
                        ],
                        hoverOffset: 4,
                    },
                ],
            },
            options: {
                plugins: {
                    legend: {
                        position: "bottom"
                    }
                }
            }
        },
        );
    }, []);

    const questions = [
        {
            question: "O que é o sistema?",
            answer:
                "É uma plataforma integrada ao WhatsApp que permite registrar vendas, acompanhar indicadores de desempenho e gerar relatórios automáticos de BI — tudo de forma simples, rápida e acessível.",
        },
        {
            question: "Como ele funciona?",
            answer:
                "O sistema utiliza um bot no WhatsApp para registrar cada venda manualmente ou via leitura de QR Code. As informações são salvas automaticamente e podem ser analisadas pelo painel de BI no site ou no próprio aplicativo.",
        },
        {
            question: "Preciso de equipamentos caros para usar?",
            answer:
                "Não. O sistema funciona apenas com o seu celular e uma conexão com a internet. O leitor de QR Code pode ser a própria câmera do aparelho.",
        },
        {
            question: "Posso personalizar meus relatórios?",
            answer:
                "Sim! O BI é personalizável e se adapta ao tamanho e ao perfil do seu negócio. Você pode visualizar relatórios de desempenho de produtos, vendedores e períodos específicos.",
        },
        {
            question: "O sistema é pago?",
            answer:
                "Há um plano gratuito para pequenos varejos e planos acessíveis com relatórios avançados e suporte dedicado para empresas maiores.",
        },
        {
            question: "Como o sistema ajuda na gestão de estoque?",
            answer:
                "A cada venda registrada, o estoque é atualizado automaticamente. O sistema alerta quando há produtos com baixo volume e sugere reposições antes que ocorram rupturas.",
        },
    ];

    const [visibleIndex, setVisibleIndex] = useState(null);

    const toggleAnswer = (index) => {
        setVisibleIndex(visibleIndex === index ? null : index);
    };

    return (
        <>
            <div className="hero" style={{ backgroundImage: `url(${Hero})` }}>
                <h2>Transforme o WhatsApp no sistema de vendas e BI do seu negócio.</h2>
                <p>
                    Cadastre produtos, registre vendas e acompanhe relatórios de desempenho — tudo direto do WhatsApp.
                    Prático, acessível e pensado para o pequeno e médio varejista.
                </p>
                <Link to="/login" style={{ textDecoration: "none" }}>
                    <div className="div-link">
                        <span className="div-link-text">Vamos começar</span>
                        <img src={WhiteArrowRight} alt="arrow" />
                    </div>
                </Link>

            </div>

            <div className="container-images">
                <div className="landing-image" style={{ backgroundImage: `url(${img1})` }} />
                <div className="landing-image" style={{ backgroundImage: `url(${img2})` }} />
                <div className="landing-image" style={{ backgroundImage: `url(${img3})` }} />
                <div className="landing-image" style={{ backgroundImage: `url(${img4})` }} />
                <div className="landing-image" style={{ backgroundImage: `url(${img5})` }} />
                <div className="landing-image" style={{ backgroundImage: `url(${img6})` }} />
            </div>


            <div className="container-estatisticas">
                <div className="text-estatisticas">
                    <h2>Reduza perdas e aumente seu controle</h2>
                    <h1>+85%</h1>
                    <p>
                        Pequenos varejistas que adotam controle de vendas com BI
                        têm até <strong>85% menos perdas</strong> por esquecimento de reposição e falhas de registro,
                        segundo dados da ABRASEL e SEBRAE (2024).                    </p>
                </div>
                <div className="container-grafico-p">
                    <canvas id="grafico-p"></canvas>
                </div>
            </div>

            <div className="container-section">
                <div className="section-text">
                    <h2>Registre vendas em segundos.</h2>
                    <p>Use o bot do WhatsApp para registrar vendas via chat ou câmera do celular. 
            Cada produto é identificado pelo código EAN, garantindo precisão e praticidade no controle.</p>
                    <div>
                        <img src={QrScan} />
                    </div>
                </div>
                <div className="section-img">
                    <img src={ImgLanding} />
                </div>
            </div>

            <div className="container-video">
                <div className="video-section">
<iframe width="560" height="315" src="https://www.youtube.com/embed/-gC4KG4jysA?si=7isVLbgfiBO_DEwc" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>                </div>
                <div className="video-text">
                    <h2>Veja como é fácil integrar o sistema ao seu dia a dia.</h2>
                    <p>Em poucos passos, você conecta seu número ao bot, cadastra seus produtos e já começa a registrar 
            vendas e acompanhar seus relatórios. Tudo de forma automatizada e intuitiva.</p>
                </div>
            </div>

            <div className="faq">
                <div className="faq-img-container">
                    <h2>FAQ</h2>
                    <img src={FaqImage} />
                </div>
                <div className="container-perguntas-faq">
                    {questions.map((item, index) => (
                        <div
                            key={index}
                            className={`container-pergunta ${visibleIndex === index ? "expanded" : ""}`}
                            onClick={() => toggleAnswer(index)}
                        >
                            <div className="pergunta">
                                <span>{item.question}</span>
                                <img
                                    src={ArrowDown}
                                    alt="arrow-icon"
                                    className={`container-pergunta-botao ${visibleIndex === index ? "open" : ""}`}
                                />
                            </div>
                            <div className="container-resposta">
                                <span className={visibleIndex === index ? "resposta aberta" : "resposta fechada"}>
                                    {item.answer}
                                </span>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}
