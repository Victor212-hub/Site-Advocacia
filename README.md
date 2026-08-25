# Advocacia Anderson Luciano — Site institucional 2.0

Site institucional estático, responsivo e acessível para apresentação do escritório, organização de informações jurídicas gerais e contato com a equipe. A versão 2.0 preserva a identidade em azul-marinho, dourado e branco e torna a navegação mais útil sem realizar diagnóstico jurídico nem prometer resultados.

Site publicado: [victor212-hub.github.io/Site-Advocacia](https://victor212-hub.github.io/Site-Advocacia/)

## Principais recursos

- hero com apresentação objetiva e chamadas para contato e áreas de atuação;
- áreas de atuação pesquisáveis e clicáveis, com conteúdo educativo em painel acessível;
- busca local, instantânea e sem recarregar a página;
- documentos organizados por assunto, apresentados como referências que podem variar conforme o caso;
- perguntas frequentes em accordion;
- menu responsivo, navegação por âncoras e indicação da seção atual;
- chamadas para o WhatsApp usando somente o contato já cadastrado no projeto;
- localização e informações institucionais baseadas nos dados existentes;
- foco visível, navegação por teclado, atributos ARIA e suporte a `prefers-reduced-motion`;
- metadados de SEO, Open Graph, dados estruturados, `robots.txt` e `sitemap.xml`;
- imagens WebP dimensionadas para a interface e ícones para navegador/dispositivos Apple.

O conteúdo das áreas é informativo. A documentação e as circunstâncias de cada situação devem ser avaliadas individualmente por profissional habilitado.

## Tecnologias

- HTML5 semântico;
- CSS3 responsivo, sem framework;
- JavaScript puro, sem biblioteca de interface;
- Google Fonts;
- Google Maps incorporado;
- links diretos para o WhatsApp.

Não há gerenciador de pacotes, etapa de compilação ou dependência de servidor. O projeto pode ser publicado diretamente em hospedagem estática e continua compatível com o GitHub Pages.

## Estrutura

```text
Site-Advocacia/
├── index.html
├── privacidade.html
├── style.css
├── script.js
├── img/
│   ├── frente_advocacia.jpeg          # original preservado
│   ├── logo_advocacia_adobe.png       # original preservado
│   ├── logo_advocia.png               # original preservado
│   ├── fachada-escritorio.webp        # versão otimizada, 900 × 975
│   ├── logo-anderson-luciano.webp     # versão otimizada, 960 × 960
│   ├── logo-monograma.webp            # versão otimizada, 160 × 160
│   ├── favicon-32.png                  # favicon, 32 × 32
│   └── apple-touch-icon.png            # ícone Apple, 180 × 180
├── robots.txt
├── sitemap.xml
├── .nojekyll
├── LICENSE.txt
└── README.md
```

## Teste local

Abrir `index.html` diretamente funciona para uma conferência rápida. Para reproduzir melhor o comportamento de uma hospedagem, use um servidor HTTP local na raiz do projeto.

Com Python:

```powershell
cd "C:\caminho\para\Site-Advocacia"
python -m http.server 8000
```

Depois acesse [http://localhost:8000](http://localhost:8000). Encerre o servidor com `Ctrl+C`.

Checklist recomendado antes de publicar:

1. Verifique menu, âncoras, busca, cards, painel de detalhes, filtros de documentos e FAQ.
2. Teste a navegação somente com teclado, incluindo `Tab`, `Shift+Tab`, `Enter`, `Espaço` e `Esc`.
3. Confira as larguras de 320, 360, 375, 390, 412 e 430 px, além de tablet e desktop.
4. Confirme que não existe rolagem horizontal e que os botões têm área confortável para toque.
5. Abra o console do navegador e confirme que não há erros.
6. Teste os links internos, o mapa, “Como chegar” e o WhatsApp sem enviar mensagens involuntariamente.
7. Revise os dados profissionais e o conteúdo jurídico antes de cada publicação.

## Publicação no GitHub Pages

O site usa caminhos relativos para os arquivos locais e não precisa de build. No repositório do GitHub:

1. Abra **Settings → Pages**.
2. Em **Build and deployment**, selecione publicação a partir de uma branch.
3. Escolha a branch de produção e a pasta `/ (root)`.
4. Salve e aguarde a publicação.

O arquivo `.nojekyll` informa ao GitHub Pages que o conteúdo deve ser servido diretamente, sem processamento do Jekyll.

Como este é um site de projeto, o GitHub o publica no subdiretório `/Site-Advocacia/`; por isso, o `robots.txt` também fica nesse subdiretório. O sitemap continua disponível pela URL absoluta declarada no arquivo e pode ser enviado diretamente às ferramentas de busca. Com um domínio próprio, `robots.txt` e `sitemap.xml` passarão a ficar na raiz do domínio.

## Domínio próprio no futuro

Não crie o arquivo `CNAME` antes de definir o domínio. Quando o domínio estiver disponível:

1. Configure os registros DNS conforme a [documentação oficial do GitHub Pages](https://docs.github.com/pt/pages/configuring-a-custom-domain-for-your-github-pages-site/managing-a-custom-domain-for-your-github-pages-site). Para um subdomínio como `www`, o destino normalmente será `victor212-hub.github.io`, sem o nome do repositório; para o domínio raiz, siga os registros vigentes indicados pelo GitHub.
2. Cadastre o domínio em **Settings → Pages → Custom domain**. O GitHub poderá criar ou atualizar o arquivo `CNAME` com uma única linha contendo o domínio.
3. Aguarde a validação do DNS e ative **Enforce HTTPS** quando a opção estiver disponível.
4. Troque todas as URLs absolutas do endereço atual pelo novo domínio. Isso inclui, no mínimo:
   - URL canônica, Open Graph e dados estruturados em `index.html`;
   - diretiva `Sitemap` em `robots.txt`;
   - elemento `<loc>` em `sitemap.xml`.
5. Pesquise por `victor212-hub.github.io` em todo o projeto para garantir que nenhuma referência antiga permaneceu.

Os caminhos relativos de CSS, JavaScript e imagens não precisam ser alterados nessa migração.

## Manutenção responsável

- Não publique OAB, horários, e-mail, endereço, telefones ou nomes sem confirmação.
- Não transforme os textos educativos em promessa de direito ou resultado.
- Ao incluir uma nova área, atualize tanto o conteúdo exibido quanto os termos usados pela busca.
- Comprima novas imagens e informe `width` e `height` no HTML para reduzir mudanças de layout.
- Atualize a data do `sitemap.xml` quando houver alteração editorial relevante.

## Informações que ainda precisam ser confirmadas

- número de inscrição OAB/UF dos profissionais;
- composição atual da equipe: os materiais originais e a fachada mencionam Dr. Anderson
  Luciano, Dra. Ana Maria Costa e Dr. Ercio Costa, mas a versão pública anterior destacava
  apenas Dr. Anderson Luciano;
- horário exato de atendimento;
- disponibilidade de atendimento remoto ou para outras cidades;
- eventual atuação nas áreas Administrativa e de salário-maternidade, citadas somente na
  fachada, e em Direito Penal, citado apenas nos metadados antigos;
- qualificação completa do responsável pelo tratamento de dados, caso o aviso técnico de
  privacidade seja convertido em uma política jurídica abrangente.

Esses dados não foram completados por inferência na versão 2.0.

## Licença

Consulte [LICENSE.txt](LICENSE.txt). Imagens, marcas e dados profissionais devem ser usados somente com a autorização de seus titulares.
