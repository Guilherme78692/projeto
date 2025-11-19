import { useState, useEffect } from "react";
import Button from "../components/Button";

import Logo from "../assets/logo.svg";
import Menu from "../assets/menu.svg";
import Close from "../assets/close.svg";

import "../styles/index.css";
import "../styles/utility.css";
import "../styles/header.css";
import "../styles/hero.css";

import "../styles/solution.css";

import Award from "../assets/images/receita.jpeg";
import Delivery from "../assets/images/entrega.jpg";
import Fresh from "../assets/images/pizza.jpg";

import "../styles/testimonials.css";
import Star from "../assets/images/star.svg";
import StarOuter from "../assets/images/star-outer.svg";
import ProfileImageOne from "../assets/images/profile1.jpeg";
import ProfileImageTwo from "../assets/images/profile2.jpeg";
import ProfileImageThree from "../assets/images/profile3.jpeg";


import "../styles/pricing.css";
import Check from "../assets/images/check.svg";

import "../styles/contact.css";
import "../styles/footer.css";

import FooterLogo from "../assets/logo.svg";


export default function Home() {
  const [showMobileMenu, setShowMobileMenu] = useState(false);

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [token, setToken] = useState<string | null>(null);
  const [me, setMe] = useState<any>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function demoLogin() {
    setLoading(true);
    setError(null);
    setMe(null);

    try {
      const res = await fetch("https://dummyjson.com/auth/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          username: username || "kminchelle",
          password: password || "0lelplR",
          expiresInMins: 60,
        }),
      });

      if (!res.ok) throw new Error(`Erro no login: ${res.status}`);

      const data = await res.json();
      setToken(data.token);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  async function getMe() {
    if (!token) {
      setError("Faça o login primeiro para obter o token.");
      return;
    }

    setLoading(true);
    setError(null);

    try {
      const res = await fetch("https://dummyjson.com/auth/me", {
        headers: { Authorization: `Bearer ${token}` },
      });

      if (!res.ok) throw new Error(`Erro ao buscar /auth/me: ${res.status}`);

      const data = await res.json();
      setMe(data);
    } catch (e: any) {
      setError(e.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const html = document.querySelector("html");
    if (html) {
      html.style.overflow = showMobileMenu ? "hidden" : "auto";
    }
  }, [showMobileMenu]);

  return (
    <>
      <header className="header-container py-sm">
        <nav className="nav-wrapper flex items-center justify-between">
          <img src={Logo} alt="Logo BellaPizza" width={180} height={60} />

          <ul className="menu-list desktop-only">
            <li><a href="#">Início</a></li>
            <li><a href="#sabores">Sabores</a></li>
            <li><a href="#promocoes">Promoções</a></li>
            <li><a href="#entrega">Entrega</a></li>
            <li><a href="#contato">Contato</a></li>
            <li><a href="#solution">Soluções</a></li>
            <li><a href="#testimonials">Depoimentos</a></li>
            <li><a href="#pricing">Planos</a></li>
          </ul>

          <div className="desktop-only nav-actions">
            <a className="menu-login" href="">Entrar</a>
            <Button text="Pedir agora" />
          </div>

          <div className="mobile-menu">
            {!showMobileMenu && (
              <span className="btn-wrapper" onClick={() => setShowMobileMenu(true)}>
                <img src={Menu} alt="Abrir menu" width={24} height={24} />
              </span>
            )}
          </div>
        </nav>

        {showMobileMenu && (
          <div className="mobile-menu-content">
            <div className="container flex">
              <ul>
                <li><a href="#" onClick={() => setShowMobileMenu(false)}>Início</a></li>
                <li><a href="#sabores" onClick={() => setShowMobileMenu(false)}>Sabores</a></li>
                <li><a href="#promocoes" onClick={() => setShowMobileMenu(false)}>Promoções</a></li>
                <li><a href="#entrega" onClick={() => setShowMobileMenu(false)}>Entrega</a></li>
                <li><a href="#contato" onClick={() => setShowMobileMenu(false)}>Contato</a></li>
                <li><a href="#solution" onClick={() => setShowMobileMenu(false)}>Soluções</a></li>
                <li><a href="#testimonials" onClick={() => setShowMobileMenu(false)}>Depoimentos</a></li>
                <li><a href="#pricing" onClick={() => setShowMobileMenu(false)}>Planos</a></li>
              </ul>

              <span className="btn-wrapper" onClick={() => setShowMobileMenu(false)}>
                <img src={Close} alt="Fechar menu" width={24} height={24} />
              </span>
            </div>
          </div>
        )}
      </header>

      <section id="hero">
        <div className="container content">
          <p className="desktop-only">Bem-vindo à BellaPizza 🍕</p>
          <h1>Pizza quentinha, ingredientes frescos e entrega rapidinha</h1>
          <p>
            Massa levíssima, molho artesanal e muito queijo. Peça já o seu sabor
            favorito e receba em casa!
          </p>
          <div className="flex gap-1">
            <span><Button text="Pedir agora" /></span>
            <span className="desktop-only">
              <Button text="Ver sabores" secondary />
            </span>
          </div>
        </div>
      </section>

      <section className="container" id="solution">
        <header>
          <span>
            <h2>Nossos Diferenciais</h2>
            <span className="desktop-only">
              <h2>Sabor e qualidade sob medida</h2>
            </span>
          </span>
          <p>
            A <strong>BellaPizza</strong> entrega muito mais do que pizzas — oferecemos
            tradição, rapidez e um sabor inesquecível feito com ingredientes frescos e
            receitas artesanais.
          </p>
        </header>

        <section className="even-columns">
          {/* Card 1 */}
          <div className="card">
            <span>
              <img src={Award} alt="Pizza artesanal" width={64} height={64} />
            </span>
            <div>
              <h3>Receitas Artesanais</h3>
              <p>
                Nossa massa é feita todos os dias, o molho é artesanal e o recheio
                vem com o toque especial da casa.
              </p>
              <hr />
            </div>
          </div>

          {/* Card 2 */}
          <div className="card">
            <span>
              <img src={Delivery} alt="Entrega rápida" width={64} height={64} />
            </span>
            <div>
              <h3>Entrega Rápida</h3>
              <p>
                Receba sua pizza quentinha e crocante em minutos, com nosso sistema
                de entrega eficiente e ágil.
              </p>
              <hr />
            </div>
          </div>

          {/* Card 3 */}
          <div className="card">
            <span>
              <img src={Fresh} alt="Ingredientes frescos" width={64} height={64} />
            </span>
            <div>
              <h3>Ingredientes Frescos</h3>
              <p>
                Selecionamos apenas ingredientes de primeira qualidade para garantir o
                melhor sabor em cada fatia.
              </p>
              <hr />
            </div>
          </div>
        </section>
      </section>

      <section id="testimonials">
        <header>
          <span>
            <p className="desktop-only">Conselho de quem conhece</p>
            <h2>Cada cliente importa!</h2>
          </span>
          <p>
            Quem já pediu sabe: na <strong>BellaPizza</strong> a massa é leve,
            o queijo derrete e a entrega chega quentinha. Veja o que
            a galera anda falando por aqui. 🍕
          </p>
        </header>

        <section className="carousel">
          <div className="carousel-content">
            <div className="carousel-card">
              <img src={ProfileImageOne} alt="Foto do cliente Ellon Ma" />
              <span className="testimony">
                <p>
                  “A pizza veio super crocante e com muito recheio.
                  Virou a minha preferida da cidade!”
                </p>
              </span>
              <span className="rating" aria-label="Avaliação 4 de 5">
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={StarOuter} alt="" width={20} height={22} />
              </span>
              <span className="names">
                <p>Predo Augusto</p>
                <p>Arquiteto</p>
              </span>
            </div>

            <div className="carousel-card">
              <img src={ProfileImageTwo} alt="Foto do cliente Ryan Gosling" />
              <span className="testimony">
                <p>
                  “Chegou rápido, quentinha e com cheiro de forno a lenha.
                  Recomendo a Calabresa Especial!”
                </p>
              </span>
              <span className="rating" aria-label="Avaliação 4 de 5">
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={StarOuter} alt="" width={20} height={22} />
              </span>
              <span className="names">
                <p>Junior</p>
                <p>Pintor</p>
              </span>
            </div>

            <div className="carousel-card">
              <img src={ProfileImageThree} alt="Foto da cliente Ana Júlia" />
              <span className="testimony">
                <p>
                  “A de 4 queijos é absurda! Dá para sentir a qualidade
                  dos ingredientes.”
                </p>
              </span>
              <span className="rating" aria-label="Avaliação 4 de 5">
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={StarOuter} alt="" width={20} height={22} />
              </span>
              <span className="names">
                <p>Ana Júlia</p>
                <p>Designer</p>
              </span>
            </div>

            <div className="carousel-card">
              <img src={ProfileImageOne} alt="Foto do cliente Ellon Ma" />
              <span className="testimony">
                <p>
                  “A pizza veio super crocante e com muito recheio.
                  Virou a minha preferida da cidade!”
                </p>
              </span>
              <span className="rating" aria-label="Avaliação 4 de 5">
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={Star} alt="" width={22} height={20} />
                <img src={StarOuter} alt="" width={20} height={22} />
              </span>
              <span className="names">
                <p>Albero</p>
                <p>Moto Boy</p>
              </span>
            </div>
          </div>
        </section>
      </section>

      <section id="pricing" className="container">
        <header>
          <p className="desktop-only">Promoções e combos</p>
          <h2>Nossas promoções</h2>
        </header>

        <section className="even-columns gap-1.5">
          {/* Card - Promo 1 */}
          <div className="pricing-card">
            <span className="plan">
              <h3>Margherita - Média</h3>
              <p>Molho artesanal, muçarela, tomate fresco e manjericão.</p>
            </span>

            <span className="price">
              <h2>R$ 34,90</h2>
            </span>

            <Button text="Pedir agora" secondary key="promo-margherita" />

            <span className="hr" />

            <ul className="features">
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Massa fina ou tradicional</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Borda recheada opcional (+R$ 4,90)</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Entrega grátis a partir de R$ 60</p>
              </li>
            </ul>
          </div>

          <div className="pricing-card premium">
            <span className="bonus">
              <p>OFERTA DA SEMANA</p>
            </span>

            <span className="plan">
              <h3>Calabresa e Cebola - Gigante</h3>
              <p>Bastante pepperoni crocante e extra muçarela.</p>
            </span>

            <span className="price">
              <h2>R$ 65,90</h2>
            </span>

            <Button text="Pedir agora" key="promo-pepperoni" />

            <span className="hr" />

            <ul className="features">
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>+ Refrigerante 350 ml incluso</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Massa média ou grande</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Cupons acumuláveis</p>
              </li>
            </ul>
          </div>

          <div className="pricing-card">
            <span className="plan">
              <h3>4 Queijos - Grande</h3>
              <p>Muçarela, parmesão, gorgonzola e catupiry bem cremoso.</p>
            </span>

            <span className="price">
              <h2>R$ 42,90</h2>
            </span>

            <Button text="Pedir agora" secondary key="promo-4queijos" />

            <span className="hr" />

            <ul className="features">
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>+ 1 molho especial à escolha</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Opção half & half (meio a meio)</p>
              </li>
              <li>
                <img src={Check} alt="ok" width={24} height={24} />
                <p>Pronta em ~25 minutos</p>
              </li>
            </ul>
          </div>
        </section>
      </section>

{/* ========== DEMO FETCH API (Parte 5) ========== */}
<section id="api-demo" className="container api-demo">
  <header>
    <h3>Faça login</h3>
  </header>

  <div className="api-demo__fields">
    <input
      placeholder="Email"
      value={username}
      onChange={(e) => setUsername(e.target.value)}
    />
    <input
      placeholder="Senha"
      type="password"
      value={password}
      onChange={(e) => setPassword(e.target.value)}
    />
  </div>

  <div className="api-demo__actions">
    <Button
      text={loading ? "Logando..." : "Login"}
      onClick={demoLogin}
    />
    <Button
      text="Cadastre-se"
      onClick={getMe}
      secondary
    />
  </div>

  {error && <p className="api-demo__error">Erro: {error}</p>}

  {token && (
    <p className="api-demo__token">
      <strong>Token: </strong>{token.slice(0, 18)}...
    </p>
  )}

  {me && (
    <pre className="api-demo__response">
      {JSON.stringify(me, null, 2)}
    </pre>
  )}
</section>


      {/* ========== CONTATO (novo) ========== */}
      <section id="contact" className="container contact">
        <header className="contact-header">
          <p className="kicker">Envie sua dúvida</p>
          <h2>Entre em contato</h2>
          <p className="sub">
            Entre em contato, estamos dispostos a tirar qualquer dúvida,
            seja um orçamento, uma dúvida técnica de algum de nossos produtos.
            Estamos à disposição para responder. 😊
          </p>
        </header>

        <form
          className="contact-form"
          onSubmit={(e) => {
            e.preventDefault();
            alert("Recebemos sua mensagem! 🍕");
          }}
        >
          <label className="sr-only" htmlFor="email">Seu melhor Email</label>
          <input id="email" type="email" placeholder="Seu melhor Email" required />

          <label className="sr-only" htmlFor="motivo">
            Motivo do contato. Ex: Gostei muito do produto X, poderia me enviar um orçamento?
          </label>
          <textarea
            id="motivo"
            placeholder="Motivo do contato. Ex: Gostei muito do produto X, poderia me enviar um orçamento?"
            rows={3}
            required
          />

          <div className="center">
            <Button text="Enviar" />
          </div>
        </form>
      </section>

      {/* ========== RODAPÉ (novo) ========== */}
      <footer id="footer">
        <div className="container footer-grid">
          <section className="brand-col">
            <img src={FooterLogo} alt="BellaPizza Logo" className="footer-logo" />
            <div className="social">
              {/* Instagram */}
              <a aria-label="Instagram" href="#" title="Instagram">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <rect x="3" y="3" width="18" height="18" rx="5" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="12" cy="12" r="4" stroke="currentColor" strokeWidth="2"/>
                  <circle cx="17.5" cy="6.5" r="1.25" fill="currentColor"/>
                </svg>
              </a>
              {/* Facebook */}
              <a aria-label="Facebook" href="#" title="Facebook">
                <svg width="20" height="20" viewBox="0 0 24 24" fill="none">
                  <path d="M15 8h-2c-.6 0-1 .4-1 1v2h3l-.5 3h-2.5v7h-3v-7H6v-3h3V9a4 4 0 0 1 4-4h2v3z"
                        fill="currentColor"/>
                </svg>
              </a>
              {/* YouTube */}
              <a aria-label="YouTube" href="#" title="YouTube">
                <svg width="22" height="22" viewBox="0 0 24 24" fill="none">
                  <path d="M22 12s0-3.5-.45-5a3 3 0 0 0-2.1-2.1C18.95 4.5 12 4.5 12 4.5s-6.95 0-7.45.4A3 3 0 0 0 2.45 7C2 8.5 2 12 2 12s0 3.5.45 5a3 3 0 0 0 2.1 2.1c.5.4 7.45.4 7.45.4s6.95 0 7.45-.4A3 3 0 0 0 21.55 17c.45-1.5.45-5 .45-5Z"
                        stroke="currentColor" strokeWidth="1.5"/>
                  <path d="M10 15.5v-7l6 3.5-6 3.5Z" fill="currentColor"/>
                </svg>
              </a>
            </div>
          </section>

          <section>
            <h4>Empresa</h4>
            <ul>
              <li><a href="#">Sobre nós</a></li>
              <li><a href="#">Faça parte do time</a></li>
              <li><a href="#">Blog</a></li>
            </ul>
          </section>

          <section>
            <h4>Funcionalidades</h4>
            <ul>
              <li><a href="#">Marketing</a></li>
              <li><a href="#">Análise de dados</a></li>
              <li><a href="#">Boot discord</a></li>
            </ul>
          </section>

          <section>
            <h4>Recursos</h4>
            <ul>
              <li><a href="#">iOS & Android</a></li>
              <li><a href="#">Teste a Demo</a></li>
              <li><a href="#">Clientes</a></li>
              <li><a href="#">API</a></li>
            </ul>
          </section>
        </div>
      </footer>
    </>
  );
}
