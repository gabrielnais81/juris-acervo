# JurisAcervo

**Versão 0.2.0 · MIT · Projeto em estágio inicial**

Organizador local de jurisprudência para estudantes e pesquisadores do Direito. A ideia é facilitar a comparação de decisões a partir de seu contexto, tese, fontes e anotações, sem depender de uma conta ou de um servidor.

## Funcionalidades

- Cadastro, edição e exclusão de registros com título, tribunal, órgão julgador, processo, data, temas, resumo, tese, anotações e fonte.
- Busca textual insensível a acentos e maiúsculas; filtros por tribunal e tema.
- Ordenação por julgamento recente, antigo ou título; indicadores do acervo.
- Comparação lado a lado de duas decisões (selecione duas no acervo e clique em Comparar).
- Exportação dos resultados filtrados para CSV (compatível com planilhas).
- Backup completo em JSON e importação cumulativa com validação e deduplicação.
- Exemplos fictícios opcionais, claramente identificados.
- Layout adaptável a celular e computador.

## Como usar

Baixe os arquivos deste repositório na mesma pasta e abra `index.html` em um navegador moderno. Também é possível servir os arquivos localmente:

```bash
python3 -m http.server 8000
```

Acesse `http://localhost:8000`. Não há dependências externas, cadastro ou necessidade de chave de API.

O programa mantém os registros no armazenamento local do navegador. Não envia os registros para servidores, mas também não criptografa os dados no dispositivo. Evite armazenar autos sigilosos, documentos de clientes ou dados pessoais desnecessários. Navegadores diferentes não compartilham o acervo. Exporte backups em JSON para preservação e transferência. Limpar os dados do navegador pode apagar o acervo.

## Limites

Não consulta tribunais automaticamente, não gera decisões e não substitui a verificação de jurisprudência nas fontes oficiais. O usuário é responsável por cadastrar, conferir e atualizar as referências. Os exemplos não são precedentes e não devem ser citados.

## Desenvolvimento e testes

HTML, CSS e JavaScript sem dependências. `core.js` contém validação, busca e serialização; `app.js` integra a interface e o armazenamento. Execute:

```bash
node --test core.test.js
```

## Contribuições e manutenção

O projeto está aberto a sugestões reais de usuários e colaboradores. Leia [CONTRIBUTING.md](CONTRIBUTING.md), consulte [ROADMAP.md](ROADMAP.md) e veja o [histórico de versões](CHANGELOG.md). Para problemas de segurança, consulte [SECURITY.md](SECURITY.md).

Licença: [MIT](LICENSE). O projeto não possui adoção consolidada nem integração oficial com tribunais; seu objetivo é atender necessidades concretas de pesquisa jurídica.
