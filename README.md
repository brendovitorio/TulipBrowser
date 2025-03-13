# TulipBrowser

Um navegador web minimalista e elegante construído com Electron, React e Tailwind CSS. O TulipBrowser oferece uma experiência de navegação limpa e moderna, com uma interface inspirada no Arc Browser.

## 📋 Índice

- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Tecnologias](#tecnologias)
- [Estrutura do Projeto](#estrutura-do-projeto)
- [Instalação](#instalação)
- [Desenvolvimento](#desenvolvimento)
- [Construção](#construção)
- [Capturas de Tela](#capturas-de-tela)
- [Contribuição](#contribuição)
- [Licença](#licença)

## 🌟 Visão Geral

TulipBrowser é um navegador web desktop que prioriza simplicidade e elegância. Com uma interface minimalista em tons de preto, branco e cinza, o TulipBrowser oferece uma experiência de navegação sem distrações, mantendo todas as funcionalidades essenciais de um navegador moderno.

## ✨ Funcionalidades

- **Barra Lateral de Guias**: Inspirada no Arc Browser, permite gerenciar suas guias de forma eficiente
- **Página Inicial Personalizada**: Com acesso rápido a sites populares e campo de pesquisa elegante
- **Navegação Completa**: Botões para voltar, avançar, atualizar e ir para a página inicial
- **Múltiplas Abas**: Crie e gerencie várias abas de navegação
- **Pesquisa Inteligente**: Detecta automaticamente se você está inserindo uma URL ou um termo de pesquisa
- **Design Responsivo**: Interface adaptável a diferentes tamanhos de tela
- **Tema Escuro**: Visual moderno com tema escuro por padrão

## 🛠️ Tecnologias

- **[Electron](https://www.electronjs.org/)**: Framework para criar aplicativos desktop com tecnologias web
- **[React](https://reactjs.org/)**: Biblioteca JavaScript para construção de interfaces
- **[Vite](https://vitejs.dev/)**: Ferramenta de build rápida para desenvolvimento moderno
- **[Tailwind CSS](https://tailwindcss.com/)**: Framework CSS utilitário para design rápido
- **[Shadcn UI](https://ui.shadcn.com/)**: Componentes de UI reutilizáveis e estilizáveis
- **[Lucide React](https://lucide.dev/)**: Biblioteca de ícones simples e consistentes

## 📁 Estrutura do Projeto

```
tulipbrowser/
├── src/                      # Código-fonte principal
│   ├── components/           # Componentes React
│   │   ├── ui/               # Componentes de UI básicos (Shadcn)
│   │   │   ├── button.jsx    # Componente de botão
│   │   │   ├── input.jsx     # Componente de entrada
│   │   │   └── card.jsx      # Componente de card
│   │   └── sections/         # Seções principais da aplicação
│   │       ├── Sidebar.jsx   # Barra lateral com guias
│   │       ├── HomePage.jsx  # Página inicial com pesquisa
│   │       ├── WebView.jsx   # Componente para exibir páginas web
│   │       ├── NavigationBar.jsx # Barra de navegação
│   │       └── BrowserView.jsx # Visualização principal do navegador
│   ├── lib/                  # Utilitários e funções auxiliares
│   │   └── utils.js          # Funções utilitárias
│   ├── App.jsx               # Componente principal da aplicação
│   ├── main.jsx              # Ponto de entrada do React
│   └── index.css             # Estilos globais e configuração do Tailwind
├── public/                   # Arquivos estáticos
│   └── favicon.ico           # Ícone da aplicação
├── main.js                   # Arquivo principal do Electron
├── index.html                # Arquivo HTML principal
├── vite.config.js            # Configuração do Vite
├── tailwind.config.js        # Configuração do Tailwind CSS
├── postcss.config.js         # Configuração do PostCSS
└── package.json              # Dependências e scripts
```

## 🚀 Instalação

Para instalar e executar o TulipBrowser localmente:

```bash
# Clone o repositório
git clone https://github.com/seu-usuario/tulipbrowser.git
cd tulipbrowser

# Instale as dependências
npm install

# Execute em modo de desenvolvimento
npm run electron-dev
```

## 💻 Desenvolvimento

Para iniciar o ambiente de desenvolvimento:

```bash
# Inicia o servidor de desenvolvimento Vite e o Electron
npm run electron-dev

# Apenas o servidor Vite (sem o Electron)
npm run dev

# Apenas o Electron (requer que o Vite esteja rodando)
npm run electron
```

## 🏗️ Construção

Para construir o aplicativo para distribuição:

```bash
# Constrói o aplicativo para a plataforma atual
npm run electron-build
```

Os arquivos de saída serão gerados na pasta `release/`.


## 🧩 Componentes Principais

### Sidebar
A barra lateral gerencia as guias abertas e fornece navegação rápida entre elas. Inspirada no Arc Browser, ela pode ser expandida ou recolhida para economizar espaço.

### HomePage
A página inicial apresenta um card elegante com gradiente, campo de pesquisa e atalhos para sites populares. O design minimalista mantém o foco na navegação.

### WebView
Utiliza a API webview do Electron para renderizar páginas web dentro do aplicativo, com suporte completo a navegação e interação.

### NavigationBar
Barra de navegação com botões para voltar, avançar, atualizar, ir para a página inicial, e campo de URL/pesquisa.

### BrowserView
Componente que integra a barra de navegação e o conteúdo (seja a página inicial ou o webview), gerenciando o estado da navegação.

## 🔧 Personalização

O TulipBrowser foi projetado para ser facilmente personalizável:

- **Tema**: Modifique as cores no arquivo `tailwind.config.js`
- **Componentes**: Personalize os componentes em `src/components/ui`
- **Página Inicial**: Edite os sites populares em `src/components/sections/HomePage.jsx`
- **Comportamento**: Ajuste a lógica de navegação em `src/components/sections/BrowserView.jsx`

## 👥 Contribuição

Contribuições são bem-vindas! Sinta-se à vontade para abrir issues ou enviar pull requests.

1. Faça um fork do projeto
2. Crie sua branch de feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📄 Licença

Este projeto está licenciado sob a Licença MIT - veja o arquivo [LICENSE](LICENSE) para detalhes.

---

Desenvolvido com ❤️ usando Electron, React e Tailwind CSS.
