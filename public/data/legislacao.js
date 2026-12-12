// Questões de Legislação, organizadas por norma e por bloco de estudo.
// LEGIS[id da norma em base.js] = { blocos: [ { t: título, arts: artigos cobertos, questoes: [...] } ] }
// Formato da questão igual ao de pedagogia.js: q, o (A-D), c (índice da correta, 0 = A), e (comentário), x (explicação por alternativa).
// Texto vigente até a publicação do edital (28/09/2026). Confira sempre no Planalto.

window.LEGIS = {
  l11892: {
    blocos: [
      {
        t: "Bloco 1 · A rede e o que é um Instituto Federal",
        arts: "arts. 1º e 2º",
        questoes: [
          {
            q: "De acordo com a Lei nº 11.892/2008, em sua redação vigente, assinale a alternativa correta.",
            o: [
              "Integram a Rede Federal de Educação Profissional, Científica e Tecnológica os Institutos Federais, a UTFPR, os CEFETs do Rio de Janeiro e de Minas Gerais, as Escolas Técnicas Vinculadas às Universidades Federais e o Colégio Pedro II.",
              "Os Institutos Federais são equiparados às universidades federais para todos os efeitos legais, inclusive quanto à sua organização acadêmica.",
              "Os Institutos Federais são instituições de educação superior, básica e profissional, pluricurriculares e multicampi, e têm autonomia para criar e extinguir cursos nos limites de sua área de atuação territorial.",
              "Como acreditadores e certificadores de competências profissionais, os Institutos Federais podem registrar os diplomas dos cursos que oferecem independentemente de autorização do Conselho Superior."
            ],
            c: 2,
            e: "A alternativa C junta o conceito do art. 2º (caput) com a autonomia do § 3º, sem mudar nada. As outras usam texto revogado (A), generalização (B) ou mistura de parágrafos (D).",
            x: [
              "Texto antigo. A Lei 15.521/2026 (DOU de 25/09/2026) transformou o CEFET-MG e o CEFET-RJ em universidades (UFCI/MG e UFCI/RJ) e revogou o inciso III do art. 1º. A rede hoje: IFs, UTFPR, Escolas Técnicas Vinculadas e Colégio Pedro II.",
              "Generalização. O § 1º do art. 2º equipara os IFs às universidades federais só para regulação, avaliação e supervisão das instituições e dos cursos de educação superior.",
              "Correta. Caput do art. 2º (superior, básica e profissional; pluricurriculares e multicampi) e § 3º (criar e extinguir cursos nos limites da área de atuação territorial).",
              "Mistura o § 2º (acreditação e certificação de competências) com o § 3º, e tira a condição: o registro de diplomas depende de autorização do Conselho Superior."
            ]
          },
          {
            q: "Segundo o art. 1º da Lei nº 11.892/2008, com a redação dada pela Lei nº 15.521/2026, quanto à natureza jurídica das instituições da Rede Federal, é correto afirmar que:",
            o: [
              "Os Institutos Federais, a UTFPR e o Colégio Pedro II têm natureza jurídica de autarquia, enquanto as Escolas Técnicas Vinculadas pertencem à estrutura organizacional das universidades federais.",
              "Todas as instituições da Rede Federal, inclusive as Escolas Técnicas Vinculadas às Universidades Federais, têm natureza jurídica de autarquia.",
              "Os Institutos Federais são fundações públicas de direito privado, com autonomia administrativa, patrimonial, financeira, didático-pedagógica e disciplinar.",
              "Os Institutos Federais são autarquias com autonomia administrativa e didático-pedagógica, mas dependem do Ministério da Educação para a gestão patrimonial e financeira."
            ],
            c: 0,
            e: "O parágrafo único do art. 1º dá natureza de autarquia só aos incisos I (IFs), II (UTFPR) e V (Colégio Pedro II). As Escolas Técnicas Vinculadas (inciso IV) não são autarquias: fazem parte das universidades (art. 4º).",
            x: [
              "Correta. Incisos I, II e V são autarquias. As Escolas Técnicas Vinculadas são estabelecimentos de ensino da estrutura organizacional das universidades federais (art. 4º).",
              "Generalização com \"todas\". As Escolas Técnicas Vinculadas não têm personalidade jurídica própria: são parte da universidade a que pertencem.",
              "Troca de natureza jurídica. Os IFs são autarquias, não fundações. A lista de autonomias está certa, e é isso que torna a alternativa traiçoeira.",
              "Corta a lista de autonomias. São cinco: administrativa, patrimonial, financeira, didático-pedagógica e disciplinar."
            ]
          },
          {
            q: "Conforme o § 1º do art. 2º da Lei nº 11.892/2008, os Institutos Federais são equiparados às universidades federais:",
            o: [
              "Para todos os efeitos legais, inclusive para a escolha de reitores e a organização da carreira docente.",
              "Somente para a oferta de cursos de pós-graduação stricto sensu.",
              "Para fins de autonomia universitária plena, nos termos do art. 207 da Constituição Federal.",
              "Para efeito da incidência das disposições que regem a regulação, a avaliação e a supervisão das instituições e dos cursos de educação superior."
            ],
            c: 3,
            e: "A equiparação é restrita: regulação, avaliação e supervisão da educação superior. Os IFs não são universidades e não recebem tudo o que vale para elas.",
            x: [
              "Generalização. A equiparação não é para todos os efeitos. A carreira docente do IF é a EBTT (Lei 12.772), diferente do Magistério Superior, e a escolha de reitor segue regra própria (art. 12 da Lei 11.892).",
              "Restringe demais e muda o objeto. A lei não fala em pós-graduação; fala em regulação, avaliação e supervisão de toda a educação superior.",
              "O art. 207 da CF trata da autonomia das universidades, e a Lei 11.892 não estende essa autonomia aos IFs. A autonomia dos IFs para cursos tem limites próprios (§ 3º).",
              "Correta. É a redação literal do § 1º."
            ]
          },
          {
            q: "Nos termos do § 2º do art. 2º da Lei nº 11.892/2008, no âmbito de sua atuação, os Institutos Federais exercerão o papel de instituições:",
            o: [
              "Reguladoras e fiscalizadoras do exercício profissional dos egressos da educação profissional e tecnológica.",
              "Acreditadoras e certificadoras de competências profissionais.",
              "Responsáveis pelo Reconhecimento de Saberes e Competências (RSC) dos seus docentes, para fins de Retribuição por Titulação.",
              "Supervisoras das escolas técnicas estaduais e municipais situadas em sua área de atuação territorial."
            ],
            c: 1,
            e: "O § 2º permite ao IF certificar o que o trabalhador sabe, mesmo que tenha aprendido fora da escola. Fiscalizar profissões é papel dos conselhos profissionais; o RSC do professor está em outra lei.",
            x: [
              "Fiscalizar o exercício profissional é papel dos conselhos de classe (CREA, COREN etc.), não dos IFs.",
              "Correta. Redação literal do § 2º: acreditadoras e certificadoras de competências profissionais.",
              "Confusão de normas. O RSC existe, mas está na Lei 12.772/2012 (carreira EBTT) e vale para o professor. O § 2º trata da certificação de competências dos trabalhadores em geral.",
              "Invenção. A Lei 11.892 não dá aos IFs nenhuma supervisão sobre redes estaduais ou municipais. Essa supervisão cabe aos sistemas de ensino de cada ente (LDB)."
            ]
          },
          {
            q: "Sobre a autonomia dos Institutos Federais prevista no § 3º do art. 2º da Lei nº 11.892/2008, analise as afirmativas.\nI. Os Institutos Federais têm autonomia para criar e extinguir cursos, nos limites de sua área de atuação territorial.\nII. Os Institutos Federais podem registrar diplomas dos cursos por eles oferecidos, mediante autorização do Ministério da Educação.\nIII. Na oferta de cursos a distância, aplica-se a legislação específica.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "I e III, apenas.",
              "II e III, apenas.",
              "I, II e III."
            ],
            c: 1,
            e: "No § 3º, a autorização para registrar diplomas vem do Conselho Superior do próprio IF, e não do MEC. A afirmativa II troca a competência; I e III estão certas.",
            x: [
              "Incompleta. A III também está correta: o § 3º manda aplicar a legislação específica aos cursos a distância.",
              "Correta. I (criar e extinguir cursos nos limites territoriais) e III (EaD segue legislação específica) reproduzem o § 3º.",
              "A II está errada: troca o Conselho Superior pelo MEC. E deixa de fora a I, que está certa.",
              "A II está errada (troca de competência), então não pode ser \"todas\"."
            ]
          }
        ]
      },
      {
        t: "Bloco 2 · Finalidades, características e objetivos",
        arts: "arts. 6º e 7º",
        questoes: [
          {
            q: "Conforme o art. 7º, inciso I, da Lei nº 11.892/2008, é objetivo dos Institutos Federais ministrar educação profissional técnica de nível médio:",
            o: [
              "Exclusivamente na forma de cursos integrados, para os concluintes do ensino fundamental.",
              "Prioritariamente nas formas concomitante e subsequente, para os concluintes do ensino médio.",
              "Prioritariamente na forma de cursos integrados, apenas para os concluintes do ensino fundamental, vedada a oferta ao público da educação de jovens e adultos.",
              "Prioritariamente na forma de cursos integrados, para os concluintes do ensino fundamental e para o público da educação de jovens e adultos."
            ],
            c: 3,
            e: "Três palavras-chave do inciso I: 'prioritariamente', 'cursos integrados' e o público duplo (concluintes do fundamental e EJA).",
            x: [
              "Troca de 'prioritariamente' por 'exclusivamente' e corta o público da EJA. Concomitante e subsequente continuam permitidos; só não são a prioridade.",
              "Inverte a prioridade. A prioridade é o integrado, que pressupõe aluno que acabou o fundamental.",
              "Inventa uma vedação. A EJA está expressamente no inciso I (é a base do PROEJA).",
              "Correta. Redação do art. 7º, I."
            ]
          },
          {
            q: "Entre as alternativas abaixo, assinale a que corresponde a uma FINALIDADE e característica dos Institutos Federais (art. 6º da Lei nº 11.892/2008), e não a um dos seus objetivos (art. 7º).",
            o: [
              "Qualificar-se como centro de referência no apoio à oferta do ensino de ciências nas instituições públicas de ensino, oferecendo capacitação técnica e atualização pedagógica aos docentes das redes públicas de ensino.",
              "Ministrar cursos de formação inicial e continuada de trabalhadores, em todos os níveis de escolaridade, nas áreas da educação profissional e tecnológica.",
              "Desenvolver atividades de extensão de acordo com os princípios e finalidades da educação profissional e tecnológica.",
              "Ministrar em nível de educação superior cursos de licenciatura, sobretudo nas áreas de ciências e matemática."
            ],
            c: 0,
            e: "Regra prática: o art. 6º fala do que o IF É ou deve SE TORNAR (centro de excelência, centro de referência, integração e verticalização). O art. 7º fala do que o IF FAZ, quase sempre com o verbo 'ministrar' (cursos).",
            x: [
              "Correta. É o art. 6º, VI. 'Qualificar-se como' indica característica, típica do art. 6º.",
              "É objetivo: art. 7º, II (formação inicial e continuada, FIC).",
              "É objetivo: art. 7º, IV (extensão).",
              "É objetivo: art. 7º, VI, alínea b (licenciaturas)."
            ]
          },
          {
            q: "Considerando as finalidades e características dos Institutos Federais previstas no art. 6º da Lei nº 11.892/2008, analise as afirmativas.\nI. Constituir-se em centro de excelência na oferta do ensino de ciências, em geral, e de ciências aplicadas, em particular.\nII. Qualificar-se como centro de referência no apoio à oferta do ensino de ciências nas instituições privadas de ensino.\nIII. Promover a produção, o desenvolvimento e a transferência de tecnologias sociais, notadamente as voltadas à preservação do meio ambiente.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I e III, apenas.",
              "I, II e III."
            ],
            c: 2,
            e: "A II troca 'públicas' por 'privadas'. O apoio do IF ao ensino de ciências é para as instituições públicas e para os docentes das redes públicas (art. 6º, VI).",
            x: [
              "Incompleta: a III também está correta (art. 6º, IX).",
              "A II está errada (troca de público por privado) e falta a I, que está certa (art. 6º, V).",
              "Correta. I é o inciso V (centro de excelência) e III é o inciso IX (tecnologias sociais e meio ambiente).",
              "A II está errada, então não podem ser todas."
            ]
          },
          {
            q: "De acordo com o art. 7º, inciso VI, alínea b, da Lei nº 11.892/2008, os Institutos Federais devem ministrar cursos de licenciatura, bem como programas especiais de formação pedagógica, com vistas na formação de professores:",
            o: [
              "Exclusivamente para a educação profissional e tecnológica.",
              "Para a educação básica, sobretudo nas áreas de ciências e matemática, e para a educação profissional.",
              "Para a educação básica, sobretudo nas áreas de linguagens e ciências humanas.",
              "Para a educação superior, vedados os programas especiais de formação pedagógica."
            ],
            c: 1,
            e: "Ciências e matemática é o par que cai. E os programas especiais de formação pedagógica estão expressamente previstos: servem, por exemplo, para bacharéis e tecnólogos que dão aula no IF.",
            x: [
              "Restringe ('exclusivamente') e perde a educação básica, que é o foco principal da alínea b.",
              "Correta. Redação da alínea b: educação básica, sobretudo ciências e matemática, e educação profissional.",
              "Troca as áreas. A lei prioriza ciências e matemática, não linguagens e humanas.",
              "Erra o nível (a formação é para a educação básica e a profissional) e inventa uma vedação ao que a lei prevê."
            ]
          },
          {
            q: "Sobre os objetivos dos Institutos Federais previstos no art. 7º da Lei nº 11.892/2008, assinale a alternativa correta.",
            o: [
              "Os cursos de formação inicial e continuada de trabalhadores destinam-se apenas a quem já concluiu o ensino médio.",
              "Os Institutos Federais podem ofertar pós-graduação lato sensu, mas a pós-graduação stricto sensu é reservada às universidades federais.",
              "Os cursos de formação inicial e continuada de trabalhadores visam à capacitação, ao aperfeiçoamento, à especialização e à atualização de profissionais, em todos os níveis de escolaridade, nas áreas da educação profissional e tecnológica.",
              "A oferta de cursos de bacharelado e engenharia é vedada aos Institutos Federais, que devem concentrar a educação superior nos cursos superiores de tecnologia."
            ],
            c: 2,
            e: "O art. 7º, VI, autoriza toda a escada da educação superior: tecnologia (a), licenciatura (b), bacharelado e engenharia (c), especialização lato sensu (d) e mestrado e doutorado stricto sensu (e). É a verticalização na prática.",
            x: [
              "Restrição inventada. A FIC é 'em todos os níveis de escolaridade' (art. 7º, II).",
              "Errada: a alínea e do inciso VI prevê mestrado e doutorado (stricto sensu) nos IFs.",
              "Correta. Redação do art. 7º, II.",
              "Errada: a alínea c do inciso VI prevê bacharelado e engenharia."
            ]
          }
        ]
      },
      {
        t: "Bloco 3 · Percentuais de vagas",
        arts: "art. 8º",
        questoes: [
          {
            q: "Nos termos do art. 8º da Lei nº 11.892/2008, em cada exercício, o Instituto Federal deverá garantir:",
            o: [
              "O máximo de 50% de suas vagas para a educação profissional técnica de nível médio e o máximo de 20% para os cursos de licenciatura.",
              "O mínimo de 50% de suas vagas para a educação profissional técnica de nível médio e o mínimo de 20% para cursos de licenciatura e programas especiais de formação pedagógica.",
              "O mínimo de 50% de suas vagas para cursos técnicos integrados ao ensino médio e o mínimo de 20% para cursos superiores de tecnologia.",
              "O mínimo de 20% de suas vagas para a educação profissional técnica de nível médio e o mínimo de 50% para a formação de professores."
            ],
            c: 1,
            e: "O art. 8º não escreve 'técnico' nem 'licenciatura': remete ao art. 7º, I (técnico de nível médio, em todas as formas) e ao art. 7º, VI, b (licenciaturas e programas especiais de formação pedagógica). São mínimos, contados em cada exercício.",
            x: [
              "Troca 'mínimo' por 'máximo'. Os percentuais são pisos, não tetos.",
              "Correta. 50% para o art. 7º, I, e 20% para o art. 7º, VI, b.",
              "Restringe os 50% ao integrado (o integrado é só a forma prioritária) e troca as licenciaturas pelos cursos de tecnologia (alínea a, não b).",
              "Inverte os números: 50% é do técnico e 20% é da formação de professores."
            ]
          },
          {
            q: "De acordo com o § 2º do art. 8º da Lei nº 11.892/2008, nas regiões em que as demandas sociais pela formação em nível superior justificarem, o ajuste da oferta desse nível de ensino poderá ser autorizado:",
            o: [
              "Pelo Reitor, independentemente de anuência do Ministério da Educação, desde que ouvido o Colégio de Dirigentes.",
              "Pelo Ministério da Educação, por portaria, podendo ser reduzido o mínimo de vagas destinado à educação profissional técnica de nível médio.",
              "Pelo Conselho Superior do Instituto Federal, com anuência do Ministério da Educação, sem prejuízo do índice definido no caput do artigo.",
              "Pelo Colégio de Dirigentes, com anuência do Conselho Superior, permitida a redução do percentual destinado às licenciaturas."
            ],
            c: 2,
            e: "Três elementos do § 2º: quem decide (Conselho Superior), com quem (anuência do MEC) e o limite (sem prejuízo do índice do caput).",
            x: [
              "Troca de competência (Reitor) e retira a anuência do MEC. O Colégio de Dirigentes é órgão consultivo e nem aparece no art. 8º.",
              "Troca de competência e fere o limite: o ajuste não pode prejudicar o mínimo do caput.",
              "Correta. Redação do § 2º.",
              "Troca de competência e inventa a redução das licenciaturas, o que também prejudicaria o índice do caput."
            ]
          },
          {
            q: "Conforme o § 1º do art. 8º da Lei nº 11.892/2008, o cumprimento dos percentuais de vagas previstos no caput deverá observar:",
            o: [
              "O conceito de aluno-equivalente, conforme regulamentação a ser expedida pelo Ministério da Educação.",
              "O número de matrículas presenciais, excluídas as de cursos a distância.",
              "O número de vagas ofertadas nos processos seletivos, conforme regulamentação do Conselho Superior.",
              "O número de concluintes de cada curso ao final do exercício."
            ],
            c: 0,
            e: "Guarde o nome do conceito (aluno-equivalente) e quem regulamenta (o MEC). A conta não é a contagem simples de vagas ou matrículas.",
            x: [
              "Correta. Redação do § 1º.",
              "Inventa um critério e uma exclusão que a lei não prevê.",
              "Troca o critério e a competência para regulamentar (é o MEC, não o Conselho Superior).",
              "A lei não usa concluintes como base de cálculo."
            ]
          },
          {
            q: "Sobre os percentuais de vagas definidos no art. 8º da Lei nº 11.892/2008, analise as afirmativas.\nI. Os percentuais mínimos devem ser garantidos em cada exercício.\nII. O mínimo de 50% refere-se exclusivamente aos cursos técnicos de nível médio ofertados na forma integrada.\nIII. O mínimo de 20% destina-se ao previsto na alínea b do inciso VI do art. 7º, que trata dos cursos de licenciatura e dos programas especiais de formação pedagógica.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I, II e III.",
              "I e III, apenas."
            ],
            c: 3,
            e: "A II é a pegadinha do 'integrado': os 50% são de toda a educação profissional técnica de nível médio do art. 7º, I. O integrado é a forma prioritária, não a única que conta.",
            x: [
              "Incompleta: a III também está correta.",
              "A II está errada e falta a I, que está certa ('em cada exercício').",
              "A II está errada, então não podem ser todas.",
              "Correta. I ('em cada exercício') e III (remissão ao art. 7º, VI, b) reproduzem o caput."
            ]
          },
          {
            q: "Em determinado exercício, um Instituto Federal teve o equivalente a 10.000 vagas, calculadas pelo conceito de aluno-equivalente: 4.500 em educação profissional técnica de nível médio, 2.500 em licenciaturas e 3.000 nos demais cursos. À luz do art. 8º da Lei nº 11.892/2008, é correto afirmar que o Instituto:",
            o: [
              "Cumpriu os dois percentuais mínimos previstos na lei.",
              "Descumpriu o mínimo destinado à educação profissional técnica de nível médio, embora tenha cumprido o mínimo destinado às licenciaturas.",
              "Cumpriu o mínimo destinado à educação profissional técnica de nível médio, mas descumpriu o mínimo destinado às licenciaturas.",
              "Agiu regularmente, pois o Conselho Superior, com anuência do MEC, pode reduzir o mínimo da educação profissional técnica de nível médio quando a demanda por ensino superior justificar."
            ],
            c: 1,
            e: "Técnico: 4.500 de 10.000 = 45%, abaixo do mínimo de 50%. Licenciaturas: 2.500 de 10.000 = 25%, acima do mínimo de 20%. O ajuste do § 2º não pode prejudicar o índice do caput.",
            x: [
              "Errada: 45% fica abaixo do mínimo de 50%.",
              "Correta. 45% no técnico (descumpre) e 25% nas licenciaturas (cumpre).",
              "Inverte: quem ficou abaixo foi o técnico; as licenciaturas passaram do mínimo.",
              "O § 2º permite ajustar a oferta de ensino superior, mas sem prejuízo do índice do caput. Não serve para reduzir os 50%."
            ]
          }
        ]
      },
      {
        t: "Bloco 4 · Estrutura e dirigentes",
        arts: "arts. 9º a 13",
        questoes: [
          {
            q: "Segundo o art. 10 da Lei nº 11.892/2008, quanto à administração dos Institutos Federais, é correto afirmar que:",
            o: [
              "Seus órgãos superiores são o Colégio de Dirigentes, de caráter consultivo, e o Conselho Superior, de caráter consultivo e deliberativo, ambos presididos pelo Reitor.",
              "O Colégio de Dirigentes tem caráter deliberativo, e o Conselho Superior, caráter apenas consultivo.",
              "O Colégio de Dirigentes é presidido pelo Reitor, e o Conselho Superior é presidido por membro eleito entre seus pares.",
              "O Colégio de Dirigentes é composto pelo Reitor, pelos Pró-Reitores e por representantes dos docentes e dos discentes."
            ],
            c: 0,
            e: "Colégio de Dirigentes: só consultivo, só gestores (Reitor, Pró-Reitores e Diretores-Gerais). Conselho Superior: consultivo e deliberativo, com toda a comunidade e a sociedade. O Reitor preside os dois.",
            x: [
              "Correta. Art. 10, caput e §§ 1º a 3º.",
              "Inverte as naturezas. Quem delibera é o Conselho Superior; o Colégio de Dirigentes só aconselha.",
              "Troca a presidência. O Reitor preside os dois órgãos (§ 1º).",
              "Mistura as composições. Docentes e discentes ficam no Conselho Superior; o Colégio de Dirigentes reúne Reitor, Pró-Reitores e Diretores-Gerais dos campi."
            ]
          },
          {
            q: "De acordo com o art. 12 da Lei nº 11.892/2008, com a redação dada pela Lei nº 15.367/2026, os Reitores dos Institutos Federais serão nomeados:",
            o: [
              "Pelo Ministro da Educação, a partir de lista tríplice elaborada pelo Conselho Superior.",
              "Pelo Presidente da República, para mandato de 4 anos, permitidas duas reconduções, após consulta à comunidade escolar.",
              "Pelo Presidente da República, após consulta à comunidade escolar, atribuindo-se o peso de 70% à manifestação do corpo docente.",
              "Pelo Presidente da República, para mandato de 4 anos, permitida uma recondução, após consulta à comunidade escolar com peso de 1/3 para cada segmento (docentes, técnico-administrativos e discentes), devendo ser escolhido o candidato mais votado."
            ],
            c: 3,
            e: "Nos IFs a consulta é paritária (1/3 por segmento). A Lei 15.367/2026 deixou expresso que deve ser nomeado o candidato com o maior número de votos.",
            x: [
              "Troca a autoridade (é o Presidente da República) e usa a lista tríplice, que não existe nos IFs e foi extinta também nas universidades pela Lei 15.367/2026.",
              "Troca o número de reconduções. É uma só.",
              "Usa o peso de 70% para docentes, regra antiga das universidades federais. Nos IFs os pesos são iguais: 1/3 para cada segmento.",
              "Correta. Art. 12, caput, na redação da Lei 15.367/2026."
            ]
          },
          {
            q: "Conforme o § 1º do art. 12 da Lei nº 11.892/2008, em sua redação vigente, poderão candidatar-se ao cargo de Reitor:",
            o: [
              "Quaisquer servidores efetivos do Instituto Federal, docentes ou técnico-administrativos de nível superior, com o mínimo de 5 anos de efetivo exercício.",
              "Os docentes com o mínimo de 3 anos de efetivo exercício na instituição que possuam o título de doutor.",
              "Os docentes do Quadro de Pessoal Ativo Permanente de qualquer dos campi, com o mínimo de 5 anos de efetivo exercício em instituição federal de educação profissional e tecnológica, que possuam o título de doutor ou estejam posicionados na Classe C, nível 4, ou na Classe Titular da carreira EBTT.",
              "Os docentes com título de mestre e o mínimo de 5 anos de efetivo exercício em qualquer instituição pública de ensino."
            ],
            c: 2,
            e: "Reitor: só docente, 5 anos em instituição federal de EPT e doutorado OU posição alta na carreira. A Lei 15.367/2026 trocou a referência antiga (classes DIV ou DV, ou Professor Associado) por Classe C, nível 4, ou Titular.",
            x: [
              "Mistura com a regra do Diretor-Geral e dos Pró-Reitores, que admite técnico-administrativo de nível superior. Para Reitor, só docente.",
              "Troca o tempo: são 5 anos, e em instituição federal de educação profissional e tecnológica, não só na própria instituição.",
              "Correta. Art. 12, § 1º, I e II, na redação da Lei 15.367/2026.",
              "Rebaixa o título (mestrado não basta sozinho) e amplia o local de exercício para 'qualquer instituição pública de ensino'."
            ]
          },
          {
            q: "Nos termos do art. 13 da Lei nº 11.892/2008, os campi que integram os Institutos Federais serão dirigidos por Diretores-Gerais:",
            o: [
              "Nomeados pelo Presidente da República, após consulta à comunidade do campus.",
              "Nomeados pelo Reitor, para mandato de 4 anos, permitida uma recondução, após processo de consulta à comunidade do respectivo campus, com peso de 1/3 para cada segmento.",
              "De livre nomeação e exoneração pelo Reitor, sem necessidade de consulta à comunidade.",
              "Eleitos pelo Conselho Superior entre os servidores do campus, para mandato de 2 anos."
            ],
            c: 1,
            e: "Mesma lógica do Reitor, um degrau abaixo: quem nomeia é o Reitor, depois de consulta ao campus, com mandato de 4 anos, uma recondução e pesos iguais.",
            x: [
              "Troca a autoridade. O Presidente nomeia o Reitor; o Diretor-Geral é nomeado pelo Reitor.",
              "Correta. Art. 13, caput.",
              "Tira a consulta à comunidade, que é obrigatória.",
              "Inventa eleição pelo Conselho Superior e muda o mandato (são 4 anos)."
            ]
          },
          {
            q: "Sobre a estrutura dos Institutos Federais na Lei nº 11.892/2008, analise as afirmativas.\nI. Podem candidatar-se a Diretor-Geral de campus servidores técnico-administrativos efetivos com formação de nível superior, desde que atendidos os demais requisitos legais.\nII. Os Pró-Reitores são nomeados pelo Presidente da República.\nIII. Cada Instituto Federal terá proposta orçamentária anual identificada para cada campus e para a reitoria, exceto no que diz respeito a pessoal, encargos sociais e benefícios aos servidores.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I, II e III.",
              "I e III, apenas."
            ],
            c: 3,
            e: "Quem nomeia quem: Presidente → Reitor; Reitor → Pró-Reitores e Diretores-Gerais. E o orçamento é separado por campus e reitoria, mas pessoal, encargos e benefícios ficam fora dessa separação (art. 9º).",
            x: [
              "Incompleta: a III também está correta (art. 9º).",
              "A II está errada (Pró-Reitores são nomeados pelo Reitor, art. 11, § 3º) e falta a I.",
              "A II está errada, então não podem ser todas.",
              "Correta. I é o art. 13, § 1º; III é o art. 9º."
            ]
          }
        ]
      }
    ]
  },
  l12772: {
    blocos: [
      {
        t: "Bloco 1 · Estrutura da carreira e ingresso",
        arts: "arts. 1º, 10 e 11, com a Lei 15.141/2025",
        questoes: [
          {
            q: "De acordo com a Lei nº 12.772/2012, em sua redação vigente, a Carreira de Magistério do Ensino Básico, Técnico e Tecnológico:",
            o: [
              "É estruturada nas classes D I, D II, D III, D IV e Titular, com ingresso no nível 1 da Classe D I.",
              "É estruturada nas classes A, B, C e Titular, e o ingresso ocorre sempre no primeiro nível da classe inicial, mediante aprovação em concurso público de provas ou de provas e títulos.",
              "É estruturada nas classes A, B, C e D, e o ingresso pode ocorrer em qualquer classe, conforme a titulação do candidato aprovado.",
              "É estruturada nas classes A, B, C e Titular, e o candidato com título de doutor ingressa diretamente na Classe B."
            ],
            c: 1,
            e: "A Lei 15.141/2025 trocou as classes D I a D IV pelas classes A, B, C e Titular. O que não mudou: o ingresso é sempre no primeiro nível da classe inicial, qualquer que seja a titulação.",
            x: [
              "Estrutura antiga, anterior à Lei 15.141/2025.",
              "Correta. Art. 1º, § 3º, e art. 10, na redação da Lei 15.141/2025.",
              "Duas trocas: 'D' é a última classe do Magistério Superior, não do EBTT, e não existe ingresso por titulação.",
              "Não existe ingresso acelerado por titulação. O doutorado conta para a RT (remuneração) e é exigido para chegar a Titular, mas a entrada é sempre na classe inicial."
            ]
          },
          {
            q: "Sobre o cargo isolado de Professor Titular-Livre do Ensino Básico, Técnico e Tecnológico, previsto na Lei nº 12.772/2012, é correto afirmar que:",
            o: [
              "Corresponde à última classe da carreira EBTT, alcançada por promoção a partir da Classe C.",
              "Exige título de doutor e, no mínimo, 5 anos de experiência na área de conhecimento exigida no concurso.",
              "Seu concurso é avaliado por comissão composta majoritariamente por membros da própria instituição.",
              "É provido por concurso que exige título de doutor e 10 anos de experiência ou de obtenção do título de doutor, ambos na área de conhecimento exigida no concurso."
            ],
            c: 3,
            e: "Não confunda a Classe Titular (topo da carreira, alcançado por promoção) com o cargo isolado de Titular-Livre (concurso próprio, doutor + 10 anos, banca com pelo menos 75% de membros externos).",
            x: [
              "Confunde o cargo isolado com a Classe Titular da carreira. O Titular-Livre é cargo à parte, com concurso próprio.",
              "Troca o prazo: são 10 anos, não 5.",
              "Inverte a regra: a comissão deve ter pelo menos 75% de membros externos à instituição.",
              "Correta. Art. 11 da Lei 12.772."
            ]
          },
          {
            q: "Para o ingresso no cargo de Professor do Ensino Básico, Técnico e Tecnológico, a Lei nº 12.772/2012 exige, no concurso público:",
            o: [
              "Diploma de curso superior em nível de graduação.",
              "Título de mestre, no mínimo, na área do concurso.",
              "Certificado de especialização lato sensu ou de licenciatura plena.",
              "Título de doutor, quando o regime de trabalho for de dedicação exclusiva."
            ],
            c: 0,
            e: "O piso legal do EBTT é a graduação. A pós-graduação pesa na prova de títulos e na RT, mas não é requisito legal de ingresso.",
            x: [
              "Correta. Art. 10, § 1º.",
              "Requisito inventado para o EBTT. A lei exige graduação.",
              "Requisito inventado. Licenciatura também não é exigida por lei; bacharéis e tecnólogos podem ingressar.",
              "Regime de trabalho não altera o requisito de titulação para ingresso."
            ]
          },
          {
            q: "O Plano de Carreiras e Cargos de Magistério Federal, instituído pela Lei nº 12.772/2012, compreende:",
            o: [
              "Apenas a Carreira de Magistério Superior e a Carreira de Magistério do Ensino Básico, Técnico e Tecnológico.",
              "As carreiras de magistério e o Plano de Carreira dos Cargos Técnico-Administrativos em Educação.",
              "A Carreira de Magistério Superior, o cargo isolado de Professor Titular-Livre do Magistério Superior, a Carreira de Magistério do Ensino Básico, Técnico e Tecnológico e o cargo isolado de Professor Titular-Livre do Ensino Básico, Técnico e Tecnológico.",
              "A Carreira de Magistério do Ensino Básico, Técnico e Tecnológico, de existência exclusiva nos Institutos Federais."
            ],
            c: 2,
            e: "Quatro itens no art. 1º: duas carreiras (Superior e EBTT) e dois cargos isolados de Titular-Livre, um para cada.",
            x: [
              "Incompleta: deixa de fora os dois cargos isolados de Titular-Livre.",
              "Os técnico-administrativos têm plano próprio (Lei 11.091/2005), fora da Lei 12.772.",
              "Correta. Art. 1º, incisos I a IV.",
              "O EBTT não é exclusivo dos IFs: também existe no Colégio Pedro II, nas escolas técnicas vinculadas e em colégios de aplicação das universidades."
            ]
          },
          {
            q: "Na reestruturação da Carreira EBTT promovida pela Lei nº 15.141/2025, os docentes posicionados nos níveis da antiga Classe D IV passaram a corresponder aos níveis da:",
            o: [
              "Classe Titular.",
              "Classe B.",
              "Classe A.",
              "Classe C."
            ],
            c: 3,
            e: "Correlação: D IV (1 a 4) → C (1 a 4); D III (1 a 4) → B (1 a 4); as classes de entrada antigas (D I e D II) deram lugar à Classe A; Titular continua Titular.",
            x: [
              "Titular continuou Titular. D IV é a classe anterior ao topo, que agora se chama C.",
              "B corresponde à antiga D III.",
              "A é a nova classe de entrada, no lugar das antigas D I e D II.",
              "Correta. D IV → C, com os mesmos quatro níveis."
            ]
          }
        ]
      },
      {
        t: "Bloco 2 · Progressão e promoção",
        arts: "art. 14, com as Leis 15.141/2025 e 15.367/2026",
        questoes: [
          {
            q: "Conforme o art. 14, § 3º, da Lei nº 12.772/2012, em sua redação vigente, constitui critério de promoção na Carreira de Magistério do Ensino Básico, Técnico e Tecnológico:",
            o: [
              "Para a Classe B, o interstício mínimo de 24 meses no último nível da classe anterior e a obtenção do título de mestre.",
              "Para a Classe C, o interstício mínimo de 24 meses no último nível da classe anterior, a aprovação em avaliação de desempenho e a obtenção do título de doutor.",
              "Para a Classe B, o interstício mínimo de 36 meses no último nível da classe anterior e a aprovação em processo de avaliação de desempenho.",
              "Para a Classe Titular, o interstício mínimo de 36 meses no último nível da Classe C e a aprovação em avaliação de desempenho, dispensado o doutorado para quem possuir RSC-III."
            ],
            c: 2,
            e: "Promoções no EBTT: para B, 36 meses + avaliação; para C, 24 meses + avaliação; para Titular, 24 meses + doutorado + avaliação + memorial ou tese. Doutorado só aparece na promoção para Titular.",
            x: [
              "Troca o prazo (são 36 meses para B) e inventa a exigência de mestrado.",
              "Mistura com o Magistério Superior, em que a promoção para Associado (Classe C) exige doutorado. No EBTT, a Classe C exige só 24 meses e avaliação.",
              "Correta. Art. 14, § 3º, I, na redação da Lei 15.141/2025.",
              "Para Titular o interstício é de 24 meses, e o RSC não serve para cumprir requisito de promoção (art. 19)."
            ]
          },
          {
            q: "Nos termos do art. 14 da Lei nº 12.772/2012, a progressão na Carreira de Magistério do Ensino Básico, Técnico e Tecnológico:",
            o: [
              "É a passagem para o nível de vencimento imediatamente superior dentro de uma mesma classe e exige o interstício de 24 meses de efetivo exercício em cada nível e a aprovação em avaliação de desempenho individual.",
              "É a passagem de uma classe para outra subsequente e exige o interstício de 24 meses no último nível da classe anterior.",
              "É a passagem para o nível imediatamente superior dentro da mesma classe e exige o interstício de 18 meses de efetivo exercício em cada nível.",
              "Ocorre automaticamente pelo decurso do tempo, independentemente de avaliação de desempenho."
            ],
            c: 0,
            e: "Progressão = dentro da classe (nível para nível). Promoção = de uma classe para a seguinte. Progressão: 24 meses em cada nível + avaliação.",
            x: [
              "Correta. Art. 14, §§ 1º e 2º.",
              "Essa é a definição de promoção, não de progressão.",
              "Troca o prazo: são 24 meses.",
              "Não existe progressão automática: a avaliação de desempenho é requisito."
            ]
          },
          {
            q: "Segundo o art. 14, § 3º, inciso III, da Lei nº 12.772/2012, com a redação dada pela Lei nº 15.367/2026, a promoção para a Classe Titular da carreira EBTT exige, além do interstício mínimo de 24 meses no último nível da classe anterior:",
            o: [
              "Título de mestre acompanhado de RSC-III, que equivale ao doutorado para todos os fins.",
              "Título de doutor e aprovação em avaliação de desempenho, dispensada a apresentação de memorial.",
              "Aprovação em avaliação de desempenho conduzida por comissão composta majoritariamente por docentes da própria instituição.",
              "Título de doutor, aprovação em processo de avaliação de desempenho e aprovação de memorial ou defesa de tese acadêmica inédita."
            ],
            c: 3,
            e: "Titular: 24 meses + doutorado + avaliação + memorial ou tese inédita, com comissão de pelo menos 75% de membros externos (§ 5º). O RSC-III equivale ao doutorado só para a RT, nunca para promoção.",
            x: [
              "O RSC vale só para a Retribuição por Titulação. O art. 19 proíbe usá-lo para cumprir requisito de promoção.",
              "Remove o memorial ou a tese, que são exigidos.",
              "Inverte a regra: a comissão tem no mínimo 75% de membros externos à instituição.",
              "Correta. Art. 14, § 3º, III."
            ]
          },
          {
            q: "Sobre o desenvolvimento na Carreira de Magistério do Ensino Básico, Técnico e Tecnológico (art. 14 da Lei nº 12.772/2012), analise as afirmativas.\nI. A promoção para a Classe C exige a obtenção do título de doutor.\nII. Os cursos de mestrado e doutorado, para os fins da carreira, somente serão considerados se credenciados pelo Conselho Nacional de Educação e, quando realizados no exterior, revalidados por instituição nacional competente.\nIII. O processo de avaliação para acesso à Classe Titular será realizado por comissão especial composta por, no mínimo, 75% de profissionais externos à instituição.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I e II, apenas.",
              "I, II e III."
            ],
            c: 1,
            e: "A I é a pegadinha da carreira vizinha: no Magistério Superior, virar Associado (Classe C) exige doutorado; no EBTT, não.",
            x: [
              "A I está errada (regra do Magistério Superior, não do EBTT).",
              "Correta. II é o § 6º e III é o § 5º do art. 14.",
              "A I está errada e falta a III.",
              "A I está errada, então não podem ser todas."
            ]
          },
          {
            q: "Considere um docente que ingressou na carreira EBTT na estrutura vigente, obteve o doutorado logo no início e foi aprovado em todas as avaliações nos prazos mínimos. Pelos interstícios da Lei nº 12.772/2012 (Classe A com nível único; Classes B e C com quatro níveis cada), ele poderá chegar à Classe Titular, no mínimo, após:",
            o: [
              "13 anos.",
              "16 anos.",
              "19 anos.",
              "21 anos."
            ],
            c: 2,
            e: "Conta: 36 meses na Classe A + 4 níveis × 24 meses na Classe B + 4 níveis × 24 meses na Classe C = 36 + 96 + 96 = 228 meses = 19 anos. Repare que os primeiros 3 anos coincidem com o estágio probatório.",
            x: [
              "Curto demais: só a Classe A e a Classe B já somam 11 anos (36 + 96 meses).",
              "Esquece parte dos interstícios. Refaça: 3 anos (A) + 8 anos (B) + 8 anos (C).",
              "Correta. 3 + 8 + 8 = 19 anos.",
              "Soma interstícios a mais. A Classe A tem nível único, com 36 meses."
            ]
          }
        ]
      },
      {
        t: "Bloco 3 · Remuneração, RT e RSC",
        arts: "arts. 16 a 19",
        questoes: [
          {
            q: "De acordo com o art. 18 da Lei nº 12.772/2012, quanto ao Reconhecimento de Saberes e Competências (RSC) na carreira EBTT, é correto afirmar que:",
            o: [
              "O diploma de graduação somado ao RSC-I equivale à titulação de mestre.",
              "O certificado de especialização somado ao RSC-II equivale à titulação de doutor.",
              "A titulação de mestre somada ao RSC-III equivale à de doutor, para fins de percepção da RT e de promoção à Classe Titular.",
              "O certificado de pós-graduação lato sensu somado ao RSC-II equivale à titulação de mestre, exclusivamente para fins de percepção da Retribuição por Titulação."
            ],
            c: 3,
            e: "Escada do RSC (sempre um degrau acima, só para RT): graduação + RSC-I = especialização; lato sensu + RSC-II = mestrado; mestrado + RSC-III = doutorado.",
            x: [
              "Pula um degrau: graduação + RSC-I equivale a especialização.",
              "Pula um degrau: lato sensu + RSC-II equivale a mestrado.",
              "A equivalência vale só para RT. O art. 19 proíbe usar o RSC para cumprir requisito de promoção.",
              "Correta. Art. 18, § 2º, II."
            ]
          },
          {
            q: "Conforme o art. 16 da Lei nº 12.772/2012, a remuneração dos docentes do Plano de Carreiras e Cargos de Magistério Federal é composta de:",
            o: [
              "Vencimento Básico e Gratificação de Desempenho de Atividade Docente.",
              "Vencimento Básico e Retribuição por Titulação.",
              "Subsídio fixado em parcela única, vedado o acréscimo de gratificações.",
              "Vencimento Básico, Retribuição por Titulação e Gratificação de Dedicação Exclusiva, paga como parcela autônoma."
            ],
            c: 1,
            e: "Duas parcelas: VB (Anexo III) e RT (art. 17, Anexo IV). O regime de trabalho (20h, 40h, DE) se reflete nas tabelas de valores, e não numa gratificação à parte.",
            x: [
              "Não há gratificação de desempenho na estrutura do art. 16.",
              "Correta. Art. 16, incisos I e II.",
              "Docente federal não recebe por subsídio; recebe VB + RT.",
              "Inventa uma gratificação autônoma de DE. A DE aparece nos valores das tabelas, conforme o regime."
            ]
          },
          {
            q: "Sobre a Retribuição por Titulação (RT), prevista no art. 17 da Lei nº 12.772/2012, assinale a alternativa correta.",
            o: [
              "É devida de acordo com a carreira, o cargo, a classe, o nível e a titulação comprovada, e os valores referentes a titulações diferentes não são cumulativos.",
              "É cumulativa: o docente com mestrado e doutorado recebe a soma das duas retribuições.",
              "Não integra, em nenhuma hipótese, os proventos de aposentadoria e as pensões.",
              "Tem valor único para cada titulação, independentemente da classe e do nível do docente."
            ],
            c: 0,
            e: "RT: varia por carreira, cargo, classe, nível e titulação; não acumula (vale a maior); entra nos proventos se o título foi obtido antes da aposentadoria.",
            x: [
              "Correta. Art. 17, caput e § 2º.",
              "Contraria o § 2º: as RTs não são cumulativas.",
              "Contraria o § 1º: a RT entra no cálculo de proventos e pensões, se o título foi obtido antes da inativação.",
              "A RT também varia com a classe e o nível."
            ]
          },
          {
            q: "Sobre o Reconhecimento de Saberes e Competências (RSC) na Lei nº 12.772/2012, analise as afirmativas.\nI. O RSC é concedido pela instituição federal de ensino, em três níveis: RSC-I, RSC-II e RSC-III.\nII. O RSC está previsto para a carreira EBTT, e não para a Carreira de Magistério Superior.\nIII. O RSC pode ser utilizado para equiparar titulação e cumprir os requisitos de promoção à Classe Titular.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I e II, apenas.",
              "I, II e III."
            ],
            c: 2,
            e: "O art. 19 é taxativo: em nenhuma hipótese o RSC serve para cumprir requisito de promoção. E o RSC dos docentes é exclusivo do EBTT (o RSC dos técnico-administrativos é outra coisa, criado pela Lei 15.367/2026 na Lei 11.091).",
            x: [
              "Incompleta: a II também está correta.",
              "A III está errada (art. 19) e falta a I.",
              "Correta. I e II reproduzem o art. 18.",
              "A III está errada, então não podem ser todas."
            ]
          },
          {
            q: "Um professor EBTT possui graduação e um MBA (pós-graduação lato sensu) e obteve o RSC-II. À luz da Lei nº 12.772/2012, ele:",
            o: [
              "Receberá a RT correspondente à especialização, pois o RSC-II exige título de mestre.",
              "Receberá a RT correspondente ao mestrado.",
              "Receberá a RT correspondente ao doutorado.",
              "Receberá a RT correspondente ao mestrado e poderá usar essa equivalência para cumprir requisitos de promoção."
            ],
            c: 1,
            e: "Lato sensu + RSC-II = mestrado, só para RT. Para RT de doutorado, precisaria do mestrado + RSC-III.",
            x: [
              "Erra o requisito: quem exige mestrado é o RSC-III. Para o RSC-II, a base é o lato sensu.",
              "Correta. Art. 18, § 2º, II.",
              "Pula um degrau: doutorado só com mestrado + RSC-III.",
              "A equivalência não serve para promoção (art. 19)."
            ]
          }
        ]
      },
      {
        t: "Bloco 4 · Regimes de trabalho e dedicação exclusiva",
        arts: "arts. 20 a 22",
        questoes: [
          {
            q: "Quanto aos regimes de trabalho dos professores das instituições federais de ensino, previstos no art. 20 da Lei nº 12.772/2012, é correto afirmar que:",
            o: [
              "São submetidos a 40 horas semanais em tempo integral com dedicação exclusiva ou a 20 horas semanais em tempo parcial, admitindo-se, excepcionalmente, 40 horas sem dedicação exclusiva, em dois turnos diários completos, para áreas com características específicas, mediante aprovação do órgão colegiado superior competente.",
              "Há três regimes ordinários (20 horas, 40 horas e dedicação exclusiva), cuja escolha cabe livremente ao docente no momento da posse.",
              "O regime de 40 horas sem dedicação exclusiva é excepcional e depende de autorização do Ministério da Educação.",
              "O regime de dedicação exclusiva corresponde a 44 horas semanais, distribuídas em três turnos."
            ],
            c: 0,
            e: "Regra: DE (40h) ou 20h. Exceção: 40h sem DE, em dois turnos completos, para áreas específicas, aprovada pelo colegiado superior da própria instituição.",
            x: [
              "Correta. Art. 20, caput e § 1º.",
              "Os regimes ordinários são dois; o de 40h sem DE é excepcional e depende de aprovação institucional, não de escolha livre.",
              "Troca a competência: quem aprova é o órgão colegiado superior da IFE, não o MEC.",
              "Inventa carga e turnos: a DE é de 40 horas semanais."
            ]
          },
          {
            q: "Em relação às atividades remuneradas admitidas no regime de dedicação exclusiva, a Lei nº 12.772/2012 estabelece que:",
            o: [
              "A participação em projetos institucionais e em colaboração esporádica de natureza científica ou tecnológica não pode exceder 120 horas anuais.",
              "A participação remunerada em palestras e conferências não tem limite de horas, desde que fora do horário de trabalho.",
              "Considera-se esporádica a participação remunerada em palestras e conferências que não exceda 30 horas semanais.",
              "Considera-se esporádica a participação remunerada em palestras, conferências e atividades artísticas ou culturais que não exceda 30 horas anuais, e as atividades em projetos institucionais e de colaboração esporádica não podem exceder 8 horas semanais ou 416 horas anuais."
            ],
            c: 3,
            e: "Dois limites: palestras (inciso VIII) até 30 horas por ANO (§ 1º); projetos e colaboração (incisos XI e XII) até 8 horas por semana ou 416 por ano (§ 4º).",
            x: [
              "Limite antigo. A Lei 13.243/2016 trocou as 120 horas por 8 horas semanais ou 416 anuais.",
              "Existe limite: 30 horas anuais (§ 1º).",
              "Troca 'anuais' por 'semanais'.",
              "Correta. Art. 21, §§ 1º e 4º."
            ]
          },
          {
            q: "Assinale a alternativa que NÃO corresponde a uma percepção admitida pelo art. 21 da Lei nº 12.772/2012 para o professor em regime de dedicação exclusiva.",
            o: [
              "Gratificação por Encargo de Curso ou Concurso.",
              "Direitos autorais ou direitos de propriedade intelectual.",
              "Remuneração por aulas ministradas regularmente em instituição privada de ensino superior, em horário que não coincida com o da instituição federal.",
              "Bolsa de pesquisa paga por agência oficial de fomento."
            ],
            c: 2,
            e: "A DE impede outra atividade remunerada, pública ou privada, salvo as exceções do art. 21. Dar aulas regularmente em outra instituição não está entre elas, seja qual for o horário.",
            x: [
              "Admitida: art. 21, IX.",
              "Admitidos: art. 21, VI.",
              "Correta (é a que NÃO é admitida). Vínculo regular remunerado é vedado pelo art. 20, § 2º, mesmo fora do horário.",
              "Admitida: art. 21, III."
            ]
          },
          {
            q: "De acordo com o art. 20, § 4º, da Lei nº 12.772/2012, o professor em regime de dedicação exclusiva, desde que não ocupe cargo em comissão ou função de confiança:",
            o: [
              "Está proibido, em qualquer hipótese, de participar de fundações de apoio.",
              "Poderá participar dos órgãos de direção de fundação de apoio, sendo vedada qualquer remuneração por ela paga.",
              "Poderá participar dos órgãos de direção de fundação de apoio, com remuneração paga pela fundação.",
              "Poderá ocupar o cargo de dirigente máximo de fundação de apoio, independentemente de deliberação do Conselho Superior."
            ],
            c: 1,
            e: "Na fundação de apoio: participar da direção, sim, mas sem remuneração; ser dirigente máximo, só com deliberação do Conselho Superior.",
            x: [
              "A lei permite expressamente, com condições.",
              "Correta. Art. 20, § 4º, I.",
              "Inverte a condição: é vedada a remuneração pela fundação.",
              "Tira a condição: precisa de deliberação do Conselho Superior (§ 4º, II)."
            ]
          },
          {
            q: "Sobre os regimes de trabalho na Lei nº 12.772/2012, analise as afirmativas.\nI. É vedada a mudança de regime de trabalho ao docente em estágio probatório.\nII. Os docentes em regime de 20 horas poderão ser temporariamente vinculados ao regime de 40 horas sem dedicação exclusiva para ocupar cargo de direção, função gratificada ou coordenação de curso, entre outras hipóteses.\nIII. No caso de afastamento com percepção de vencimentos, a mudança de regime somente será autorizada após decorrido prazo igual ao do afastamento.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "I e II, apenas.",
              "I, II e III.",
              "II e III, apenas."
            ],
            c: 3,
            e: "A I é texto revogado: o art. 22, § 2º, que vedava mudança de regime no estágio probatório, foi revogado pela Lei 13.325/2016.",
            x: [
              "A I está revogada.",
              "A I está revogada e falta a III.",
              "A I está revogada, então não podem ser todas.",
              "Correta. II é o art. 20, § 3º, e III é o art. 22, § 3º."
            ]
          }
        ]
      }
    ]
  },
  ldb: {
    blocos: [
      {
        t: "Modo rápido · Pegadinhas da LDB",
        arts: "arts. 3º a 67",
        questoes: [
          {
            q: "Quanto à organização da educação nacional, conforme os arts. 10 e 11 da LDB (Lei nº 9.394/1996), é correto afirmar que:",
            o: [
              "Os Municípios incumbir-se-ão de oferecer, com prioridade, o ensino médio.",
              "Os Estados incumbir-se-ão de assegurar o ensino fundamental e oferecer, com prioridade, o ensino médio, e os Municípios, de oferecer a educação infantil em creches e pré-escolas e, com prioridade, o ensino fundamental.",
              "A União incumbir-se-á de oferecer, com prioridade, a educação infantil.",
              "Os Estados incumbir-se-ão de oferecer, com prioridade, a educação infantil, e os Municípios, o ensino médio."
            ],
            c: 1,
            e: "Estados: asseguram o fundamental e priorizam o médio. Municípios: educação infantil (creche e pré-escola) e, com prioridade, o fundamental. A União coordena a política nacional e organiza o sistema federal.",
            x: [
              "Troca o ente: a prioridade do ensino médio é dos Estados.",
              "Correta. Art. 10, VI, e art. 11, V.",
              "A educação infantil é incumbência dos Municípios; a União coordena e presta assistência técnica e financeira.",
              "Inverte as incumbências de Estados e Municípios."
            ]
          },
          {
            q: "Conforme o art. 26-A da LDB, com a redação da Lei nº 11.645/2008:",
            o: [
              "Nos estabelecimentos de ensino fundamental e de ensino médio, públicos e privados, torna-se obrigatório o estudo da história e cultura afro-brasileira e indígena, ministrado no âmbito de todo o currículo escolar, em especial nas áreas de educação artística e de literatura e história brasileiras.",
              "O estudo da história e cultura afro-brasileira e indígena é obrigatório apenas nos estabelecimentos públicos de ensino.",
              "O estudo da história e cultura afro-brasileira e indígena deve ser ministrado como disciplina específica e obrigatória no ensino médio.",
              "A obrigatoriedade alcança todos os níveis, da educação infantil à educação superior."
            ],
            c: 0,
            e: "Art. 26-A: fundamental e médio, públicos E privados, em todo o currículo, especialmente educação artística, literatura e história brasileiras. A Lei 10.639/2003 trouxe a cultura afro-brasileira; a 11.645/2008 acrescentou a indígena.",
            x: [
              "Correta. Art. 26-A, caput e § 2º.",
              "Restringe ao público. A lei inclui expressamente os privados.",
              "Não é disciplina específica: o conteúdo atravessa todo o currículo.",
              "Amplia demais: a lei fala em ensino fundamental e médio."
            ]
          },
          {
            q: "Nos termos do art. 36-C da LDB, a educação profissional técnica de nível médio articulada será desenvolvida de forma:",
            o: [
              "Concomitante, com matrícula única, oferecida somente a quem já tenha concluído o ensino médio.",
              "Subsequente, oferecida a quem esteja cursando o ensino médio, com matrículas distintas.",
              "Integrada, oferecida somente a quem já tenha concluído o ensino médio.",
              "Integrada, oferecida somente a quem já tenha concluído o ensino fundamental, com matrícula única para cada aluno, ou concomitante, com matrículas distintas para cada curso."
            ],
            c: 3,
            e: "Integrada = concluiu o fundamental, matrícula única. Concomitante = cursando o médio, matrículas distintas (mesma ou outra instituição). Subsequente = já concluiu o médio (art. 36-B, II).",
            x: [
              "Mistura tudo: a concomitante tem matrículas distintas, e quem já concluiu o médio faz o subsequente.",
              "Inverte: o subsequente é para quem JÁ concluiu o ensino médio.",
              "Troca a etapa: a integrada é para quem concluiu o fundamental.",
              "Correta. Art. 36-C, I e II."
            ]
          },
          {
            q: "Segundo o art. 62 da LDB, a formação de docentes para atuar na educação básica:",
            o: [
              "Far-se-á exclusivamente em nível superior, em todas as etapas, vedada a formação em nível médio.",
              "Far-se-á em nível superior, em curso de licenciatura plena, admitida, como formação mínima para o magistério na educação infantil e nos cinco primeiros anos do ensino fundamental, a oferecida em nível médio, na modalidade normal.",
              "Admite a formação em nível médio, na modalidade normal, para todo o ensino fundamental.",
              "Pode ser feita em curso de bacharelado, dispensada qualquer complementação pedagógica."
            ],
            c: 1,
            e: "Regra: licenciatura plena. Exceção: nível médio (normal) como formação mínima só para educação infantil e anos iniciais (1º ao 5º ano).",
            x: [
              "Ignora a exceção do nível médio na modalidade normal.",
              "Correta. Art. 62, caput.",
              "Amplia a exceção: vale só para os cinco primeiros anos do fundamental.",
              "A regra é a licenciatura; bacharéis precisam de formação pedagógica complementar."
            ]
          },
          {
            q: "Sobre a LDB, analise as afirmativas.\nI. A educação especial será oferecida preferencialmente na rede regular de ensino, com início na educação infantil e ao longo da vida.\nII. O ingresso no magistério público dar-se-á por concurso público de provas ou de provas e títulos.\nIII. A experiência docente é pré-requisito para o exercício profissional de quaisquer outras funções de magistério, nos termos das normas de cada sistema de ensino.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "I, II e III.",
              "I e III, apenas.",
              "II e III, apenas."
            ],
            c: 2,
            e: "Pegadinha cruzada: a LDB (art. 67, I) exige concurso de provas E títulos; quem fala em 'provas ou provas e títulos' é a Lei 12.772 (art. 10) para o ingresso no EBTT.",
            x: [
              "Incompleta: a III também está correta (art. 67, § 1º).",
              "A II está errada.",
              "Correta. I é o art. 58, caput e § 3º; III é o art. 67, § 1º.",
              "A II está errada e falta a I."
            ]
          }
        ]
      }
    ]
  },
  l8112: {
    blocos: [
      {
        t: "Modo rápido · Pegadinhas da Lei 8.112",
        arts: "provimento, vacância, direitos, regime disciplinar e PAD",
        questoes: [
          {
            q: "Segundo a Lei nº 8.112/1990, assinale a alternativa correta.",
            o: [
              "O estágio probatório, nos termos do art. 20 da lei, tem duração de 36 meses, durante os quais serão avaliadas a assiduidade, a disciplina, a capacidade de iniciativa, a produtividade e a responsabilidade.",
              "A promoção e a readaptação são, ao mesmo tempo, formas de provimento e de vacância de cargo público.",
              "A exoneração é uma das formas de provimento de cargo público.",
              "A posse em outro cargo, ainda que acumulável, acarreta a vacância do cargo anterior."
            ],
            c: 1,
            e: "Promoção e readaptação aparecem nas duas listas (arts. 8º e 33): o servidor sai de um cargo e entra em outro.",
            x: [
              "O texto do art. 20 fala em 24 meses. Os 3 anos vêm da Constituição (estabilidade, art. 41) e da jurisprudência; em questão sobre a letra da Lei 8.112, são 24 meses.",
              "Correta. Art. 8º, II e III (provimento) e art. 33, III e VI (vacância).",
              "Exoneração é vacância (art. 33, I).",
              "Só a posse em cargo INACUMULÁVEL gera vacância (art. 33, VIII)."
            ]
          },
          {
            q: "Assinale a alternativa que contém apenas formas de provimento de cargo público previstas, em vigor, no art. 8º da Lei nº 8.112/1990.",
            o: [
              "Nomeação, promoção, transferência e reintegração.",
              "Nomeação, ascensão, readaptação e recondução.",
              "Nomeação, readaptação, exoneração e aproveitamento.",
              "Nomeação, promoção, readaptação, reversão, aproveitamento, reintegração e recondução."
            ],
            c: 3,
            e: "Sete formas em vigor. Ascensão e transferência foram revogadas (Lei 9.527/1997). Exoneração é vacância, não provimento.",
            x: [
              "Transferência foi revogada.",
              "Ascensão foi revogada.",
              "Exoneração é forma de vacância (art. 33), não de provimento.",
              "Correta. Art. 8º."
            ]
          },
          {
            q: "Nos termos do art. 142 da Lei nº 8.112/1990, a ação disciplinar prescreverá:",
            o: [
              "Em 5 anos, quanto às infrações puníveis com demissão, cassação de aposentadoria ou disponibilidade e destituição de cargo em comissão; em 2 anos, quanto à suspensão; e em 180 dias, quanto à advertência.",
              "Em 5 anos, quanto à suspensão; em 2 anos, quanto à demissão; e em 180 dias, quanto à advertência.",
              "Em 5 anos, quanto à demissão; em 3 anos, quanto à suspensão; e em 1 ano, quanto à advertência.",
              "Nunca, quanto às infrações puníveis com demissão, por se tratar de penalidade imprescritível."
            ],
            c: 0,
            e: "5 anos / 2 anos / 180 dias. O prazo começa quando o fato se torna conhecido e é interrompido pela abertura de sindicância ou PAD.",
            x: [
              "Correta. Art. 142, I a III.",
              "Inverte demissão e suspensão.",
              "Inventa 3 anos e 1 ano.",
              "A demissão prescreve em 5 anos."
            ]
          },
          {
            q: "Segundo o art. 145 da Lei nº 8.112/1990, da sindicância poderá resultar:",
            o: [
              "Arquivamento, advertência ou suspensão de até 90 dias, em prazo de 60 dias.",
              "Aplicação direta da pena de demissão, quando a falta for grave.",
              "Arquivamento do processo; aplicação de advertência ou suspensão de até 30 dias; ou instauração de processo disciplinar, com prazo de conclusão de 30 dias, prorrogável por igual período.",
              "Apenas o arquivamento ou a instauração de processo disciplinar, vedada a aplicação de penalidade."
            ],
            c: 2,
            e: "Sindicância: até 30 dias de suspensão e 30 dias de prazo (prorrogável por igual). Acima disso (suspensão maior que 30 dias, demissão), só com PAD.",
            x: [
              "Troca os números: suspensão de até 30 dias e prazo de 30 dias.",
              "Demissão exige processo administrativo disciplinar.",
              "Correta. Art. 145, I a III e parágrafo único.",
              "A sindicância pode aplicar advertência ou suspensão de até 30 dias."
            ]
          },
          {
            q: "Sobre o regime disciplinar e o processo administrativo disciplinar da Lei nº 8.112/1990, analise as afirmativas.\nI. A suspensão não pode exceder 90 dias e, havendo conveniência para o serviço, pode ser convertida em multa de 50% por dia de vencimento ou remuneração.\nII. O afastamento preventivo do servidor pode durar até 90 dias, com perda da remuneração.\nIII. O processo disciplinar é conduzido por comissão composta de três servidores estáveis.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "I e III, apenas.",
              "II e III, apenas.",
              "I, II e III."
            ],
            c: 1,
            e: "Afastamento preventivo: até 60 dias, prorrogável por igual prazo, SEM prejuízo da remuneração (art. 147). É cautelar, não punição.",
            x: [
              "Incompleta: a III também está correta (art. 149).",
              "Correta. I é o art. 130 e § 2º; III é o art. 149.",
              "A II está errada e falta a I.",
              "A II está errada."
            ]
          }
        ]
      },
      {
        t: "Reforço · Retornos, férias e regime disciplinar",
        arts: "arts. 28, 77, 142, 145 e 149",
        questoes: [
          {
            q: "Nos termos da Lei nº 8.112/1990, a reintegração é:",
            o: [
              "O retorno à atividade de servidor aposentado por invalidez, quando junta médica oficial declarar insubsistentes os motivos da aposentadoria.",
              "O retorno do servidor estável ao cargo anteriormente ocupado, em razão de inabilitação em estágio probatório relativo a outro cargo.",
              "O retorno à atividade de servidor em disponibilidade, em cargo de atribuições e vencimentos compatíveis com o anteriormente ocupado.",
              "A reinvestidura do servidor estável no cargo anteriormente ocupado, ou no resultante de sua transformação, quando invalidada a sua demissão por decisão administrativa ou judicial, com ressarcimento de todas as vantagens."
            ],
            c: 3,
            e: "Quatro 'retornos' que a banca embaralha: reversão (aposentado volta, art. 25), aproveitamento (disponível volta, art. 30), reintegração (demissão anulada, art. 28) e recondução (estável volta ao cargo anterior por inabilitação no estágio de outro cargo ou por reintegração do anterior ocupante, art. 29).",
            x: [
              "Isso é reversão (art. 25, I).",
              "Isso é recondução (art. 29, I).",
              "Isso é aproveitamento (art. 30).",
              "Correta. Art. 28."
            ]
          },
          {
            q: "Quanto às férias do servidor, a Lei nº 8.112/1990 estabelece que:",
            o: [
              "O servidor fará jus a 45 dias de férias por ano, acumuláveis sem limite.",
              "Para o primeiro período aquisitivo de férias, serão exigidos 6 meses de exercício.",
              "O servidor fará jus a 30 dias de férias, que podem ser acumuladas, até o máximo de dois períodos, no caso de necessidade do serviço, e, para o primeiro período aquisitivo, serão exigidos 12 meses de exercício.",
              "É vedado o parcelamento das férias, que devem ser gozadas de uma só vez."
            ],
            c: 2,
            e: "Férias (art. 77): 30 dias; acúmulo de até 2 períodos por necessidade do serviço; 12 meses de exercício para o primeiro período; podem ser parceladas em até três etapas, a pedido do servidor e no interesse da administração.",
            x: [
              "Inventa acúmulo ilimitado, e 45 dias não é a regra da 8.112 (30 dias). Atenção: os docentes do magistério federal têm 45 dias, mas por lei própria (art. 36 da Lei 12.772), não pela 8.112.",
              "São 12 meses, não 6.",
              "Correta. Art. 77, caput e § 1º.",
              "O parcelamento em até três etapas é permitido (art. 77, § 3º)."
            ]
          },
          {
            q: "Concluída a sindicância, a comissão entendeu que a falta cometida pelo servidor justifica a pena de suspensão por 20 dias. Nos termos da Lei nº 8.112/1990:",
            o: [
              "A penalidade só poderá ser aplicada após a instauração de processo administrativo disciplinar, pois a sindicância não admite aplicação de penalidade.",
              "A penalidade pode ser aplicada como resultado da própria sindicância, que admite advertência ou suspensão de até 30 dias, assegurados o contraditório e a ampla defesa.",
              "A suspensão só pode resultar de sindicância quando não exceder 15 dias.",
              "A sindicância só pode resultar em arquivamento ou na aplicação de advertência."
            ],
            c: 1,
            e: "Sindicância pode punir, mas só até suspensão de 30 dias (art. 145, II). Suspensão acima de 30 dias, demissão, cassação e destituição exigem PAD (art. 146). Sempre com contraditório e ampla defesa.",
            x: [
              "Errado: o art. 145, II, admite advertência ou suspensão de até 30 dias na sindicância.",
              "Correta. 20 dias está dentro do limite de 30.",
              "Inventa o limite de 15 dias.",
              "Esquece a suspensão de até 30 dias e a instauração de PAD."
            ]
          },
          {
            q: "Segundo o art. 149 da Lei nº 8.112/1990, o processo disciplinar será conduzido por comissão composta de:",
            o: [
              "Três servidores estáveis designados pela autoridade competente, que indicará, dentre eles, o seu presidente.",
              "Cinco servidores, dos quais pelo menos três estáveis, com presidente eleito pelos próprios membros.",
              "Três servidores, estáveis ou não, com presidente escolhido pelo servidor acusado.",
              "Dois servidores estáveis e um representante da entidade sindical do acusado."
            ],
            c: 0,
            e: "Três, estáveis, designados pela autoridade, que também indica o presidente. O número é fixo na lei: três.",
            x: [
              "Correta. Art. 149, caput.",
              "Inventa cinco membros e a eleição do presidente.",
              "Os três devem ser estáveis, e o acusado não escolhe ninguém.",
              "Não há representante sindical na comissão."
            ]
          },
          {
            q: "Um servidor cometeu infração punível com advertência, e a autoridade competente tomou conhecimento do fato em 2 de janeiro de 2026. Nos termos do art. 142 da Lei nº 8.112/1990, a ação disciplinar prescreverá em:",
            o: [
              "5 anos, contados da data do fato.",
              "2 anos, contados da data em que o fato se tornou conhecido.",
              "180 dias, contados da data em que o fato foi praticado.",
              "180 dias, contados da data em que o fato se tornou conhecido."
            ],
            c: 3,
            e: "Advertência = 180 dias; suspensão = 2 anos; demissão, cassação e destituição = 5 anos. O prazo conta da data em que o fato se tornou CONHECIDO (§ 1º), não da data em que foi praticado.",
            x: [
              "5 anos é o prazo da demissão.",
              "2 anos é o prazo da suspensão.",
              "Prazo certo, marco errado: conta-se do conhecimento do fato.",
              "Correta. Art. 142, III e § 1º."
            ]
          }
        ]
      }
    ]
  },
  cf88: {
    blocos: [
      {
        t: "Modo rápido · Pegadinhas da Constituição",
        arts: "arts. 7º, 37, 41, 205 a 214, 218 e 226 a 230",
        questoes: [
          {
            q: "Conforme o art. 37, inciso III, da Constituição Federal, o prazo de validade do concurso público será de:",
            o: [
              "Até 4 anos, prorrogável uma vez, por igual período.",
              "Até 2 anos, prorrogável uma vez, por igual período.",
              "2 anos, improrrogável.",
              "Até 2 anos, prorrogável sucessivas vezes, enquanto houver candidatos aprovados."
            ],
            c: 1,
            e: "Até 2 anos + uma prorrogação por igual período. Ou seja: no máximo 4 anos no total, mas o prazo inicial é de ATÉ 2.",
            x: [
              "Troca o prazo inicial: até 2 anos (4 é o máximo com a prorrogação).",
              "Correta. Art. 37, III.",
              "A prorrogação é permitida, uma vez.",
              "Só uma prorrogação."
            ]
          },
          {
            q: "Nos termos do art. 41 da Constituição Federal, é correto afirmar que:",
            o: [
              "São estáveis após 2 anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público.",
              "O servidor estável só perderá o cargo em virtude de sentença judicial transitada em julgado.",
              "São estáveis após 3 anos de efetivo exercício os servidores nomeados para cargo de provimento efetivo em virtude de concurso público, e o servidor estável perderá o cargo em virtude de sentença judicial transitada em julgado, mediante processo administrativo com ampla defesa ou mediante procedimento de avaliação periódica de desempenho, na forma de lei complementar, assegurada ampla defesa.",
              "A estabilidade estende-se aos ocupantes de cargos em comissão após 3 anos de exercício."
            ],
            c: 2,
            e: "Estabilidade: 3 anos + avaliação especial de desempenho por comissão (§ 4º). Perda do cargo: sentença transitada em julgado, processo administrativo ou avaliação periódica (lei complementar). Cargo em comissão nunca dá estabilidade.",
            x: [
              "São 3 anos (EC 19/1998). Os 24 meses ficaram só no texto do art. 20 da Lei 8.112.",
              "Esquece o processo administrativo e a avaliação periódica de desempenho.",
              "Correta. Art. 41, caput e § 1º.",
              "Cargo em comissão é de livre nomeação e exoneração; não gera estabilidade."
            ]
          },
          {
            q: "Segundo o art. 212 da Constituição Federal, na manutenção e no desenvolvimento do ensino:",
            o: [
              "A União aplicará, anualmente, nunca menos de 18%, e os Estados, o Distrito Federal e os Municípios, 25%, no mínimo, da receita resultante de impostos, compreendida a proveniente de transferências.",
              "A União aplicará, anualmente, nunca menos de 25%, e os Estados, o Distrito Federal e os Municípios, 18%, no mínimo, da receita resultante de impostos.",
              "Todos os entes aplicarão, anualmente, no mínimo 18% da receita corrente líquida.",
              "A União aplicará, anualmente, nunca menos de 10% do Produto Interno Bruto."
            ],
            c: 0,
            e: "União 18%; Estados, DF e Municípios 25% — da receita de IMPOSTOS (incluídas as transferências). Os 10% do PIB são meta de plano nacional de educação, não o piso do art. 212.",
            x: [
              "Correta. Art. 212, caput.",
              "Inverte os percentuais.",
              "Errado no percentual e na base de cálculo (é receita de impostos).",
              "Confunde com meta de PNE; o art. 212 fala em percentual da receita de impostos."
            ]
          },
          {
            q: "Conforme o art. 207 da Constituição Federal, as universidades:",
            o: [
              "Gozam de autonomia apenas didático-científica, cabendo ao Ministério da Educação sua gestão administrativa e financeira.",
              "Gozam de autonomia plena, inclusive para legislar sobre seus servidores.",
              "Obedecerão ao princípio da indissociabilidade entre ensino e pesquisa, sendo a extensão atividade facultativa.",
              "Gozam de autonomia didático-científica, administrativa e de gestão financeira e patrimonial, e obedecerão ao princípio de indissociabilidade entre ensino, pesquisa e extensão, sendo-lhes facultado admitir professores, técnicos e cientistas estrangeiros, na forma da lei."
            ],
            c: 3,
            e: "Art. 207: três autonomias (didático-científica; administrativa; de gestão financeira e patrimonial) + o tripé indissociável ensino-pesquisa-extensão. § 1º: podem admitir estrangeiros; § 2º: vale também para instituições de pesquisa científica e tecnológica.",
            x: [
              "Corta as autonomias administrativa e de gestão financeira e patrimonial.",
              "Autonomia não é soberania: a universidade não legisla; segue a lei.",
              "Tira a extensão do tripé, que é indissociável.",
              "Correta. Art. 207, caput e § 1º."
            ]
          },
          {
            q: "Sobre a proteção à criança, ao adolescente e ao idoso na Constituição Federal, analise as afirmativas.\nI. Aos maiores de 65 anos é garantida a gratuidade dos transportes coletivos urbanos.\nII. Os programas de amparo aos idosos serão executados preferencialmente em instituições de longa permanência.\nIII. São penalmente inimputáveis os menores de 18 anos, sujeitos às normas da legislação especial.\nEstá correto o que se afirma em:",
            o: [
              "I, apenas.",
              "II e III, apenas.",
              "I e III, apenas.",
              "I, II e III."
            ],
            c: 2,
            e: "Art. 230: amparo ao idoso PREFERENCIALMENTE EM SEUS LARES (§ 1º) e transporte coletivo urbano gratuito aos maiores de 65 (§ 2º). Art. 228: menores de 18 são inimputáveis (respondem pelo ECA).",
            x: [
              "Incompleta: a III também está correta (art. 228).",
              "A II está errada: o amparo é preferencialmente nos lares.",
              "Correta. Art. 230, § 2º, e art. 228.",
              "A II está errada."
            ]
          }
        ]
      }
    ]
  },
  l8429: {
    blocos: [
      {
        t: "Modo rápido · Pegadinhas da Lei de Improbidade",
        arts: "arts. 1º, 2º, 8º, 9º a 13, 17-B, 20 e 23 (redação da Lei 14.230/2021)",
        questoes: [
          {
            q: "Nos termos do art. 1º da Lei 8.429/1992, com a redação dada pela Lei 14.230/2021, é correto afirmar que:",
            o: [
              "Constituem atos de improbidade administrativa as condutas dolosas ou culposas tipificadas nos arts. 9º, 10 e 11.",
              "Considera-se dolo a mera voluntariedade do agente, ainda que não haja intenção de alcançar resultado ilícito.",
              "Considera-se dolo a vontade livre e consciente de alcançar o resultado ilícito tipificado nos arts. 9º, 10 e 11, não bastando a voluntariedade do agente; e o mero exercício da função, sem comprovação de ato doloso com fim ilícito, afasta a responsabilidade por improbidade.",
              "A modalidade culposa permanece apenas para os atos que causam lesão ao erário (art. 10)."
            ],
            c: 2,
            e: "Desde a Lei 14.230/2021, só há improbidade DOLOSA (art. 1º, §§ 1º a 3º). Dolo = vontade livre e consciente de alcançar o resultado ilícito; voluntariedade não basta. O STF confirmou (Tema 1199 e ADIs 7156/7236, julgadas em 2026).",
            x: [
              "Não existe mais improbidade culposa: só condutas dolosas (§ 1º).",
              "O § 2º diz o contrário: NÃO basta a voluntariedade.",
              "Correta. Art. 1º, §§ 2º e 3º.",
              "Era a regra antiga do art. 10 (dolo ou culpa). A Lei 14.230 acabou com ela."
            ]
          },
          {
            q: "Na hipótese de ato de improbidade que importa enriquecimento ilícito (art. 9º), o art. 12, I, da Lei 8.429/1992 prevê, entre outras sanções:",
            o: [
              "Perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos até 14 anos, multa civil equivalente ao valor do acréscimo patrimonial e proibição de contratar com o poder público por prazo não superior a 14 anos.",
              "Perda dos bens ou valores acrescidos ilicitamente, perda da função pública, suspensão dos direitos políticos de 8 a 10 anos e multa civil de até 3 vezes o valor do acréscimo patrimonial.",
              "Perda da função pública, suspensão dos direitos políticos até 12 anos, multa civil equivalente ao valor do dano e proibição de contratar com o poder público por até 12 anos.",
              "Multa civil de até 24 vezes o valor da remuneração e proibição de contratar com o poder público por até 4 anos, sem perda da função pública."
            ],
            c: 0,
            e: "Escada do art. 12: art. 9º (enriquecimento) = 14 anos / multa = acréscimo / contratar 14; art. 10 (lesão ao erário) = 12 anos / multa = dano / contratar 12; art. 11 (princípios) = multa até 24x a remuneração / contratar 4, sem perda da função nem suspensão de direitos políticos.",
            x: [
              "Correta. Art. 12, I.",
              "É o texto ORIGINAL de 1992 (8 a 10 anos; multa até 3x). Revogado pela Lei 14.230.",
              "São as sanções do art. 12, II (lesão ao erário).",
              "São as sanções do art. 12, III (princípios)."
            ]
          },
          {
            q: "Segundo o art. 23 da Lei 8.429/1992, a ação para a aplicação das sanções previstas na lei prescreve em:",
            o: [
              "5 anos, contados do término do exercício de mandato, de cargo em comissão ou de função de confiança.",
              "8 anos, contados da data em que o fato se tornou conhecido pela autoridade competente.",
              "Não prescreve, por se tratar de proteção ao patrimônio público.",
              "8 anos, contados a partir da ocorrência do fato ou, no caso de infrações permanentes, do dia em que cessou a permanência."
            ],
            c: 3,
            e: "Prazo único de 8 anos, contado do FATO (não do conhecimento). Cuidado para não misturar com a Lei 8.112 (art. 142), em que a prescrição disciplinar conta do conhecimento do fato. Em 2026 o STF derrubou a regra que fazia o prazo recomeçar pela METADE (4 anos) após a interrupção.",
            x: [
              "Era a regra antiga (5 anos do fim do vínculo). Substituída pela Lei 14.230.",
              "Mistura com a Lei 8.112: na improbidade conta-se do fato, não do conhecimento.",
              "As sanções prescrevem. (O que o STF considera imprescritível é o ressarcimento do dano causado por ato doloso de improbidade, não as sanções.)",
              "Correta. Art. 23, caput."
            ]
          },
          {
            q: "Conforme o art. 13 da Lei 8.429/1992, sobre a declaração de bens do agente público, é correto afirmar que:",
            o: [
              "Deve ser apresentada uma única vez, no ato da posse, e arquivada no serviço de pessoal competente.",
              "A posse e o exercício ficam condicionados à apresentação da declaração de imposto de renda e proventos de qualquer natureza; a declaração é atualizada anualmente e na data em que o agente deixar o cargo, e será punido com demissão quem se recusar a prestá-la no prazo ou prestar declaração falsa.",
              "A recusa em apresentar a declaração gera apenas advertência, por não haver prejuízo ao erário.",
              "A declaração só é exigida dos agentes políticos e dos ocupantes de cargo em comissão."
            ],
            c: 1,
            e: "Art. 13: posse e exercício dependem da declaração de imposto de renda (caput); atualização anual e na saída (§ 2º); recusa ou declaração falsa = DEMISSÃO (§ 3º). Vale para todo agente público, inclusive você ao tomar posse no IF.",
            x: [
              "Não é uma vez só: atualiza todo ano e na saída (§ 2º).",
              "Correta. Art. 13, caput, §§ 2º e 3º.",
              "A pena é demissão (§ 3º), sem prejuízo de outras sanções.",
              "Vale para qualquer agente público (art. 2º), não só políticos e comissionados."
            ]
          },
          {
            q: "De acordo com o art. 8º da Lei 8.429/1992, o sucessor ou o herdeiro daquele que causar dano ao erário ou que se enriquecer ilicitamente:",
            o: [
              "Responde integralmente pelas sanções aplicadas ao falecido, inclusive multa civil e suspensão dos direitos políticos.",
              "Não responde por nada, pois a morte do agente extingue qualquer obrigação decorrente do ato de improbidade.",
              "Está sujeito apenas à obrigação de repará-lo até o limite do valor da herança ou do patrimônio transferido.",
              "Responde com seu patrimônio pessoal, sem limite, por solidariedade com o agente."
            ],
            c: 2,
            e: "Art. 8º: o herdeiro só REPARA o dano, e até o limite da herança. Sanções pessoais (suspensão de direitos políticos, perda da função) não passam aos herdeiros.",
            x: [
              "Sanções pessoais não se transmitem; só a obrigação de reparar.",
              "A obrigação de reparar continua, até o limite da herança.",
              "Correta. Art. 8º.",
              "Há limite: o valor da herança ou do patrimônio transferido."
            ]
          }
        ]
      }
    ]
  },
  lbi: {
    blocos: [
      {
        t: "Modo rápido · Pegadinhas da LBI",
        arts: "arts. 2º, 3º, 27, 28, 30, 42, 44, 45, 47, 51, 52, 63, 77 e 78",
        questoes: [
          {
            q: "Segundo o art. 2º da Lei 13.146/2015 (LBI), considera-se pessoa com deficiência aquela que:",
            o: [
              "Possui laudo médico que ateste doença incapacitante, emitido por médico do Sistema Único de Saúde.",
              "Apresenta qualquer limitação física ou mental, ainda que temporária, que dificulte suas atividades diárias.",
              "É declarada absolutamente incapaz para os atos da vida civil, em razão de impedimento mental ou intelectual.",
              "Tem impedimento de longo prazo de natureza física, mental, intelectual ou sensorial, o qual, em interação com uma ou mais barreiras, pode obstruir sua participação plena e efetiva na sociedade em igualdade de condições com as demais pessoas; a avaliação, quando necessária, será biopsicossocial, realizada por equipe multiprofissional e interdisciplinar."
            ],
            c: 3,
            e: "Modelo social/biopsicossocial: a deficiência nasce da INTERAÇÃO entre o impedimento de longo prazo e as BARREIRAS. Não é só laudo médico. Avaliação biopsicossocial por equipe multiprofissional e interdisciplinar (art. 2º, § 1º).",
            x: [
              "É o modelo médico, que a LBI superou: a avaliação é biopsicossocial, por equipe multiprofissional.",
              "O impedimento é de LONGO PRAZO; limitação temporária não basta.",
              "A LBI fez o contrário: a deficiência não afeta a plena capacidade civil (art. 6º).",
              "Correta. Art. 2º, caput e § 1º."
            ]
          },
          {
            q: "Conforme o art. 28, § 1º, da LBI, às instituições privadas de ensino, de qualquer nível e modalidade, que atendam pessoas com deficiência:",
            o: [
              "Aplicam-se obrigatoriamente as medidas de inclusão previstas no artigo, sendo vedada a cobrança de valores adicionais de qualquer natureza em suas mensalidades, anuidades e matrículas no cumprimento dessas determinações.",
              "Aplicam-se as medidas de inclusão, podendo ser cobrado valor adicional proporcional ao custo do profissional de apoio escolar.",
              "As medidas de inclusão são facultativas, cabendo apenas ao poder público garanti-las nas escolas públicas.",
              "É permitido recusar a matrícula quando a escola comprovar não possuir estrutura adequada, sem consequência penal."
            ],
            c: 0,
            e: "Escola privada também é obrigada a incluir e NÃO pode cobrar a mais por isso (o STF validou na ADI 5357). Recusar, cobrar valor adicional, suspender ou cancelar matrícula em razão da deficiência é crime: reclusão de 2 a 5 anos e multa (art. 8º, I, da Lei 7.853/1989, com redação da LBI).",
            x: [
              "Correta. Art. 28, § 1º.",
              "Qualquer valor adicional é vedado, inclusive para o profissional de apoio.",
              "As medidas são obrigatórias também para a rede privada.",
              "Recusar matrícula em razão da deficiência é crime (2 a 5 anos de reclusão e multa)."
            ]
          },
          {
            q: "Sobre acessibilidade na LBI, analise as afirmativas.\nI. Os hotéis, pousadas e similares já existentes devem disponibilizar pelo menos 10% de seus dormitórios acessíveis, garantida, no mínimo, uma unidade acessível.\nII. Em estacionamentos abertos ao público, devem ser reservadas vagas equivalentes a 2% do total, garantida, no mínimo, uma vaga sinalizada.\nIII. As frotas de empresas de táxi devem reservar 10% de seus veículos acessíveis, podendo ser cobrada tarifa diferenciada pelo serviço.\nIV. As locadoras de veículos são obrigadas a oferecer 1 veículo adaptado para uso de pessoa com deficiência a cada conjunto de 20 veículos da frota.\nEstá correto o que se afirma em:",
            o: [
              "I e II, apenas.",
              "I, II e III, apenas.",
              "I, II e IV, apenas.",
              "I, II, III e IV."
            ],
            c: 2,
            e: "Números da LBI: hotéis 10% dos dormitórios (mín. 1) — art. 45; vagas 2% (mín. 1) — art. 47, § 1º; táxis 10% da frota, SEM cobrança diferenciada — art. 51; locadoras 1 adaptado a cada 20 — art. 52.",
            x: [
              "Incompleta: a IV também está correta (art. 52).",
              "A III está errada: é proibida a cobrança diferenciada nos táxis acessíveis.",
              "Correta. Arts. 45, 47, § 1º, e 52.",
              "A III está errada."
            ]
          },
          {
            q: "No capítulo do direito à cultura, ao esporte, ao turismo e ao lazer, o art. 42, § 1º, da LBI estabelece que:",
            o: [
              "A oferta de obra intelectual em formato acessível depende de autorização prévia do titular dos direitos autorais.",
              "É vedada a recusa de oferta de obra intelectual em formato acessível à pessoa com deficiência, sob qualquer argumento, inclusive sob a alegação de proteção dos direitos de propriedade intelectual.",
              "Apenas obras financiadas com recursos públicos precisam ser oferecidas em formato acessível.",
              "A recusa é permitida quando a adaptação gerar custo superior a 10% do valor da obra."
            ],
            c: 1,
            e: "Art. 42, § 1º: propriedade intelectual NÃO é desculpa para negar formato acessível. Ponte com o art. 68: o poder público deve incentivar livros em formatos acessíveis, inclusive nas publicações da administração pública.",
            x: [
              "Não há essa condição; a lei veda a recusa \"sob qualquer argumento\".",
              "Correta. Art. 42, § 1º.",
              "A vedação vale para qualquer obra intelectual, não só as financiadas com dinheiro público.",
              "Não existe esse percentual na lei."
            ]
          },
          {
            q: "Nos termos do art. 3º, XIII, da LBI, o profissional de apoio escolar é a pessoa que:",
            o: [
              "Ministra o atendimento educacional especializado em sala de recursos multifuncionais, devendo ter licenciatura em educação especial.",
              "Exerce atividades de alimentação, higiene e locomoção do estudante com deficiência e atua em todas as atividades escolares nas quais se fizer necessária, em todos os níveis e modalidades, em instituições públicas e privadas, excluídas as técnicas ou procedimentos identificados com profissões legalmente estabelecidas.",
              "Atua somente na educação infantil e no ensino fundamental, em escolas públicas.",
              "Substitui o professor regente na condução das aulas para o estudante com deficiência."
            ],
            c: 1,
            e: "Profissional de apoio escolar = alimentação, higiene e locomoção, em TODOS os níveis e modalidades, público e privado. Não faz procedimentos de profissões regulamentadas (ex.: enfermagem) e não substitui o professor nem o AEE.",
            x: [
              "Esse é o professor do atendimento educacional especializado (AEE), outra figura.",
              "Correta. Art. 3º, XIII.",
              "Vale para todos os níveis e modalidades, inclusive educação profissional e superior, públicas e privadas.",
              "Não substitui o professor; apoia o estudante."
            ]
          }
        ]
      }
    ]
  }
};
