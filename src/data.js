// Todo o conteúdo do site fica aqui, em português (pt) e inglês (en).
// Para atualizar o portfólio, edite só este arquivo, mantendo os dois idiomas iguais.

const github = "https://github.com/frutuosolucas19";
const repoApi = "https://github.com/frutuosolucas19/accessibility-report-api";

// Quadro 19 do TCC, copiado como está (os comentários do código ficam em português)
export const testeApi = String.raw`@Test
void mediadorExcluiDenunciaForaDePendenteEClienteNaoUsaRotaDoMediador() {
    String tokenDono = criarUsuarioELogar("excluir-admin-dono@teste.com");
    String tokenMediador = criarMediadorELogar("excluir-admin-med@teste.com");
    Long denunciaId = criarDenuncia(tokenDono);

    // fora de Pendente, o autor nao exclui mais, mas o mediador sim (RN.13)
    given()
            .header("Authorization", "Bearer " + tokenMediador)
            .contentType(ContentType.JSON)
            .body("{\"status\":\"EM_ANALISE\",\"observacao\":\"Vistoria agendada\"}")
            .when().patch("/admin/denuncias/" + denunciaId + "/status")
            .then().statusCode(200);

    given()
            .header("Authorization", "Bearer " + tokenDono)
            .when().delete("/denuncias/" + denunciaId)
            .then().statusCode(400)
            .body("mensagem",
                    equalTo("Apenas denúncias pendentes podem ser excluídas."));

    // cliente comum nao acessa a rota de exclusao do mediador
    given()
            .header("Authorization", "Bearer " + tokenDono)
            .when().delete("/admin/denuncias/" + denunciaId)
            .then().statusCode(403);

    given()
            .header("Authorization", "Bearer " + tokenMediador)
            .when().delete("/admin/denuncias/" + denunciaId)
            .then().statusCode(204);

    given()
            .header("Authorization", "Bearer " + tokenMediador)
            .when().get("/denuncias/" + denunciaId)
            .then().statusCode(404);
}`;

export const conteudo = {
  pt: {
    htmlLang: "pt-BR",
    titulo: "Lucas de Liz Frutuoso, desenvolvedor",
    descricao:
      "Desenvolvedor C#, Java e Power Platform. Portfólio com o Acessibilit Report, app Android para denúncias de falta de acessibilidade, feito no TCC na UDESC.",
    pular: "Pular para o conteúdo",
    idioma: "Idioma",

    perfil: {
      nome: "Lucas de Liz Frutuoso",
      papel: "Desenvolvedor C#, Java e Power Platform",
      apresentacao:
        "Escrevo plugins em C# para o Dynamics 365 desde 2022. No meu TCC, fiz um app Android e uma API em Java para denunciar locais sem acessibilidade.",
      cidade: "Lontras, SC",
      github,
    },
    braille: '"lucas", escrito em braille',

    // Adicione LinkedIn e e-mail aqui, nos dois idiomas, por exemplo:
    // { rotulo: "LinkedIn", url: "https://www.linkedin.com/in/seu-perfil" },
    // { rotulo: "E-mail", url: "mailto:seu@email.com" },
    contatos: [
      { rotulo: "GitHub", url: github },
      { rotulo: "TCC completo", url: "/tcc.html" },
    ],

    projeto: {
      subtitulo: "TCC em Engenharia de Software na UDESC (CEAVI, Ibirama), apresentado em novembro de 2026",
      paragrafos: [
        "Um app Android para pessoas com deficiência ou mobilidade reduzida denunciarem locais públicos e privados que não cumprem as normas de acessibilidade. As regras vêm da Lei Brasileira de Inclusão (Lei 13.146/2015) e da NBR 9050.",
        "No app, a pessoa registra a denúncia e acompanha o andamento, vê no mapa os locais denunciados e os já adaptados, consulta seus direitos e tira dúvidas num fórum. Mediadores analisam, encaminham e resolvem as denúncias num painel próprio.",
      ],
      rotuloTelas: "Telas do aplicativo",
      telas: [
        { arquivo: "login.jpg", legenda: "Login", alt: "Tela de login em azul, com o símbolo de acessibilidade em amarelo e campos de e-mail e senha" },
        { arquivo: "inicio.jpg", legenda: "Início", alt: "Tela inicial com atalhos para criar denúncia, minhas denúncias, locais denunciados, locais adaptados, fórum e direitos" },
        { arquivo: "nova-denuncia.jpg", legenda: "Nova denúncia", alt: "Formulário de nova denúncia com título, tipo de problema e endereço" },
        { arquivo: "locais-adaptados.jpg", legenda: "Locais adaptados no mapa", alt: "Mapa do OpenStreetMap com um local adaptado marcado e a lista de locais acessíveis abaixo" },
        { arquivo: "forum.jpg", legenda: "Fórum", alt: "Pergunta no fórum sobre banheiro adaptado em restaurante, com a resposta citando a legislação" },
        { arquivo: "painel-mediador.jpg", legenda: "Painel do mediador", alt: "Painel do mediador com opções para gerenciar denúncias, usuários, fórum, locais adaptados, suporte e direitos" },
      ],
      rotuloFluxo: "Como as partes do projeto se conectam",
      fluxo: [
        { titulo: "App Android", texto: "Java nativo, 19 telas e mapa com OpenStreetMap. Testado também com o leitor de tela TalkBack." },
        { titulo: "API REST", texto: "Java com Quarkus, Maven e JPA/Panache. A autenticação é feita na própria API, com senhas em BCrypt e tokens de sessão guardados no banco." },
        { titulo: "Banco de dados", texto: "PostgreSQL, com as denúncias, os usuários e as sessões de login." },
      ],
      testes:
        "Os testes automatizados da API executam 89,3% das linhas de código (1.846 de 2.067), medidos com JaCoCo. O app passou ainda por testes de aceitação escritos a partir dos casos de uso.",
      verTeste: "Ver um dos testes da API",
      explicaTeste:
        'Este teste confere a regra de que só o mediador pode excluir uma denúncia que já saiu de "Pendente", e que um usuário comum não acessa a rota do mediador.',
      links: [
        { rotulo: "Ler o TCC completo no repositório da UDESC", url: "/tcc.html" },
        { rotulo: "Ver o código da API no GitHub", url: repoApi },
      ],
    },

    experiencia: {
      titulo: "Experiência",
      itens: [
        {
          periodo: "2026 até hoje",
          empresa: "NTT DATA",
          cargo: "Rising E.S. Software Engineer",
          texto:
            "Fui consultor no projeto de atendimento do Banco Itaú, em Dynamics 365. Escrevi plugins de Dataverse em C#, integrei APIs internas do banco com mTLS, corrigi uma condição de corrida entre execuções simultâneas de plugin e reduzi os falsos positivos nos alertas do Datadog.",
        },
        {
          periodo: "2022 a 2025",
          empresa: "Smart Consulting",
          cargo: "De estagiário a Desenvolvedor Pleno II",
          texto: "Plugins em C#, JavaScript em formulários, Power Apps e Power Automate para clientes da consultoria.",
          degraus: [
            "Estagiário, ago/2022 a jun/2023",
            "Desenvolvedor Júnior I, jul/2023 a ago/2024",
            "Desenvolvedor Pleno I, ago/2024 a fev/2025",
            "Desenvolvedor Pleno II, fev/2025 a out/2025",
          ],
        },
      ],
    },

    tecnologias: {
      titulo: "Tecnologias",
      grupos: [
        { grupo: "C# e .NET", itens: ["Plugins de Dataverse", "Regras de negócio", "Tratamento de erros"] },
        { grupo: "Java", itens: ["Quarkus e Maven", "JPA/Panache", "JUnit, RestAssured e JaCoCo", "Android nativo"] },
        { grupo: "Power Platform", itens: ["Dynamics 365", "Dataverse", "Power Apps", "Power Automate"] },
        { grupo: "Dados e integrações", itens: ["SQL e PostgreSQL", "APIs REST e mTLS", "JavaScript e jQuery", "Git"] },
      ],
    },

    formacao: {
      titulo: "Formação",
      itens: [
        { titulo: "Engenharia de Software", texto: "Bacharelado na UDESC, concluído em 2026" },
        { titulo: "Power Platform Fundamentals", texto: "Certificação Microsoft PL-900" },
        { titulo: "Be DevOps Brasil", texto: "Programa concluído" },
      ],
    },
  },

  en: {
    htmlLang: "en",
    titulo: "Lucas de Liz Frutuoso, software developer",
    descricao:
      "C#, Java and Power Platform developer. Portfolio featuring Acessibilit Report, an Android app for reporting places that lack accessibility, built as my capstone project at UDESC.",
    pular: "Skip to content",
    idioma: "Language",

    perfil: {
      nome: "Lucas de Liz Frutuoso",
      papel: "C#, Java and Power Platform developer",
      apresentacao:
        "I have been writing C# plugins for Dynamics 365 since 2022. For my capstone project, I built an Android app and a Java API for reporting places that are not accessible.",
      cidade: "Lontras, Santa Catarina, Brazil",
      github,
    },
    braille: '"lucas" written in braille',

    contatos: [
      { rotulo: "GitHub", url: github },
      { rotulo: "Capstone thesis (Portuguese)", url: "/tcc.html" },
    ],

    projeto: {
      subtitulo:
        "Capstone project for my Software Engineering degree at Santa Catarina State University (UDESC), presented in November 2026",
      paragrafos: [
        "An Android app where people with disabilities or reduced mobility can report public and private places that do not meet accessibility standards. The rules come from the Brazilian Inclusion Law (Law 13.146/2015) and the NBR 9050 accessibility standard.",
        "In the app, people file a report and follow its progress, see reported and already adapted places on a map, look up their rights and ask questions in a forum. Mediators review, forward and resolve the reports from their own dashboard.",
      ],
      rotuloTelas: "App screens",
      telas: [
        { arquivo: "login.jpg", legenda: "Sign in", alt: "Blue sign-in screen with the yellow accessibility symbol and email and password fields" },
        { arquivo: "inicio.jpg", legenda: "Home", alt: "Home screen with shortcuts to create a report, my reports, reported places, adapted places, forum and rights" },
        { arquivo: "nova-denuncia.jpg", legenda: "New report", alt: "New report form with title, problem type and address fields" },
        { arquivo: "locais-adaptados.jpg", legenda: "Adapted places on the map", alt: "OpenStreetMap map with an adapted place marked and the list of accessible places below it" },
        { arquivo: "forum.jpg", legenda: "Forum", alt: "Forum question about accessible restrooms in restaurants, with an answer that cites the law" },
        { arquivo: "painel-mediador.jpg", legenda: "Mediator dashboard", alt: "Mediator dashboard with options to manage reports, users, forum, adapted places, support and rights" },
      ],
      rotuloFluxo: "How the parts of the project connect",
      fluxo: [
        { titulo: "Android app", texto: "Native Java, 19 screens and an OpenStreetMap map. Also tested with the TalkBack screen reader." },
        { titulo: "REST API", texto: "Java with Quarkus, Maven and JPA/Panache. The API handles its own authentication, with BCrypt passwords and session tokens stored in the database." },
        { titulo: "Database", texto: "PostgreSQL, holding reports, users and login sessions." },
      ],
      testes:
        "The API's automated tests run 89.3% of its lines of code (1,846 of 2,067), measured with JaCoCo. The app also went through acceptance tests written from the use cases.",
      verTeste: "See one of the API tests",
      explicaTeste:
        'This test checks that only a mediator can delete a report once it is no longer "Pending", and that a regular user cannot reach the mediator\'s endpoint. The code comments are in Portuguese.',
      links: [
        { rotulo: "Read the full thesis (in Portuguese) on the UDESC repository", url: "/tcc.html" },
        { rotulo: "See the API code on GitHub", url: repoApi },
      ],
    },

    experiencia: {
      titulo: "Experience",
      itens: [
        {
          periodo: "2026 to present",
          empresa: "NTT DATA",
          cargo: "Rising E.S. Software Engineer",
          texto:
            "I was a consultant on Banco Itaú's customer service project in Dynamics 365. I wrote Dataverse plugins in C#, integrated the bank's internal APIs over mTLS, fixed a race condition between concurrent plugin executions and cut false positives in the project's Datadog alerts.",
        },
        {
          periodo: "2022 to 2025",
          empresa: "Smart Consulting",
          cargo: "From intern to Mid-level Developer II",
          texto: "C# plugins, form scripts in JavaScript, Power Apps and Power Automate for the consultancy's clients.",
          degraus: [
            "Intern, Aug 2022 to Jun 2023",
            "Junior Developer I, Jul 2023 to Aug 2024",
            "Mid-level Developer I, Aug 2024 to Feb 2025",
            "Mid-level Developer II, Feb 2025 to Oct 2025",
          ],
        },
      ],
    },

    tecnologias: {
      titulo: "Skills",
      grupos: [
        { grupo: "C# and .NET", itens: ["Dataverse plugins", "Business rules", "Error handling"] },
        { grupo: "Java", itens: ["Quarkus and Maven", "JPA/Panache", "JUnit, RestAssured and JaCoCo", "Native Android"] },
        { grupo: "Power Platform", itens: ["Dynamics 365", "Dataverse", "Power Apps", "Power Automate"] },
        { grupo: "Data and integrations", itens: ["SQL and PostgreSQL", "REST APIs and mTLS", "JavaScript and jQuery", "Git"] },
      ],
    },

    formacao: {
      titulo: "Education",
      itens: [
        { titulo: "Software Engineering", texto: "Bachelor's degree from UDESC, completed in 2026" },
        { titulo: "Power Platform Fundamentals", texto: "Microsoft PL-900 certification" },
        { titulo: "Be DevOps Brasil", texto: "Program completed" },
      ],
    },
  },
};
