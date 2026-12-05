# Portfólio · Renata Pires

Site de portfólio da Renata Pires, estudante de Arquitetura e Urbanismo e analista de projetos em Aparecida de Goiânia. Ela modela ambientes no SketchUp e no Promob, renderiza no V-Ray e no Enscape e faz luminotécnico e executivo no AutoCAD.

## A ideia

O site tem cara de programa de modelagem, inspirado no SketchUp, com um modo de render inspirado no V-Ray, que são as ferramentas do dia a dia dela.

- **A capa é a tela de boas-vindas do programa**: o nome dela, a foto como "entidade selecionada" (caixa azul com alças). Ao abrir o site, a capa começa vazia: cada peça (a foto, "Renata", "Pires", cada botão e cada ícone da stack) está fora da tela, e quatro cursores do programa (azul, terracota, verde e grafite) vão buscá-las pela borda e trazê-las para o lugar com a ferramenta Mover. A peça arrastada fica selecionada, o cursor mostra "Mover · foto da capa", a barra de status narra o movimento e a caixa Medidas mostra a distância de cada arraste. Leva uns 6 segundos, com tempo para cada peça ir chegando; rolar, clicar ou teclar no meio conclui a montagem na hora. Quem pede menos movimento no sistema, ou abre o site no meio da página, vê a capa pronta.
- **Barra de título com menu** no topo e **barra de status** fixa embaixo, com a caixa de Medidas. As barras de rolagem seguem o mesmo cromo.
- **O Modelo 3D fica numa janela no meio da página** (depois de Sobre e Atuação), com barra de ferramentas, abas de cenas e bandeja à direita. O 3D só carrega quando o visitante chega perto dele. A janela chega com a rolagem: aparece crescendo um pouco, as ferramentas entram uma a uma com um pulo, as abas de cenas descem, os painéis da bandeja deslizam da direita e o botão de tela cheia surge por último; subindo, tudo se desfaz.
- **Uma sala de estar em 3D**, montada no código com primitivas: sofá, mesa de centro, tapete, pendente, luminária de piso, planta, prateleira, aparador e um quadro com a foto dela, apontado por uma etiqueta com linha de chamada.
- **Ferramentas**: Selecionar (mostra nome e medidas do objeto), Orbitar, Deslocar, Balde de tinta, Aproximar, Afastar e Zoom extensões. Atalhos: Espaço, O, H, B, + e - (aproximar e afastar), Shift+Z e R.
- **Cenas**: Ambiente, Retrato, Planta e Estar, com a câmera animada entre elas.
- **Tela cheia**: botão flutuante no canto inferior direito do 3D (ou tecla F). Na tela cheia, um botão no canto superior direito recolhe o painel lateral para o 3D ocupar a tela toda. No celular a tela cheia trava na horizontal; no iPhone, que não deixa travar, um aviso pede para girar. Usa a tela cheia do navegador; onde ela não existe (iPhone), o app ocupa a janela inteira. Esc ou F para sair.
- **Render**: troca o estilo de modelagem (faces claras, arestas pretas, céu e chão) por materiais, sombras e luz quente, com refino progressivo em passes só ao entrar no modo; depois, girar, pintar e mexer nas luzes redesenha direto em resolução cheia. O painel de **Luzes** (que dá para minimizar clicando no título) liga e desliga cada ponto (pendente, luminária de piso, destaque no quadro) e ajusta temperatura de cor (2700–4000 K) e intensidade, como num projeto luminotécnico. Dá para salvar a imagem em PNG.
- **Stack**: como a stack de um dev, numa janela de "Gerenciador de extensões". Os softwares ficam agrupados por etapa (Desenho 2D, Modelagem 3D, Modelagem BIM, Render e IA integrada), da mais usada para a menos usada, cada um com logotipo, o que ela faz com ele e etiquetas. Conforme a página rola, as extensões são "instaladas" uma por vez (a linha é traçada, o ícone entra com um pulo e o texto sobe), com "Instalando AutoCAD… (1 de 8)" na barra de status; subindo, são "desinstaladas". Os cartões de Como eu trabalho entram e saem do mesmo jeito. AutoCAD, SketchUp, Revit e Claude vêm do [Simple Icons](https://simpleicons.org); Promob, V-Ray e Enscape são os arquivos oficiais de promob.com e chaos.com, em `public/img/logos/`. O Codex usa o logotipo da OpenAI do Simple Icons, que não tem um ícone próprio para ele. A mesma stack aparece na capa só com os ícones; passando o mouse, a dica mostra o nome e onde ela usa cada software. Abaixo, **Como eu trabalho** traz comunicação, trabalho em equipe, proatividade e resiliência com ícones de traço.
- **Créditos em popup temporário**: alguns segundos depois de abrir o site, um cartão "Informações do modelo › Créditos" é desenhado no canto como pela ferramenta Retângulo (borda azul, face preenchida, alças de seleção) e some sozinho quando a barra do tempo acaba; o mouse em cima pausa. Não tem botão de fechar.
- **Animações guiadas pela rolagem**: como a escada, todas as seções avançam ao descer e voltam ao subir. Cada peça tem um progresso de 0 a 1 calculado pela posição dela na tela, e o CSS desenha o estado a partir dele: as linhas são traçadas da esquerda para a direita, as fotos abrem como uma janela, os ícones entram com um pulo e os textos sobem. No Sobre, a foto começa pequena e um cursor puxa a alça do canto com a ferramenta Escala até ela chegar no tamanho (a caixa Medidas acompanha de 38% a 100%), e os números contam até o valor final (a formatura conta de 2023 a 2028). Na capa, depois da montagem, cada peça sai de lado ao chegar perto do topo e volta ao subir. Quem pede menos movimento no sistema vê tudo pronto.
- **Dicas no padrão do app**: as dicas nativas do navegador viram balões escuros com setinha, e os atalhos entre parênteses viram teclas desenhadas (Orbitar `O`).
- **Cursores no padrão do app**: seta de seleção, seta com entidade azul nos clicáveis e, no 3D, cursores de orbitar e deslocar.
- **Seções abertas, sem caixas**: cada seção é uma faixa no mesmo papel, separada por uma linha fina, com a etiqueta do programa (número, ícone e nome da janela) numa linha em cima do título; o conteúdo usa a coluna inteira de 1240px, como no site do Lucas. As seções são: **Informações da entidade** (sobre), **Componentes** (o que ela faz), **Modelo 3D**, **Escada** (a trajetória como uma escada em corte: quando a escada inteira aparece na tela, o piso é traçado e cada degrau é puxado para cima, um por vez, com a altura contando ao lado como no Empurrar/Puxar; o próximo degrau, a formação em Arquitetura, fica tracejado. Os cursos aparecem com ícone no degrau da fase em que foram feitos (Informática em 2016, Promob e o ingresso em Arquitetura e Urbanismo na Anhanguera, no 2º semestre de 2023, como projetista 3D, SketchUp no estágio, Revit em 2026, Claude e Codex com MCP desde dezembro de 2026 e a graduação no próximo degrau). O ícone do Revit vem do Simple Icons), **Materiais** (habilidades) e **Exportar** (contato).
- Rolar o mouse sobre o 3D dá zoom (aproxima e afasta). Duplo clique enquadra a sala de novo. Fora do 3D a página rola normalmente.
- **No celular**: um dedo gira (ou desloca, com a ferramenta Deslocar), dois dedos dão zoom e deslocam, toque duplo enquadra a sala. Fora da tela cheia, deslizar para cima e para baixo rola a página em vez de prender o dedo no 3D; na tela cheia, todos os gestos vão para o 3D. O fim de uma pinça não conta como toque, então não seleciona nada sem querer.

As cores vêm do currículo dela (marrom, terracota, pêssego e creme).

## Como foi feito

| Parte | Ferramenta |
|---|---|
| 3D | Three.js, com a sala gerada em código e texturas desenhadas em canvas |
| Site | Vite, HTML, CSS e JavaScript, sem framework |
| Fontes | Fraunces e Manrope (Fontsource) |
| Hospedagem | Vercel |

## Estrutura

```
index.html        página, ferramentas, bandeja e janelas
src/data.js       conteúdo: perfil, áreas, trajetória, formação, habilidades e contato
src/scene.js      a sala em 3D: modelagem x render, luzes, cenas, balde de tinta
src/main.js       interface: ferramentas, painéis, estrutura, materiais e barra de status
src/style.css     visual e responsividade
public/img/       fotos
```

Para trocar um texto, uma data ou um contato, mexa em `src/data.js`.

## Currículo em PDF

O currículo que o site oferece para baixar (`public/curriculo-renata-pires.pdf`) é gerado a partir de `curriculo/curriculo.html`, uma página A4 em fundo branco e sem foto, com uma faixa de números, softwares com logotipo e os links de WhatsApp, e-mail e portfólio clicáveis. Depois de mudar o HTML, gere o PDF de novo (precisa do Chrome ou do Edge instalado):

```bash
npm run curriculo
```

Também há uma versão **ATS** (para sistemas de recrutamento e IAs): uma coluna, texto puro, títulos padrão, sem tabelas nem ícones. Os dados ficam em `curriculo/ats.py`, que gera `curriculo/renata-pires-curriculo-ats.docx` e `.pdf` (só precisa do Python e, para o PDF, do Chrome ou do Edge):

```bash
python curriculo/ats.py
```

O site está em [renata-pires.vercel.app](https://renata-pires.vercel.app), o mesmo endereço dos currículos. A Vercel está ligada a este repositório: cada push na `main` publica o site sozinho.

## Preview do link

A imagem que aparece junto com o link no WhatsApp, no LinkedIn e nas redes (`public/og-image.jpg`, 1200 × 630) é gerada a partir de `og/og.html`, no mesmo visual do site. Depois de mudar o HTML, gere de novo (precisa do Chrome ou do Edge e do Python com Pillow):

```bash
npm run og
```

## Rodar localmente

```bash
npm install
npm run dev
```

---

Desenvolvido por [Icaro França](https://github.com/IcaroFranca)
