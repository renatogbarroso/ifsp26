// Aba Revisão: revisão de véspera da bibliografia de pedagogia (v1.7).
// Conteúdo fixo em HTML. Para corrigir um texto, edite aqui; o app.js só insere e liga o índice.
window.REVISAO = {
  html: `
<div class="rv">

<header class="rv-hero">
  <p class="rv-kicker">Revisão de véspera · Pedagogia</p>
  <h2>As 9 obras em uma página</h2>
  <p class="rv-lead">O essencial de cada autor, com os esquemas que ajudam a lembrar e as pegadinhas que mais caem. Leitura de uns 25 minutos.</p>
  <nav class="rv-indice" aria-label="Índice">
    <button data-ir="rv-mapa">Mapa geral</button>
    <button data-ir="rv-saviani">1 · Saviani</button>
    <button data-ir="rv-frigotto">2 · Frigotto</button>
    <button data-ir="rv-brandao">3 · Brandão</button>
    <button data-ir="rv-lataille">4 · Piaget, Vygotsky, Wallon</button>
    <button data-ir="rv-veiga">5 · Veiga</button>
    <button data-ir="rv-luckesi">6 · Luckesi</button>
    <button data-ir="rv-mec">7 · Educação antirracista</button>
    <button data-ir="rv-pinheiro">8 · Bárbara Carine</button>
    <button data-ir="rv-homofobia">9 · Escola sem homofobia</button>
    <button data-ir="rv-pegadinhas" class="rv-destaque">As pegadinhas</button>
  </nav>
</header>

<!-- MAPA -->
<section class="rv-sec" id="rv-mapa">
  <div class="rv-tit"><span class="rv-num">◎</span><div><h3>Mapa geral das pedagogias</h3><p>O esquema de Saviani que organiza quase toda a bibliografia</p></div></div>

  <div class="rv-mapa">
    <div class="rv-grupo g-nc">
      <h4>Não críticas</h4>
      <p class="rv-crenca">“A escola corrige a marginalidade.”</p>
      <ul>
        <li><b>Tradicional</b> · marginalizado é o <em>ignorante</em> · centro: professor</li>
        <li><b>Nova</b> (Escola Nova) · marginalizado é o <em>rejeitado</em> · centro: aluno e método</li>
        <li><b>Tecnicista</b> · marginalizado é o <em>incompetente</em> · centro: organização dos meios</li>
      </ul>
    </div>
    <div class="rv-grupo g-cr">
      <h4>Crítico-reprodutivistas</h4>
      <p class="rv-crenca">“A escola só reproduz a dominação.”</p>
      <ul>
        <li><b>Violência simbólica</b> · Bourdieu e Passeron</li>
        <li><b>Aparelho ideológico de Estado</b> · Althusser, o que trabalha sozinho</li>
        <li><b>Escola dualista</b> · Baudelot e Establet (duas redes)</li>
      </ul>
      <p class="rv-obs">Cinco franceses. Analisam bem, mas não têm proposta pedagógica.</p>
    </div>
    <div class="rv-grupo g-cc">
      <h4>Críticas (não reprodutivistas)</h4>
      <p class="rv-crenca">“Condicionada pela sociedade, mas instrumento de luta.”</p>
      <ul>
        <li><b>Histórico-crítica</b> · Saviani</li>
        <li><b>Libertadora</b> · Paulo Freire (no método, lembra uma “Escola Nova popular”)</li>
        <li><b>Crítico-social dos conteúdos</b> · Libâneo</li>
      </ul>
    </div>
    <div class="rv-grupo g-neo">
      <h4>As versões “neo”</h4>
      <p class="rv-crenca">Não críticas com roupa nova.</p>
      <ul>
        <li><b>Construtivismo</b> e “aprender a aprender” → <em>neoescolanovismo</em></li>
        <li><b>Pedagogia das competências</b> → <em>neotecnicismo</em> ou <em>neoprodutivismo</em></li>
      </ul>
    </div>
  </div>

  <div class="rv-testes">
    <div><span class="rv-chip">Teste 1</span> O nome tem “pedagogia”? Então <b>não</b> é crítico-reprodutivista.</div>
    <div><span class="rv-chip">Teste 2</span> Acredita que a escola, com o método certo, resolve sozinha? Então é <b>não crítica</b>.</div>
  </div>
  <p class="rv-nota">A Escola Nova critica a escola tradicional, mas <b>não</b> é uma teoria crítica: olha só para dentro da sala, não para a sociedade de classes.</p>
</section>

<!-- 1 SAVIANI -->
<section class="rv-sec" id="rv-saviani">
  <div class="rv-tit"><span class="rv-num">1</span><div><h3>Escola e democracia</h3><p>Dermeval Saviani · 1983</p></div></div>
  <blockquote class="rv-frase">A escola cumpre seu papel político quando ensina bem: socializar o saber sistematizado com as camadas populares.</blockquote>

  <h4 class="rv-sub">A curvatura da vara</h4>
  <p>Imagem de Lênin: para endireitar uma vara torta, curva-se para o lado oposto. A vara estava curvada para a Escola Nova; Saviani a curva para os conteúdos e o professor. É <b>estratégia provisória</b>, não volta à escola tradicional. As três teses:</p>
  <ol class="rv-lista">
    <li><b>Filosófico-histórica:</b> a pedagogia da <em>essência</em> foi revolucionária; a da <em>existência</em> (Escola Nova) é reacionária.</li>
    <li><b>Pedagógico-metodológica:</b> o método tradicional (Herbart) é científico; os novos (Dewey) são pseudocientíficos, porque confundem ensino com pesquisa.</li>
    <li><b>Política:</b> quanto mais se falou em democracia dentro da escola, menos democrática ela foi.</li>
  </ol>

  <div class="rv-desloc">
    <p class="rv-legenda">O que a Escola Nova deslocou</p>
    <div><span>intelecto</span>→<span>sentimento</span></div>
    <div><span>lógico</span>→<span>psicológico</span></div>
    <div><span>conteúdo</span>→<span>método</span></div>
    <div><span>professor</span>→<span>aluno</span></div>
    <div><span>esforço</span>→<span>interesse</span></div>
    <div><span>disciplina</span>→<span>espontaneidade</span></div>
    <div><span>quantidade</span>→<span>qualidade</span></div>
  </div>

  <h4 class="rv-sub">Os cinco momentos da pedagogia histórico-crítica</h4>
  <figure class="rv-fig">
    <svg viewBox="0 0 360 340" role="img" aria-label="Ciclo dos cinco momentos: prática social inicial, problematização, instrumentalização, catarse e prática social final">
      <circle cx="180" cy="170" r="115" class="s-line" fill="none" stroke-width="2" stroke-dasharray="4 6"/>
      <circle cx="180" cy="55" r="48" class="f-acc"/>
      <text x="180" y="47" class="t-branco t-peq" text-anchor="middle">1 · Prática</text>
      <text x="180" y="61" class="t-branco t-peq" text-anchor="middle">social</text>
      <text x="180" y="75" class="t-branco t-peq" text-anchor="middle">inicial</text>
      <circle cx="289" cy="135" r="46" class="f-soft"/>
      <text x="289" y="131" class="t-acc t-peq" text-anchor="middle">2 · Problema-</text>
      <text x="289" y="145" class="t-acc t-peq" text-anchor="middle">tização</text>
      <circle cx="248" cy="263" r="48" class="f-acc2"/>
      <text x="248" y="259" class="t-branco t-peq" text-anchor="middle">3 · Instrumen-</text>
      <text x="248" y="273" class="t-branco t-peq" text-anchor="middle">talização</text>
      <circle cx="112" cy="263" r="46" class="f-soft"/>
      <text x="112" y="267" class="t-acc t-peq" text-anchor="middle">4 · Catarse</text>
      <circle cx="71" cy="135" r="48" class="f-acc"/>
      <text x="71" y="127" class="t-branco t-peq" text-anchor="middle">5 · Prática</text>
      <text x="71" y="141" class="t-branco t-peq" text-anchor="middle">social</text>
      <text x="71" y="155" class="t-branco t-peq" text-anchor="middle">final</text>
      <text x="180" y="166" class="t-ink2 t-peq" text-anchor="middle">da síncrese</text>
      <text x="180" y="182" class="t-ink2 t-peq" text-anchor="middle">à síntese</text>
    </svg>
  </figure>
  <dl class="rv-def">
    <dt>Prática social inicial</dt><dd>Comum a professor e alunos, em níveis diferentes: o professor tem uma síntese <em>precária</em>; o aluno, uma visão <em>sincrética</em>.</dd>
    <dt>Problematização</dt><dd>Que problemas a prática social coloca e que saber é preciso dominar. Não nasce do interesse espontâneo.</dd>
    <dt>Instrumentalização</dt><dd>Apropriação dos instrumentos teóricos e práticos. É aqui que o conteúdo é <b>transmitido</b>.</dd>
    <dt>Catarse</dt><dd>Termo de Gramsci. O aluno <b>incorpora</b> o saber, que vira elemento ativo de transformação social.</dd>
    <dt>Prática social final</dt><dd>É e não é a mesma: a realidade não mudou de imediato, mas os sujeitos mudaram.</dd>
  </dl>
  <p class="rv-nota">São <b>momentos articulados</b>, não passos rígidos. Na instrumentalização o aluno recebe a ferramenta; na catarse, a ferramenta vira parte da mão.</p>

  <h4 class="rv-sub">Onze teses sobre educação e política</h4>
  <div class="rv-cards2">
    <div><b>Distintas, mas inseparáveis.</b> Não há identidade entre educação e política.</div>
    <div><b>Educação:</b> relação entre contrários <em>não antagônicos</em>. <b>Política:</b> entre <em>antagônicos</em>.</div>
    <div><b>Autonomia relativa</b> e dependência recíproca. Na sociedade de classes, a política tem primazia.</div>
    <div><b>Tese 11:</b> a função política da educação se cumpre quando ela se realiza como prática especificamente pedagógica.</div>
  </div>
  <p class="rv-nota"><b>Clássico</b> (de outra obra de Saviani): o que se firmou como fundamental e essencial. Não é o mesmo que tradicional e não se opõe ao moderno.</p>
</section>

<!-- 2 FRIGOTTO -->
<section class="rv-sec" id="rv-frigotto">
  <div class="rv-tit"><span class="rv-num">2</span><div><h3>Institutos Federais e o ensino médio integrado</h3><p>Gaudêncio Frigotto (org.) · 2018</p></div></div>
  <blockquote class="rv-frase">A expansão dos IFs abre possibilidades, mas o sentido dela depende do projeto de sociedade em disputa.</blockquote>

  <div class="rv-cards2">
    <div><b>Dualidade estrutural</b><br>Formação propedêutica para as elites, formação profissional estreita para os trabalhadores. Por trás: a divisão entre trabalho intelectual e manual.</div>
    <div><b>Omnilateral × unilateral</b><br>Desenvolver todas as dimensões humanas × só o necessário a uma função produtiva.</div>
    <div><b>Politecnia</b><br>Domínio dos <em>fundamentos científicos</em> das técnicas. Não é “muitas técnicas”. O oposto é o <em>adestramento</em>.</div>
    <div><b>Trabalho como princípio educativo</b><br>Trabalho no sentido ontológico: como o ser humano produz a própria existência. Não é “aprender fazendo”.</div>
    <div><b>Quatro dimensões do integrado</b><br>Trabalho, ciência, cultura e tecnologia. (Ensino, pesquisa e extensão é o tripé da <em>instituição</em>, outra coisa.)</div>
    <div><b>Travessia</b><br>O integrado é o caminho possível hoje rumo à escola unitária (Gramsci). Ponte, não ponto de chegada.</div>
  </div>

  <h4 class="rv-sub">A linha do tempo que mais cai</h4>
  <ol class="rv-tempo">
    <li><span class="rv-ano">1909</span>Escolas de aprendizes artífices, “para os desfavorecidos da fortuna”.</li>
    <li><span class="rv-ano">1942</span>Reforma Capanema: dualidade explícita.</li>
    <li class="neg"><span class="rv-ano">1997</span><b>Decreto 2.208</b> separa ensino médio e educação profissional.</li>
    <li class="pos"><span class="rv-ano">2004</span><b>Decreto 5.154</b> traz de volta o integrado (ao lado do concomitante e do subsequente; não obriga).</li>
    <li class="pos"><span class="rv-ano">2008</span><b>Lei 11.892</b> cria os IFs: mínimo de <b>50%</b> das vagas para técnico de nível médio, prioritariamente integrado, e <b>20%</b> para licenciaturas.</li>
    <li class="neg"><span class="rv-ano">2017</span><b>Lei 13.415</b>, reforma do ensino médio: vista pelos autores como ameaça ao integrado.</li>
  </ol>
  <p class="rv-nota"><b>Capitalismo dependente</b> (Florestan Fernandes): o país importa tecnologia e não precisa de formação científica ampla para os trabalhadores. Por isso a dualidade persiste. Nenhuma escola a supera sozinha.</p>
</section>

<!-- 3 BRANDÃO -->
<section class="rv-sec" id="rv-brandao">
  <div class="rv-tit"><span class="rv-num">3</span><div><h3>O que é educação popular</h3><p>Carlos Rodrigues Brandão · escrito em 1983</p></div></div>
  <blockquote class="rv-frase">Educação popular não é modalidade de ensino: é movimento. É a negação da negação.</blockquote>

  <p><b>Os três sentidos do livro:</b> (1) o <em>saber da comunidade</em>, que circulava entre todos antes da divisão social do saber; (2) a luta pela <em>escola pública</em>; (3) a <em>educação das classes populares</em>, como trabalho de libertação. O saber popular veio <b>antes</b> do erudito, e os dois trocam, disputam e resistem.</p>

  <div class="rv-fluxo">
    <div class="rv-passo"><small>Tempo 1</small><b>O povo tem seu saber</b><span>circula na comunidade</span></div>
    <div class="rv-seta">→</div>
    <div class="rv-passo neg"><small>1ª negação</small><b>O saber é tomado</b><span>divisão social do saber; educação compensatória “para o povo”</span></div>
    <div class="rv-seta">→</div>
    <div class="rv-passo pos"><small>Negação da negação</small><b>Retotalizar o projeto</b><span>a partir do ponto de vista popular, apropriando-se também do saber erudito</span></div>
  </div>
  <p class="rv-nota">Não é “partir do que o aluno sabe” (a Escola Nova também diz isso). O que muda é <b>quem controla o projeto</b>.</p>

  <div class="rv-cards2">
    <div><b>Educação de adultos</b> (Campanha de 1947, MOBRAL): compensatória, centrada no <em>indivíduo</em>, serviu mais ao controle.</div>
    <div><b>Anos 1960:</b> MCP (Recife, 1960), CPCs da UNE, MEB (CNBB, 1961), Ação Popular, Freire em Angicos (1963).</div>
    <div><b>Educador:</b> militante, não técnico. Presença <em>assessora e participante</em>. Não precisa “virar povo”: o trabalho dele é que se torna popular.</div>
    <div><b>Conclusão:</b> o movimento popular é a razão e a dinâmica da educação popular. Meta: dissolver a divisão educador × educando.</div>
  </div>
</section>

<!-- 4 LA TAILLE -->
<section class="rv-sec" id="rv-lataille">
  <div class="rv-tit"><span class="rv-num">4</span><div><h3>Piaget, Vygotsky, Wallon: teorias psicogenéticas em discussão</h3><p>La Taille, Oliveira e Dantas · 1992</p></div></div>
  <blockquote class="rv-frase">Três teorias interacionistas sobre como a mente se forma, com pesos diferentes para o social e para o afeto.</blockquote>

  <div class="rv-tabela" role="table">
    <div class="rv-linha rv-cab" role="row"><span></span><span>Piaget</span><span>Vygotsky</span><span>Wallon</span></div>
    <div class="rv-linha" role="row"><span>Foco</span><span>Construção da inteligência</span><span>Funções superiores mediadas pela cultura</span><span>A pessoa completa</span></div>
    <div class="rv-linha" role="row"><span>O social</span><span>Necessário, mas filtrado pelas estruturas</span><span>Constitutivo, origem do psiquismo</span><span>O outro forma o eu</span></div>
    <div class="rv-linha" role="row"><span>Aprender</span><span>Desenvolvimento vem antes</span><span>Aprendizagem puxa o desenvolvimento</span><span>Avança por crises</span></div>
    <div class="rv-linha" role="row"><span>Afeto</span><span>Energia que move a ação</span><span>Unidade intelecto e afeto</span><span>A emoção vem primeiro</span></div>
    <div class="rv-linha" role="row"><span>Palavra-chave</span><span>Equilibração</span><span>Mediação e ZDP</span><span>Alternância funcional</span></div>
  </div>

  <h4 class="rv-sub">Piaget, por La Taille</h4>
  <div class="rv-cards2">
    <div><b>Coação</b> (relação assimétrica) → respeito unilateral → <b>heteronomia</b>. A criança julga pelas consequências (realismo moral).</div>
    <div><b>Cooperação</b> (entre iguais) → respeito mútuo → <b>autonomia</b>. Julga pela intenção; regras são acordos.</div>
  </div>
  <p class="rv-nota">Estágios: sensório-motor (0–2), pré-operatório (2–7), operatório concreto (7–11/12) e operatório formal (11/12 em diante).</p>

  <div class="rv-duas">
    <figure class="rv-fig">
      <figcaption>Vygotsky · zona de desenvolvimento proximal</figcaption>
      <svg viewBox="0 0 300 200" role="img" aria-label="Círculos concêntricos: o que faz sozinho, a ZDP com ajuda, e o que ainda não alcança">
        <circle cx="150" cy="100" r="92" class="f-s2"/>
        <circle cx="150" cy="100" r="64" class="f-soft"/>
        <circle cx="150" cy="100" r="34" class="f-acc"/>
        <text x="150" y="97" class="t-branco t-peq" text-anchor="middle">faz</text>
        <text x="150" y="110" class="t-branco t-peq" text-anchor="middle">sozinho</text>
        <text x="150" y="53" class="t-acc t-peq" text-anchor="middle">ZDP: faz com ajuda</text>
        <text x="150" y="22" class="t-ink3 t-peq" text-anchor="middle">ainda não alcança</text>
      </svg>
    </figure>
    <figure class="rv-fig">
      <figcaption>Wallon · alternância entre afeto e cognição</figcaption>
      <svg viewBox="0 0 300 200" role="img" aria-label="Estágios de Wallon alternando predomínio afetivo e cognitivo">
        <line x1="56" y1="62" x2="292" y2="62" class="s-line" stroke-width="1" stroke-dasharray="3 4"/>
        <line x1="56" y1="148" x2="292" y2="148" class="s-line" stroke-width="1" stroke-dasharray="3 4"/>
        <polyline points="80,62 130,148 180,62 230,148 280,62" class="s-acc" fill="none" stroke-width="3"/>
        <circle cx="80" cy="62" r="7" class="f-acc"/><circle cx="130" cy="148" r="7" class="f-acc2"/><circle cx="180" cy="62" r="7" class="f-acc"/><circle cx="230" cy="148" r="7" class="f-acc2"/><circle cx="280" cy="62" r="7" class="f-acc"/>
        <text x="4" y="66" class="t-acc t-peq">afetivo</text>
        <text x="4" y="152" class="t-ink2 t-peq">cognitivo</text>
        <text x="80" y="44" class="t-ink2 t-mini" text-anchor="middle">impulsivo</text>
        <text x="180" y="44" class="t-ink2 t-mini" text-anchor="middle">personalismo</text>
        <text x="298" y="44" class="t-ink2 t-mini" text-anchor="end">adolescência</text>
        <text x="130" y="174" class="t-ink2 t-mini" text-anchor="middle">sensório-motor</text>
        <text x="230" y="174" class="t-ink2 t-mini" text-anchor="middle">categorial</text>
      </svg>
    </figure>
  </div>
  <div class="rv-cards2">
    <div><b>Vygotsky:</b> mediação por <em>instrumentos</em> (sobre o mundo) e <em>signos</em> (sobre a mente; a linguagem é o principal). Tudo aparece duas vezes: entre pessoas, depois dentro da pessoa. Conceitos <em>cotidianos</em> e <em>científicos</em> se encontram; a escola transforma o pensamento.</div>
    <div><b>Wallon:</b> o ato mental nasce do ato motor (pensamento projetivo). A emoção é <em>contagiosa</em> e tem relação de filiação e antagonismo com a razão: no momento, uma reduz a outra.</div>
  </div>
</section>

<!-- 5 VEIGA -->
<section class="rv-sec" id="rv-veiga">
  <div class="rv-tit"><span class="rv-num">5</span><div><h3>Aula: gênese, dimensões, princípios e práticas</h3><p>Ilma Passos Alencastro Veiga (org.) · 2008</p></div></div>
  <blockquote class="rv-frase">A aula é um projeto de construção colaborativa entre professor e alunos.</blockquote>

  <div class="rv-eixos">
    <div><b>Gênese</b><span>A aula é uma invenção moderna</span></div>
    <div><b>Dimensões</b><span>Técnica, política, ética, estética</span></div>
    <div><b>Princípios</b><span>Criatividade e diálogo</span></div>
    <div><b>Práticas</b><span>Ensinar, aprender, pesquisar, avaliar</span></div>
  </div>

  <h4 class="rv-sub">Gênese da aula no Brasil</h4>
  <p class="rv-trilha"><span>Ratio Studiorum (jesuítas)</span><span>Aulas régias (Pombal, 1759)</span><span>Ensino individual</span><span>Ensino mútuo (monitores, lei de 1827)</span><span>Ensino simultâneo</span><span>Método intuitivo (lições de coisas)</span><span>Escola Nova</span><span>Tecnicismo</span><span>Reação crítica</span><span>Problematização</span></p>

  <div class="rv-cards2">
    <div><b>Araújo:</b> a aula é interlocução entre sujeitos, entre a <em>tecnia</em> (saber fazer) e a <em>polis</em> (saber para quê).</div>
    <div><b>Rios, ética:</b> reflexão crítica sobre a moral, não moralismo. Critica a visão “romanceada” e afetivista do professor por vocação.</div>
    <div><b>Estética:</b> sensibilidade e encantamento com o conhecimento, não decoração da sala.</div>
    <div><b>Criatividade</b> (Mitjáns Martínez): princípio funcional, mas mais um projeto orientador do que uma realidade fácil. <b>Diálogo</b> (Freire, Geertz): núcleo da comunicação, com diretividade do professor.</div>
    <div><b>Práticas:</b> a aula não depende da sala (canteiro de obras, escoteiros, hospital). Virtual e presencial não são rivais: ensino híbrido.</div>
    <div><b>Veiga:</b> projeto colaborativo de ação imediata. Professor e alunos problematizam, discutem, decidem, executam e avaliam juntos. Contra o planejamento mecânico, não contra o plano.</div>
  </div>
</section>

<!-- 6 LUCKESI -->
<section class="rv-sec" id="rv-luckesi">
  <div class="rv-tit"><span class="rv-num">6</span><div><h3>Avaliação da aprendizagem escolar</h3><p>Cipriano Carlos Luckesi · 22ª ed., 2011</p></div></div>
  <blockquote class="rv-frase">Avaliação é um juízo de qualidade sobre dados relevantes, tendo em vista uma tomada de decisão.</blockquote>

  <div class="rv-versus">
    <div class="lado-a"><h4>Verificação</h4><p><em>verum facere</em>: constatar</p><ul><li>Mede, dá nota, registra e para</li><li>Estática</li><li>É o que a escola pratica</li></ul></div>
    <div class="vs">×</div>
    <div class="lado-b"><h4>Avaliação</h4><p><em>a-valere</em>: dar valor</p><ul><li>Juízo de qualidade + decisão</li><li>Dinâmica</li><li>Sem decisão, não há avaliação</li></ul></div>
  </div>
  <div class="rv-versus">
    <div class="lado-a"><h4>Classificatória</h4><ul><li>Congela o aluno numa posição</li><li>Serve ao autoritarismo e à seletividade</li></ul></div>
    <div class="vs">×</div>
    <div class="lado-b"><h4>Diagnóstica</h4><ul><li>Momento do processo de aprender</li><li>Mostra o caminho e orienta o avanço</li></ul></div>
  </div>

  <div class="rv-cards2">
    <div><b>Pedagogia do exame:</b> tudo gira em torno de provas e notas. Consequências pedagógicas, psicológicas (submissão) e sociológicas (seletividade). Vem das pedagogias jesuítica e comeniana.</div>
    <div><b>Mínimos necessários × média:</b> 10 em redes e 0 em banco de dados dá média 5 e aprova quem não sabe banco de dados. O essencial tem de ser aprendido por todos.</div>
    <div><b>Erro:</b> de fonte de castigo a fonte de virtude. Só há erro onde há padrão; sem padrão, há <em>insucesso</em>. Às vezes o erro revela o ensino.</div>
    <div><b>Ato amoroso:</b> acolhedor, dialógico, inclusivo. Não é permissivo nem “aprovar todos”.</div>
  </div>
  <p class="rv-nota">Luckesi coloca tradicional, <b>renovada</b> e tecnicista no mesmo modelo liberal conservador. A Escola Nova, de novo, do lado conservador.</p>
</section>

<!-- 7 MEC ANTIRRACISTA -->
<section class="rv-sec" id="rv-mec">
  <div class="rv-tit"><span class="rv-num">7</span><div><h3>Educação antirracista: caminhos abertos pela Lei 10.639/03</h3><p>MEC/Secad · 2005</p></div></div>
  <blockquote class="rv-frase">A Lei 10.639 é conquista de décadas do Movimento Negro, e a escola precisa romper o silêncio sobre o racismo.</blockquote>

  <div class="rv-cards2">
    <div><b>Lei 10.639/2003</b> altera a LDB. <b>Art. 26-A:</b> história e cultura afro-brasileira obrigatórias, em escolas públicas e particulares, no fundamental e no médio. <b>Art. 79-B:</b> 20 de novembro no calendário escolar.</div>
    <div><b>Depois:</b> Parecer CNE/CP 3 e Resolução CNE/CP 1, de 2004 (diretrizes). Lei 11.645/2008 inclui a cultura <em>indígena</em>. Lei 14.759/2023: 20 de novembro vira feriado nacional.</div>
    <div><b>A luta (Sales dos Santos):</b> congresso do TEN (1950), Convenção do Negro pela Constituinte (1986), Marcha Zumbi dos Palmares (1995). Críticas: lei genérica, sem metas nem formação, pode virar letra morta.</div>
    <div><b>Cavalleiro:</b> negação e silêncio (“coisa de criança”), alunos negros no fundo, menos contato e elogios, expectativas baixas, livros com negros só na escravidão.</div>
  </div>

  <h4 class="rv-sub">O trio de Nilma Lino Gomes</h4>
  <div class="rv-trio">
    <div><b>Racismo</b><span>a doutrina</span><small>raças superiores e inferiores · individual ou institucional</small></div>
    <div><b>Preconceito</b><span>o julgamento</span><small>prévio, negativo, inflexível · aprendido, não inato</small></div>
    <div><b>Discriminação</b><span>a prática</span><small>põe racismo e preconceito em ação</small></div>
  </div>
  <p class="rv-nota"><b>Raça</b> não existe na biologia, mas existe na sociedade (raça social). <b>Mito da democracia racial:</b> esconde o racismo; 87% veem racismo no país, 96% dizem não ser racistas. Existe racismo sem racista? <b>Etnocentrismo</b> vira racismo quando o outro é visto como biologicamente inferior.</p>
</section>

<!-- 8 PINHEIRO -->
<section class="rv-sec" id="rv-pinheiro">
  <div class="rv-tit"><span class="rv-num">8</span><div><h3>Como ser um educador antirracista</h3><p>Bárbara Carine Soares Pinheiro · 2023</p></div></div>
  <blockquote class="rv-frase">Antirracismo é postura e prática, e começa por reconhecer o próprio lugar num sistema racista.</blockquote>
  <div class="rv-cards2">
    <div><b>Professor branco pode ser antirracista?</b> Sim. Exige reconhecer a <em>branquitude</em>, lugar social privilegiado, e o <em>pacto da branquitude</em> que preserva esses privilégios.</div>
    <div><b>Racismo à brasileira:</b> estético (cor, cabelo, traços), um “crime perfeito” sustentado pelo mito da democracia racial. Formas: individual, institucional, estrutural.</div>
    <div><b>Cotas:</b> reparação histórica, “não esmola”. Não substituem o investimento na escola básica, e precisam de transporte, alimentação e tecnologia.</div>
    <div><b>Prática:</b> currículo revisto, autores negros, saberes africanos e indígenas, “doadores de memórias”. Nada de ação só no 20 de novembro. Diversidade não se constrói, se celebra.</div>
    <div><b>Escola Maria Felipa</b> (Salvador): calendário afro-brasileiro e indígena, turmas com nomes de reinos africanos e impérios indígenas, formação de toda a equipe.</div>
    <div><b>Autora:</b> professora de <em>química</em> da UFBA. A pauta não é só das humanas.</div>
  </div>
</section>

<!-- 9 ESCOLA SEM HOMOFOBIA -->
<section class="rv-sec" id="rv-homofobia">
  <div class="rv-tit"><span class="rv-num">9</span><div><h3>Escola sem homofobia</h3><p>MEC · programa Brasil sem Homofobia (2004) · caderno de 2011</p></div></div>
  <blockquote class="rv-frase">Não falar do assunto é uma forma de manter as coisas como estão.</blockquote>

  <div class="rv-quatro">
    <div><b>Sexo</b><span>diferenças biológicas</span></div>
    <div><b>Gênero</b><span>papéis construídos social e culturalmente</span></div>
    <div><b>Identidade de gênero</b><span>quem a pessoa é e como se apresenta</span></div>
    <div><b>Orientação sexual</b><span>por quem se atrai · nem essência, nem “opção”</span></div>
  </div>

  <figure class="rv-fig rv-larga">
    <figcaption>A gradação da homofobia (termo de George Weinberg, 1972)</figcaption>
    <p class="rv-trilha rv-grad"><span class="leve">ridicularização</span><span class="leve">difamação</span><span class="leve">rejeição</span><span class="forte">discriminação</span><span class="forte">agressão física</span><span class="forte">extermínio</span></p>
  </figure>
  <div class="rv-cards2">
    <div><b>Heteronormatividade:</b> a heterossexualidade como norma natural. A homofobia é decorrência dela. O termo homofobia inclui lesbofobia e transfobia.</div>
    <div><b>Na escola:</b> silêncio como cumplicidade, livros que omitem pessoas LGBT, professores que reagem ao racismo mas calam diante da homofobia, homofobia internalizada que derruba autoestima e desempenho.</div>
    <div><b>Proposta:</b> transversalidade no currículo e ações no PPP, construído com toda a comunidade escolar.</div>
    <div><b>Contexto:</b> Stonewall (1969), Grupo Somos (anos 1970), ABGLT (1995). STF, 2019: homofobia e transfobia enquadradas na Lei do Racismo.</div>
  </div>
</section>

<!-- PEGADINHAS -->
<section class="rv-sec" id="rv-pegadinhas">
  <div class="rv-tit"><span class="rv-num">!</span><div><h3>As pegadinhas que mais caem</h3><p>Leia esta parte de novo no caminho da prova</p></div></div>
  <ul class="rv-armadilhas">
    <li><s>A Escola Nova é crítica.</s> Critica a escola tradicional, mas é <b>não crítica</b>.</li>
    <li><s>Catarse é receber o conteúdo.</s> Receber é <b>instrumentalização</b>; catarse é incorporar.</li>
    <li><s>A curvatura da vara defende a volta à escola tradicional.</s> É <b>estratégia provisória</b>.</li>
    <li><s>Os momentos de Saviani são passos rígidos.</s> São <b>momentos articulados</b>.</li>
    <li><s>Politecnia é dominar muitas técnicas.</s> São os <b>fundamentos científicos</b> das técnicas.</li>
    <li><s>O integrado articula ensino, pesquisa e extensão.</s> Articula <b>trabalho, ciência, cultura e tecnologia</b>.</li>
    <li><s>O Decreto 5.154 separou; o 2.208 reintegrou.</s> <b>97 separa, 2004 reintegra.</b></li>
    <li><s>Educação popular é a educação de adultos.</s> É <b>movimento</b>; a de adultos é compensatória.</li>
    <li><s>Piaget ignorou o social.</s> O social é <b>necessário</b>, mas filtrado pelas estruturas.</li>
    <li><s>Para Vygotsky, o desenvolvimento vem antes.</s> Isso é Piaget; em Vygotsky, a <b>aprendizagem puxa</b>.</li>
    <li><s>Na heteronomia, a criança julga pela intenção.</s> Julga pelas <b>consequências</b>.</li>
    <li><s>A emoção fortalece o raciocínio.</s> Em Wallon, no momento, uma <b>reduz</b> a outra.</li>
    <li><s>A dimensão ética é a vocação e o amor do professor.</s> É <b>reflexão crítica</b>, não moralismo.</li>
    <li><s>A escola pratica avaliação porque dá notas.</s> Pratica <b>verificação</b>.</li>
    <li><s>Avaliação amorosa é aprovar todos.</s> É <b>acolher para que aprenda</b>, com rigor.</li>
    <li><s>O preconceito é inato.</s> É <b>aprendido</b>, e por isso pode ser desaprendido.</li>
    <li><s>A Lei 10.639 vale só para escolas públicas.</s> Vale para <b>públicas e particulares</b>.</li>
    <li><s>Cotas substituem o investimento na escola básica.</s> São <b>reparação</b> e não excluem o investimento.</li>
    <li><s>O certo é “opção sexual”.</s> O termo é <b>orientação sexual</b>.</li>
    <li><s>Silenciar sobre racismo ou homofobia é neutralidade.</s> É <b>manter as coisas como estão</b>.</li>
  </ul>

  <h4 class="rv-sub">Os fios que ligam tudo</h4>
  <div class="rv-fios">
    <span>Vygotsky é a base psicológica da pedagogia histórico-crítica</span>
    <span>Os mínimos necessários de Luckesi conversam com o clássico de Saviani</span>
    <span>A politecnia de Frigotto e o clássico apontam para fundamentos, não ferramentas</span>
    <span>A aula colaborativa de Veiga e a prática social compartilhada de Saviani</span>
    <span>O silêncio aparece em Cavalleiro e no caderno sobre homofobia</span>
    <span>Saviani, Frigotto e Brandão defendem o acesso das classes populares ao saber, com ênfases diferentes</span>
  </div>
  <p class="rv-fim">Boa prova. Leia com calma, elimine as alternativas absolutas e desconfie de quem troca autor e teoria.</p>
</section>

</div>
`
};
