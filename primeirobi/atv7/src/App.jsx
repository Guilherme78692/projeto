import Header from "./components/Header";
import Navigation from "./components/Navigation";
import Article from "./components/Article";
import Sidebar from "./components/Sidebar";
import Footer from "./components/Footer";

export default function App() {
  // dados do header e navegação (do HTML original)
  const headerTitle = "Blog Mundo Animal";
  const navLinks = [
    { href: "#", label: "Início" },
    { href: "#", label: "Sobre" },
    { href: "#", label: "Contato" },
  ];

  // dados do artigo principal (do HTML original)
  const articleData = {
    title: "Curiosidades sobre os Tigres",
    dateISO: "2024-08-15",
    dateLabel: "15 de agosto de 2024",
    paragraphs: [
      "Os tigres são os maiores felinos do mundo e podem pesar mais de 300 kg. São animais solitários, territoriais e excelentes caçadores.",
      "Apesar de sua força, estão ameaçados de extinção devido à caça ilegal e à destruição de seus habitats. Diversos projetos de conservação estão em andamento."
    ],
    image: {
      src: "https://ak8.picdn.net/shutterstock/videos/723697/thumb/1.jpg?i10c=img.resize(height:160)",
      alt: "Tigre em seu habitat natural",
      width: 600,
      caption: "Tigre observando o ambiente em uma floresta."
    }
  };

  // posts relacionados (do HTML original)
  const relatedPosts = [
    { id: 1, title: "10 animais em perigo de extinção" },
    { id: 2, title: "Diferenças entre felinos domésticos e selvagens" },
    { id: 3, title: "Como os elefantes se comunicam?" },
  ];

  const year = 2024;
  const email = "contato@mundonimal.com";

  return (
    <>
      <Header title={headerTitle}>
        <Navigation links={navLinks} />
      </Header>

      <main>
        <Article
          title={articleData.title}
          dateISO={articleData.dateISO}
          dateLabel={articleData.dateLabel}
          paragraphs={articleData.paragraphs}
          image={articleData.image}
        />

        <Sidebar related={relatedPosts} />
      </main>

      <Footer year={year} email={email} />
    </>
  );
}
