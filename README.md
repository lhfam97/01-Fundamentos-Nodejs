# Fundamentos de Node.js

> Estudos práticos sobre fundamentos de Node.js (Ignite – Rocketseat)

---

##  Sobre este projeto

Este repositório reúne exercícios e experimentos do módulo **Fundamentos do Node.js** do curso **Ignite**, da Rocketseat. O objetivo é aplicar e reforçar conceitos essenciais como:

- Manipulação de streams (leitura e escrita)
- Leitura e escrita de arquivos (usando `fs`)
- Uso de módulos, `package.json` e scripts NPM
- Criação de servidores HTTP simples (se incluído)
- Boas práticas em JavaScript e Node.js

---

##  Estrutura do projeto

```
.
├── src/
│   └── (códigos e exercícios)
├── streams/
│   └── (exemplos de uso de streams)
├── .gitignore
├── package.json
└── README.md
```

- **src/** – contém exemplos e exercícios principalmente focados em funcionalidades básicas.
- **streams/** – arquivos demonstrando uso de *streams*, leitura/escrita de codificação, etc.
- **package.json** – dependências e scripts do projeto.

---

##  Pré-requisitos

- Node.js **v14** ou superior (recomenda-se a versão LTS atual; consulte com `node -v`)
- NPM (geralmente já instalado com o Node.js)
- (Opcional) [nvm](https://github.com/nvm-sh/nvm) para gerenciar versões do Node.js

---

##  Instalação e execução

1. Clone o repositório:

   ```bash
   git clone https://github.com/lhfam97/01-Fundamentos-Nodejs.git
   cd 01-Fundamentos-Nodejs
   ```

2. Instale as dependências (caso haja):

   ```bash
   npm install
   ```

3. Execute um exercício específico (substitua `<script-name>` conforme definido em `package.json`):

   ```bash
   npm run <script-name>
   ```

4. Para rodar diretamente um arquivo, use:

   ```bash
   node src/nome-do-arquivo.js
   ```

---

##  Exemplos de comandos úteis

Se o `package.json` tiver scripts como:

```json
"scripts": {
  "streams": "node streams/exemplo-stream.js",
  "start": "node src/index.js"
}
```

Você poderá executar:

- `npm run streams` – executa o exemplo de stream
- `npm start` – inicia o exercício principal (caso exista)

---

##  Conteúdos previstos

| Tema                          | Descrição |
|-------------------------------|-----------|
| Leitura de arquivos           | Uso do módulo `fs` para ler arquivos de forma síncrona ou assíncrona |
| Escrita em arquivos           | Gerenciamento básico de escrita com `fs.writeFile` ou streams |
| Streams de leitura/escrita    | Processamento de arquivos grandes de forma eficiente |
| Processamento de CSV (se houver) | Leitura e parsing de arquivos CSV usando streams |
| Módulos e `package.json`      | Organização de código e execução via scripts NPM |
| Servidor HTTP básico (se incluído) | Criação de endpoints simples com `http.createServer()` |

---

## 🆘 Como contribuir

1. Faça um _fork_ deste repositório.
2. Crie uma _branch_ com a sua feature: `git checkout -b minha-feature`.
3. Comite suas alterações: `git commit -m "Descrição da feature"`.
4. Envie para o seu repositório remoto: `git push origin minha-feature`.
5. Abra um Pull Request para este repositório.

---

##  Licença

Este projeto está licenciado sob a **Licença MIT** — consulte o arquivo [LICENSE](LICENSE) para mais detalhes.
