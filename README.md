# Sistema de Gerenciamento de Servidores Públicos

Sistema Angular para gerenciamento de servidores públicos municipais com interface moderna e responsiva.

## 🚀 Funcionalidades

- **Dashboard Principal**: Interface centralizada com navegação lateral
- **Gestão de Secretarias**: CRUD completo para secretarias municipais
- **Gestão de Servidores**: CRUD completo para servidores públicos
- **Validações**: Validações robustas nos formulários
- **Interface Responsiva**: Design adaptável para diferentes dispositivos
- **Tratamento de Erros**: Interceptors para tratamento global de erros

## 🛠️ Tecnologias Utilizadas

- **Angular 19**: Framework principal
- **Angular Material**: Componentes de UI
- **TypeScript**: Linguagem de programação
- **RxJS**: Programação reativa
- **SCSS**: Pré-processador CSS

## 📁 Estrutura do Projeto

```
src/app/
├── pages/                    # Páginas da aplicação
│   ├── dashboard/           # Dashboard principal
│   ├── secretarias/         # Páginas de secretarias
│   └── servidores/          # Páginas de servidores
├── models/                  # Modelos de dados
├── services/                # Serviços para comunicação com API
├── interceptors/            # Interceptors HTTP
├── shared/                  # Componentes e utilitários compartilhados
└── guards/                  # Guards de rota (se necessário)
```

## 🚀 Como Executar

### Pré-requisitos

- Node.js (versão 18 ou superior)
- npm ou yarn
- Backend Spring Boot rodando na porta 8080

### Instalação

1. **Clone o repositório**
   ```bash
   git clone <url-do-repositorio>
   cd servidor-management-frontend
   ```

2. **Instale as dependências**
   ```bash
   npm install
   ```

3. **Execute o projeto**
   ```bash
   npm start
   ```

4. **Acesse a aplicação**
   ```
   http://localhost:4200
   ```

### Scripts Disponíveis

- `npm start`: Executa o servidor de desenvolvimento
- `npm run build`: Gera build de produção
- `npm run watch`: Executa build em modo watch
- `npm test`: Executa os testes unitários

## 🔧 Configuração

### Environment

Configure a URL da API no arquivo `src/environments/environment.ts`:

```typescript
export const environment = {
  production: false,
  apiUrl: 'http://localhost:8080'  // URL do seu backend
};
```

### Backend

Certifique-se de que o backend Spring Boot está rodando com:
- CORS habilitado
- Endpoints disponíveis:
  - `GET/POST/PUT/DELETE /secretarias`
  - `GET/POST/PUT/DELETE /servidores`

## 📋 Funcionalidades Detalhadas

### Secretarias
- Listagem de todas as secretarias
- Criação de nova secretaria
- Edição de secretaria existente
- Exclusão de secretaria
- Validação de nome e sigla

### Servidores
- Listagem de todos os servidores
- Criação de novo servidor
- Edição de servidor existente
- Exclusão de servidor
- Filtro por secretaria
- Validação de dados pessoais
- Cálculo automático de idade

### Validações
- **Nome**: Apenas letras e espaços (2-100 caracteres)
- **Email**: Formato válido de email
- **Sigla**: Apenas letras maiúsculas (2-10 caracteres)
- **Idade**: Entre 18 e 75 anos
- **Data de Nascimento**: Formato válido

## 🎨 Interface

- **Design Material**: Interface moderna seguindo Material Design
- **Responsiva**: Adaptável para desktop, tablet e mobile
- **Navegação Lateral**: Menu lateral com navegação intuitiva
- **Feedback Visual**: Snackbars para feedback de ações
- **Loading States**: Indicadores de carregamento

## 🔒 Segurança

- Validação de dados no frontend
- Sanitização de inputs
- Tratamento seguro de erros
- Interceptors para requisições HTTP

## 📱 Responsividade

A aplicação é totalmente responsiva e funciona em:
- Desktop (1200px+)
- Tablet (768px - 1199px)
- Mobile (até 767px)

## 🚀 Deploy

Para fazer deploy em produção:

1. **Configure o environment de produção**
   ```typescript
   // src/environments/environment.prod.ts
   export const environment = {
     production: true,
     apiUrl: 'https://sua-api.com'
   };
   ```

2. **Gere o build de produção**
   ```bash
   npm run build
   ```

3. **Os arquivos estarão na pasta `dist/`**

## 🤝 Contribuição

1. Faça um fork do projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está sob a licença MIT. Veja o arquivo `LICENSE` para mais detalhes.

## 📞 Suporte

Para dúvidas ou suporte, entre em contato através dos issues do repositório.