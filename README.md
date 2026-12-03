# Portfólio · Renata Pires

Site de portfólio da Renata Pires, estudante de Arquitetura e Urbanismo e analista de projetos em Aparecida de Goiânia. Ela faz projetos 3D no Promob, projeto luminotécnico no AutoCAD e projetos executivos.

## A ideia

O site é um ambiente de interiores. A capa é um cômodo no escuro: o cursor (ou o dedo) é um facho de luz, o interruptor acende o ambiente e o dimmer muda a temperatura de cor de 2700 K a 4000 K, como num projeto luminotécnico. A cor escolhida acompanha o site inteiro.

- **Sobre** é o memorial.
- **O que eu faço** mostra as três frentes: 3D, luminotécnico e executivo.
- **Trajetória** é o cronograma, do mais recente ao mais antigo.
- **Habilidades** é uma paleta de materiais: cada ferramenta é uma amostra (AutoCAD é latão, SketchUp é linho, Promob é carvalho, V-Ray é mármore, Enscape é vidro canelado) que vira para mostrar o detalhe. As texturas são feitas só com CSS.
- **Contato** fica num arco, como a moldura da foto.

As cores vêm do próprio currículo dela (marrom, pêssego e creme).

## Como foi feito

| Parte | Ferramenta |
|---|---|
| Site | Vite, HTML, CSS e JavaScript, sem framework |
| Fontes | Fraunces e Manrope (Fontsource) |
| Hospedagem | Vercel |

## Estrutura

```
index.html        página e textos fixos
src/data.js       conteúdo: áreas, trajetória, formação, habilidades e contato
src/main.js       monta as seções, luz da capa, dimmer e animações
src/style.css     visual e responsividade
public/img/       fotos
```

Para trocar um texto, uma data ou um contato, mexa em `src/data.js`.

## Rodar localmente

```bash
npm install
npm run dev
```

---

Desenvolvido por [Icaro França](https://github.com/IcaroFranca)
