# Contribuindo com o JurisAcervo

O projeto está em estágio inicial. Estudantes de Direito, pesquisadores e desenvolvedores são bem-vindos, inclusive para relatar dificuldades de uso e melhorar a documentação.

## Reportar um problema

Abra uma [issue](https://github.com/gabrielnais81/juris-acervo/issues/new) descrevendo:
- O que você esperava e o que ocorreu.
- Os passos para reproduzir o problema, versão e navegador.
- Um exemplo **fictício**, se for necessário reproduzir algum dado.

Não publique informações pessoais, peças sigilosas, senhas ou detalhes de vulnerabilidades em uma issue pública. Para vulnerabilidades, veja [SECURITY.md](SECURITY.md).

## Alterar o código

1. Faça um fork e crie um branch a partir de main.
2. Rode a aplicação localmente com `python3 -m http.server 8000`.
3. Faça alterações pequenas e relacionadas ao objetivo.
4. Rode `node --test core.test.js`, teste a interface e atualize os testes e a documentação quando necessário.
5. Crie um pull request com a motivação, resumo, instruções de teste, resultados obtidos e limitações conhecidas. A revisão de código deve verificar correção, segurança, acessibilidade e a ausência de dados sigilosos.

Não cite exemplos simulados como decisões judiciais. Para dados reais, utilize fontes oficiais e respeite a proteção de dados e as condições de acesso.

As contribuições submetidas para inclusão são disponibilizadas sob a licença MIT do projeto, conforme a licença aplicável ao código.

## Manutenção

O mantenedor responsável é [gabrielnais81](https://github.com/gabrielnais81). A triagem deve verificar duplicatas, reprodução e gravidade. Alterações revisadas e testadas podem ser reunidas em versões numeradas com notas no [CHANGELOG](CHANGELOG.md). Não há compromisso de prazo de atendimento.
