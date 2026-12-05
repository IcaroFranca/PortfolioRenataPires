"""Currículo da Renata em formato ATS (lido com facilidade por sistemas de recrutamento e IAs).

Uma coluna só, texto puro, títulos de seção padrão, sem tabelas, ícones, imagens ou colunas.
Gera, a partir dos dados abaixo:
  curriculo/renata-pires-curriculo-ats.docx  (Word, o formato mais aceito pelos ATS)
  curriculo/renata-pires-curriculo-ats.pdf   (PDF com texto selecionável, via Chrome/Edge)

Uso:  python curriculo/ats.py
Só usa a biblioteca padrão do Python (o .docx é montado à mão).
"""
import html
import os
import subprocess
import zipfile
from pathlib import Path

HERE = Path(__file__).resolve().parent

NAME = 'Renata Pires'
TITLE = 'Analista de Projetos | Arquitetura e Interiores | Projetos 3D'
CONTACT = [
    'Aparecida de Goiânia, GO, Brasil',
    'WhatsApp: +55 (62) 98463-6694',
    'E-mail: interioresrenatapires@gmail.com',
    'Portfólio: https://renata-pires.vercel.app',
]

SECTIONS = [
    ('RESUMO PROFISSIONAL', [
        ('p', 'Analista de projetos e estudante de Arquitetura e Urbanismo, com experiência desde 2022 em '
              'projetos arquitetônicos, projetos executivos, projetos de interiores e modelagem 3D. Atuação em '
              'projeto luminotécnico e detalhamento no AutoCAD, modelagem de ambientes e móveis planejados no '
              'SketchUp e no Promob, modelagem BIM no Revit e renderização no V-Ray e no Enscape. Uso avançado de IA desde 12/2026: '
              'Claude e Codex integrados às ferramentas de projeto via MCP para agilizar tarefas repetitivas.'),
    ]),
    ('EXPERIÊNCIA PROFISSIONAL', [
        ('job', 'Analista de Projetos', 'Flexibase', '', '06/2024 – Atual', [
            'Desenvolvimento de projetos arquitetônicos.',
            'Elaboração de projetos executivos.',
            'Modelagem e apresentação de projetos 3D.',
            'Uso de IA (Claude e Codex via MCP) integrada às ferramentas de projeto.',
        ]),
        ('job', 'Estagiária de Arquitetura', 'Flexibase', '', '06/2024 – 12/2024', [
            'Apoio no desenvolvimento de projetos arquitetônicos, executivos e 3D.',
        ]),
        ('job', 'Projetista 3D', 'Carol Santana Interiores', '', '02/2022 – 05/2024', [
            'Modelagem 3D de ambientes e móveis planejados no Promob.',
            'Projeto luminotécnico no AutoCAD.',
            'Detalhamento de projetos de interiores para execução.',
        ]),
        ('job', 'Auxiliar Financeiro', 'Associação Brasil Saúde e Ação (Brasa)', '', '02/2016 – 07/2016', [
            'Apoio às rotinas da área financeira da associação.',
        ]),
    ]),
    ('FORMAÇÃO ACADÊMICA', [
        ('line', 'Bacharelado em Arquitetura e Urbanismo – Anhanguera', '2º sem. 2023 – 1º sem. 2028 (previsão)'),
    ]),
    ('CURSOS', [
        ('line', 'Revit', 'Concluído em 2026'),
        ('line', 'Promob', 'Concluído'),
        ('line', 'SketchUp', 'Nível intermediário'),
        ('line', 'Informática', 'Nível intermediário'),
    ]),
    ('HABILIDADES TÉCNICAS', [
        ('line', 'AutoCAD', 'Desenho 2D, projeto luminotécnico, projeto executivo e detalhamento'),
        ('line', 'SketchUp', 'Modelagem 3D de ambientes e volumetria'),
        ('line', 'Promob', 'Móveis planejados e interiores'),
        ('line', 'Revit', 'Modelagem BIM'),
        ('line', 'V-Ray e Enscape', 'Renderização realista, renderização em tempo real e passeio virtual'),
        ('line', 'Claude e Codex (MCP)', 'Nível avançado | IA integrada às ferramentas de projeto e automação de tarefas'),
        ('line', 'Áreas', 'Projeto arquitetônico; projeto executivo; projeto de interiores; projeto luminotécnico; '
                          'modelagem 3D; renderização; detalhamento técnico; móveis planejados; inteligência artificial.'),
    ]),
    ('COMPETÊNCIAS COMPORTAMENTAIS', [
        ('p', 'Boa comunicação; trabalho em equipe; proatividade; resiliência.'),
    ]),
]


# ---------------------------------------------------------------- HTML → PDF
def build_html():
    e = html.escape
    out = [f'''<!doctype html><html lang="pt-BR"><head><meta charset="UTF-8"><title>{e(NAME)} – Currículo</title>
<style>
@page {{ size: A4; margin: 10mm 17mm; }}
body {{ font-family: Arial, Helvetica, sans-serif; font-size: 10pt; line-height: 1.28; color: #000; margin: 0; }}
h1 {{ font-size: 20pt; margin: 0 0 2pt; }}
.title {{ font-size: 11.5pt; font-weight: bold; margin: 0 0 4pt; }}
.contact {{ margin: 0 0 10pt; }}
h2 {{ font-size: 11pt; margin: 9pt 0 3pt; padding-bottom: 2pt; border-bottom: 1px solid #000; }}
h3 {{ font-size: 10pt; margin: 6pt 0 0; }}
p {{ margin: 0 0 4pt; }}
p.ln {{ margin: 0 0 1.5pt; }}
ul {{ margin: 2pt 0 4pt 16pt; padding: 0; }}
a {{ color: #000; text-decoration: none; }}
</style></head><body>
<h1>{e(NAME)}</h1>
<p class="title">{e(TITLE)}</p>
<p class="contact">''']
    parts = []
    for c in CONTACT:
        k, _, v = c.partition(': ')
        if v.startswith('http'):
            parts.append(f'{e(k)}: <a href="{e(v)}">{e(v)}</a>')
        elif v.startswith('+55'):
            parts.append(f'{e(k)}: <a href="https://wa.me/5562984636694">{e(v)}</a>')
        elif '@' in v:
            parts.append(f'{e(k)}: <a href="mailto:{e(v)}">{e(v)}</a>')
        else:
            parts.append(e(c))
    out.append('<br>'.join(parts) + '</p>')
    for head, items in SECTIONS:
        out.append(f'<h2>{e(head)}</h2>')
        for it in items:
            if it[0] == 'p':
                out.append(f'<p>{e(it[1])}</p>')
            elif it[0] == 'line':
                out.append(f'<p class="ln"><b>{e(it[1])}</b> – {e(it[2])}</p>')
            else:
                _, role, org, place, when, bullets = it
                out.append(f'<h3>{e(role)} – {e(org)}</h3><p>{e(when)}</p><ul>')
                out += [f'<li>{e(b)}</li>' for b in bullets]
                out.append('</ul>')
    out.append('</body></html>')
    return '\n'.join(out)


def find_browser():
    for p in [os.environ.get('CHROME_PATH'),
              r'C:\Program Files\Google\Chrome\Application\chrome.exe',
              r'C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe',
              '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome',
              '/usr/bin/google-chrome', '/usr/bin/chromium']:
        if p and Path(p).exists():
            return p
    return None


# ---------------------------------------------------------------- DOCX (montado à mão)
def run(text, bold=False, size=None):
    rpr = ''
    if bold or size:
        rpr = '<w:rPr>' + ('<w:b/>' if bold else '') + (f'<w:sz w:val="{size}"/><w:szCs w:val="{size}"/>' if size else '') + '</w:rPr>'
    return f'<w:r>{rpr}<w:t xml:space="preserve">{html.escape(text, quote=False)}</w:t></w:r>'


def para(runs, style=None, after=80, before=0, bullet=False, border=False):
    ppr = f'<w:pPr>{f"<w:pStyle w:val=\"{style}\"/>" if style else ""}'
    if bullet:
        ppr += '<w:numPr><w:ilvl w:val="0"/><w:numId w:val="1"/></w:numPr>'
    if border:
        ppr += '<w:pBdr><w:bottom w:val="single" w:sz="6" w:space="1" w:color="000000"/></w:pBdr>'
    ppr += f'<w:spacing w:before="{before}" w:after="{after}"/></w:pPr>'
    return f'<w:p>{ppr}{"".join(runs)}</w:p>'


def build_docx(path):
    body = [para([run(NAME, bold=True, size=40)], after=40),
            para([run(TITLE, bold=True, size=23)], after=60)]
    body += [para([run(c)], after=0) for c in CONTACT]
    for head, items in SECTIONS:
        body.append(para([run(head, bold=True, size=22)], style='Heading1', before=240, after=80, border=True))
        for it in items:
            if it[0] == 'p':
                body.append(para([run(it[1])]))
            elif it[0] == 'line':
                body.append(para([run(it[1], bold=True), run(f' – {it[2]}')], after=30))
            else:
                _, role, org, place, when, bullets = it
                body.append(para([run(f'{role} – {org}', bold=True)], style='Heading2', before=140, after=0))
                body.append(para([run(when)], after=40))
                body += [para([run(b)], bullet=True, after=20) for b in bullets]
    document = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                '<w:document xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main"><w:body>'
                + ''.join(body) +
                '<w:sectPr><w:pgSz w:w="11906" w:h="16838"/>'
                '<w:pgMar w:top="1021" w:right="1134" w:bottom="1021" w:left="1134" w:header="0" w:footer="0" w:gutter="0"/></w:sectPr>'
                '</w:body></w:document>')
    styles = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
              '<w:styles xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
              '<w:docDefaults><w:rPrDefault><w:rPr><w:rFonts w:ascii="Arial" w:hAnsi="Arial" w:cs="Arial" w:eastAsia="Arial"/>'
              '<w:sz w:val="21"/><w:szCs w:val="21"/><w:lang w:val="pt-BR"/></w:rPr></w:rPrDefault>'
              '<w:pPrDefault><w:pPr><w:spacing w:after="80" w:line="264" w:lineRule="auto"/></w:pPr></w:pPrDefault></w:docDefaults>'
              '<w:style w:type="paragraph" w:default="1" w:styleId="Normal"><w:name w:val="Normal"/></w:style>'
              '<w:style w:type="paragraph" w:styleId="Heading1"><w:name w:val="heading 1"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="0"/></w:pPr><w:rPr><w:b/></w:rPr></w:style>'
              '<w:style w:type="paragraph" w:styleId="Heading2"><w:name w:val="heading 2"/><w:basedOn w:val="Normal"/><w:next w:val="Normal"/><w:pPr><w:keepNext/><w:outlineLvl w:val="1"/></w:pPr><w:rPr><w:b/></w:rPr></w:style>'
              '</w:styles>')
    numbering = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                 '<w:numbering xmlns:w="http://schemas.openxmlformats.org/wordprocessingml/2006/main">'
                 '<w:abstractNum w:abstractNumId="0"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="bullet"/>'
                 '<w:lvlText w:val="•"/><w:lvlJc w:val="left"/><w:pPr><w:ind w:left="360" w:hanging="240"/></w:pPr></w:lvl></w:abstractNum>'
                 '<w:num w:numId="1"><w:abstractNumId w:val="0"/></w:num></w:numbering>')
    content_types = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                     '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types">'
                     '<Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/>'
                     '<Default Extension="xml" ContentType="application/xml"/>'
                     '<Override PartName="/word/document.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.document.main+xml"/>'
                     '<Override PartName="/word/styles.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.styles+xml"/>'
                     '<Override PartName="/word/numbering.xml" ContentType="application/vnd.openxmlformats-officedocument.wordprocessingml.numbering+xml"/>'
                     '<Override PartName="/docProps/core.xml" ContentType="application/vnd.openxmlformats-package.core-properties+xml"/>'
                     '</Types>')
    rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
            '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/officeDocument" Target="word/document.xml"/>'
            '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/package/2006/relationships/metadata/core-properties" Target="docProps/core.xml"/>'
            '</Relationships>')
    doc_rels = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
                '<Relationships xmlns="http://schemas.openxmlformats.org/package/2006/relationships">'
                '<Relationship Id="rId1" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/styles" Target="styles.xml"/>'
                '<Relationship Id="rId2" Type="http://schemas.openxmlformats.org/officeDocument/2006/relationships/numbering" Target="numbering.xml"/>'
                '</Relationships>')
    core = ('<?xml version="1.0" encoding="UTF-8" standalone="yes"?>'
            '<cp:coreProperties xmlns:cp="http://schemas.openxmlformats.org/package/2006/metadata/core-properties" '
            'xmlns:dc="http://purl.org/dc/elements/1.1/">'
            f'<dc:title>Currículo – {NAME}</dc:title><dc:creator>{NAME}</dc:creator><dc:language>pt-BR</dc:language>'
            '</cp:coreProperties>')
    with zipfile.ZipFile(path, 'w', zipfile.ZIP_DEFLATED) as z:
        z.writestr('[Content_Types].xml', content_types)
        z.writestr('_rels/.rels', rels)
        z.writestr('word/document.xml', document)
        z.writestr('word/styles.xml', styles)
        z.writestr('word/numbering.xml', numbering)
        z.writestr('word/_rels/document.xml.rels', doc_rels)
        z.writestr('docProps/core.xml', core)


if __name__ == '__main__':
    html_path = HERE / 'ats.html'
    html_path.write_text(build_html(), encoding='utf-8')
    pdf_path = HERE / 'renata-pires-curriculo-ats.pdf'
    docx_path = HERE / 'renata-pires-curriculo-ats.docx'
    build_docx(docx_path)
    browser = find_browser()
    if browser:
        subprocess.run([browser, '--headless=new', '--disable-gpu', '--no-pdf-header-footer',
                        f'--print-to-pdf={pdf_path}', html_path.as_uri()], check=True)
    else:
        print('Chrome/Edge não encontrado: PDF não gerado (defina CHROME_PATH).')
    print('Gerados:', docx_path.name, pdf_path.name if browser else '')
