import { useState } from 'react';
import { ChevronLeft, ChevronRight, Users, GitBranch, Github, Terminal, BookOpen, Code, GitMerge, Upload } from 'lucide-react';

const Presentation = () => {
  const [currentSlide, setCurrentSlide] = useState(0);

  const slides = [
    {
      title: "Git e GitHub",
      subtitle: "Controle de Versão para Desenvolvedores",
      icon: <Github className="w-24 h-24 text-blue-600 mx-auto mb-4" />,
      content: (
        <div className="text-center">
          <p className="text-xl text-gray-600 mt-4">Bem-vindos!</p>
          <p className="text-lg text-gray-500 mt-2">Duração: 2 horas</p>
        </div>
      )
    },
    {
      title: "Apresentações",
      icon: <Users className="w-16 h-16 text-purple-600 mx-auto mb-4" />,
      content: (
        <div className="space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">Apresentação do Palestrante</h3>
            <ul className="text-left space-y-2 text-gray-700">
              <li>• Nome e experiência</li>
              <li>• Trajetória com Git/GitHub</li>
            </ul>
          </div>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold text-lg mb-2">Apresentação da Plateia</h3>
            <ul className="text-left space-y-2 text-gray-700">
              <li>• Nome</li>
              <li>• Experiência com programação</li>
              <li>• Já usou Git/GitHub?</li>
              <li>• Expectativas para a palestra</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Agenda da Palestra",
      icon: <BookOpen className="w-16 h-16 text-green-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-3">
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">15min</span>
            <span>Apresentações</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">20min</span>
            <span>Introdução ao Controle de Versão</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">30min</span>
            <span>Git: Conceitos e Comandos Básicos</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">10min</span>
            <span>Intervalo</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">25min</span>
            <span>GitHub: Plataforma e Colaboração</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">15min</span>
            <span>Demonstração Prática</span>
          </div>
          <div className="flex items-center space-x-3">
            <span className="font-bold text-green-600">5min</span>
            <span>Encerramento e Perguntas</span>
          </div>
        </div>
      )
    },
    {
      title: "O que é Controle de Versão?",
      icon: <GitBranch className="w-16 h-16 text-blue-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <p className="text-lg">Sistema que registra mudanças em arquivos ao longo do tempo</p>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Benefícios:</h3>
            <ul className="space-y-2">
              <li>✓ Histórico completo de modificações</li>
              <li>✓ Possibilidade de reverter mudanças</li>
              <li>✓ Trabalho em equipe organizado</li>
              <li>✓ Backup automático do código</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Problemas sem Controle de Versão",
      content: (
        <div className="space-y-4">
          <div className="bg-red-50 p-4 rounded-lg text-left">
            <h3 className="font-semibold text-red-700 mb-2">Cenários Comuns:</h3>
            <ul className="space-y-2 text-gray-700">
              <li>📁 projeto_final.zip</li>
              <li>📁 projeto_final_v2.zip</li>
              <li>📁 projeto_final_revisado.zip</li>
              <li>📁 projeto_final_AGORA_VAI.zip</li>
              <li>📁 projeto_final_DEFINITIVO.zip</li>
            </ul>
          </div>
          <p className="text-lg text-center font-semibold text-red-600">
            Confuso, né? Git resolve isso!
          </p>
        </div>
      )
    },
    {
      title: "O que é Git?",
      icon: <Terminal className="w-16 h-16 text-orange-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <p className="text-lg">Sistema de controle de versão distribuído, criado por Linus Torvalds em 2005</p>
          <div className="bg-orange-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Características:</h3>
            <ul className="space-y-2">
              <li>• Gratuito e open source</li>
              <li>• Rápido e eficiente</li>
              <li>• Funciona offline (local)</li>
              <li>• Mais usado no mundo</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Conceitos Fundamentais do Git",
      icon: <Code className="w-16 h-16 text-indigo-600 mx-auto mb-4" />,
      content: (
        <div className="grid grid-cols-2 gap-4 text-left">
          <div className="bg-indigo-50 p-4 rounded-lg">
            <h3 className="font-bold text-indigo-700 mb-2">Repository (Repositório)</h3>
            <p className="text-sm">Pasta do projeto com histórico Git</p>
          </div>
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-bold text-green-700 mb-2">Commit</h3>
            <p className="text-sm">Snapshot do projeto em um momento</p>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-bold text-yellow-700 mb-2">Branch (Ramificação)</h3>
            <p className="text-sm">Linha independente de desenvolvimento</p>
          </div>
          <div className="bg-red-50 p-4 rounded-lg">
            <h3 className="font-bold text-red-700 mb-2">Merge</h3>
            <p className="text-sm">Unir diferentes branches</p>
          </div>
        </div>
      )
    },
    {
      title: "Comandos Git Essenciais",
      icon: <Terminal className="w-16 h-16 text-gray-700 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-3 text-sm">
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git init</span> - Inicializa repositório
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git add .</span> - Adiciona arquivos para commit
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git commit -m "mensagem"</span> - Salva alterações
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git status</span> - Verifica estado dos arquivos
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git log</span> - Histórico de commits
          </div>
        </div>
      )
    },
    {
      title: "Fluxo Básico do Git",
      content: (
        <div className="flex flex-col items-center space-y-6">
          <div className="flex items-center space-x-4">
            <div className="bg-red-100 p-4 rounded-lg text-center">
              <p className="font-bold">Working Directory</p>
              <p className="text-sm">Arquivos modificados</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-yellow-100 p-4 rounded-lg text-center">
              <p className="font-bold">Staging Area</p>
              <p className="text-sm">git add</p>
            </div>
            <span className="text-2xl">→</span>
            <div className="bg-green-100 p-4 rounded-lg text-center">
              <p className="font-bold">Repository</p>
              <p className="text-sm">git commit</p>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Intervalo",
      icon: <span className="text-6xl">☕</span>,
      content: (
        <div className="text-center space-y-4">
          <p className="text-2xl font-semibold">10 minutos de pausa</p>
          <p className="text-lg text-gray-600">Aproveite para se alongar e tomar água!</p>
        </div>
      )
    },
    {
      title: "O que é GitHub?",
      icon: <Github className="w-16 h-16 text-gray-800 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <p className="text-lg">Plataforma web para hospedagem de repositórios Git</p>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Principais Recursos:</h3>
            <ul className="space-y-2">
              <li>• Hospedagem de código na nuvem</li>
              <li>• Colaboração em projetos</li>
              <li>• Revisão de código (Pull Requests)</li>
              <li>• Issues e gestão de projetos</li>
              <li>• GitHub Actions (CI/CD)</li>
              <li>• GitHub Pages (hospedagem)</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Git vs GitHub",
      content: (
        <div className="grid grid-cols-2 gap-6">
          <div className="bg-orange-50 p-6 rounded-lg">
            <h3 className="font-bold text-xl text-orange-700 mb-4">Git</h3>
            <ul className="space-y-2 text-left">
              <li>✓ Software local</li>
              <li>✓ Controle de versão</li>
              <li>✓ Funciona offline</li>
              <li>✓ Linha de comando</li>
            </ul>
          </div>
          <div className="bg-gray-100 p-6 rounded-lg">
            <h3 className="font-bold text-xl text-gray-700 mb-4">GitHub</h3>
            <ul className="space-y-2 text-left">
              <li>✓ Plataforma online</li>
              <li>✓ Hospedagem de repositórios</li>
              <li>✓ Requer internet</li>
              <li>✓ Interface web</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Comandos Git + GitHub",
      icon: <Upload className="w-16 h-16 text-blue-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-3 text-sm">
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git clone [url]</span> - Clonar repositório remoto
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git remote add origin [url]</span> - Conectar ao GitHub
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git push origin main</span> - Enviar commits
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git pull</span> - Baixar atualizações
          </div>
          <div className="bg-gray-100 p-3 rounded font-mono">
            <span className="text-blue-600">git fetch</span> - Verificar mudanças remotas
          </div>
        </div>
      )
    },
    {
      title: "Branches e Colaboração",
      icon: <GitMerge className="w-16 h-16 text-purple-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Trabalhando com Branches:</h3>
            <div className="space-y-2 text-sm font-mono">
              <div className="bg-white p-2 rounded">git branch nome-feature</div>
              <div className="bg-white p-2 rounded">git checkout nome-feature</div>
              <div className="bg-white p-2 rounded">git merge nome-feature</div>
            </div>
          </div>
          <p className="text-center text-lg">Branches permitem trabalhar em funcionalidades isoladas!</p>
        </div>
      )
    },
    {
      title: "Pull Requests",
      content: (
        <div className="text-left space-y-4">
          <p className="text-lg">Proposta de mudança no código do projeto</p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Processo:</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Criar uma branch</li>
              <li>Fazer modificações e commits</li>
              <li>Fazer push da branch</li>
              <li>Abrir Pull Request no GitHub</li>
              <li>Revisão de código</li>
              <li>Merge após aprovação</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      title: "Demonstração Prática",
      icon: <Code className="w-16 h-16 text-green-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <div className="bg-green-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Vamos praticar:</h3>
            <ol className="space-y-2 list-decimal list-inside">
              <li>Criar um repositório no GitHub</li>
              <li>Clonar para a máquina local</li>
              <li>Criar um arquivo README.md</li>
              <li>Fazer commit das mudanças</li>
              <li>Fazer push para o GitHub</li>
              <li>Criar uma branch nova</li>
              <li>Fazer um Pull Request</li>
            </ol>
          </div>
        </div>
      )
    },
    {
      title: "Commits Semânticos",
      icon: <Code className="w-16 h-16 text-indigo-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-3">
          <p className="text-lg mb-2">Padrão para escrever mensagens de commit claras e padronizadas</p>
          <div className="bg-indigo-50 p-3 rounded-lg">
            <h3 className="font-semibold mb-2">Formato:</h3>
            <div className="bg-white p-2 rounded font-mono text-sm mb-2">
              tipo(escopo): mensagem
            </div>
          </div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div className="bg-green-100 p-2 rounded">
              <span className="font-bold">feat:</span> nova funcionalidade
            </div>
            <div className="bg-red-100 p-2 rounded">
              <span className="font-bold">fix:</span> correção de bug
            </div>
            <div className="bg-blue-100 p-2 rounded">
              <span className="font-bold">docs:</span> documentação
            </div>
            <div className="bg-yellow-100 p-2 rounded">
              <span className="font-bold">style:</span> formatação
            </div>
            <div className="bg-purple-100 p-2 rounded">
              <span className="font-bold">refactor:</span> refatoração
            </div>
            <div className="bg-pink-100 p-2 rounded">
              <span className="font-bold">test:</span> testes
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Exemplos de Commits Semânticos",
      content: (
        <div className="text-left space-y-3">
          <div className="space-y-2 text-sm font-mono">
            <div className="bg-green-50 p-3 rounded">
              <span className="text-green-700 font-bold">feat(auth):</span> adiciona login com Google
            </div>
            <div className="bg-red-50 p-3 rounded">
              <span className="text-red-700 font-bold">fix(api):</span> corrige erro no endpoint de usuários
            </div>
            <div className="bg-blue-50 p-3 rounded">
              <span className="text-blue-700 font-bold">docs(readme):</span> atualiza instruções de instalação
            </div>
            <div className="bg-purple-50 p-3 rounded">
              <span className="text-purple-700 font-bold">refactor(database):</span> otimiza queries SQL
            </div>
            <div className="bg-yellow-50 p-3 rounded">
              <span className="text-yellow-700 font-bold">style(css):</span> ajusta espaçamento do header
            </div>
          </div>
          <div className="bg-gray-100 p-3 rounded-lg mt-4">
            <p className="font-semibold mb-1">Benefícios:</p>
            <ul className="text-sm space-y-1">
              <li>✓ Histórico organizado e legível</li>
              <li>✓ Geração automática de changelogs</li>
              <li>✓ Facilita code review</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Git Flow - Visão Geral",
      icon: <GitBranch className="w-16 h-16 text-blue-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-3">
          <p className="text-lg">Modelo de ramificação para organizar o desenvolvimento</p>
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Branches Principais:</h3>
            <div className="space-y-2 text-sm">
              <div className="bg-green-100 p-2 rounded">
                <span className="font-bold">main/master:</span> código em produção
              </div>
              <div className="bg-yellow-100 p-2 rounded">
                <span className="font-bold">develop:</span> código em desenvolvimento
              </div>
            </div>
          </div>
          <div className="bg-purple-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Branches de Suporte:</h3>
            <div className="space-y-1 text-sm">
              <div>• <span className="font-bold">feature/*</span> - novas funcionalidades</div>
              <div>• <span className="font-bold">release/*</span> - preparação de releases</div>
              <div>• <span className="font-bold">hotfix/*</span> - correções urgentes</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Git Flow - Fluxo de Trabalho",
      content: (
        <div className="text-left space-y-3 text-sm">
          <div className="bg-green-50 p-3 rounded-lg">
            <h3 className="font-bold text-green-700 mb-2">1. Nova Funcionalidade</h3>
            <div className="font-mono text-xs space-y-1">
              <div>git checkout develop</div>
              <div>git checkout -b feature/nova-funcao</div>
              <div className="text-gray-600"># desenvolver...</div>
              <div>git checkout develop</div>
              <div>git merge feature/nova-funcao</div>
            </div>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <h3 className="font-bold text-yellow-700 mb-2">2. Preparar Release</h3>
            <div className="font-mono text-xs space-y-1">
              <div>git checkout -b release/1.0.0 develop</div>
              <div className="text-gray-600"># testes finais...</div>
              <div>git checkout main</div>
              <div>git merge release/1.0.0</div>
            </div>
          </div>
          <div className="bg-red-50 p-3 rounded-lg">
            <h3 className="font-bold text-red-700 mb-2">3. Hotfix Urgente</h3>
            <div className="font-mono text-xs space-y-1">
              <div>git checkout -b hotfix/1.0.1 main</div>
              <div className="text-gray-600"># corrigir bug...</div>
              <div>git checkout main && git merge hotfix/1.0.1</div>
              <div>git checkout develop && git merge hotfix/1.0.1</div>
            </div>
          </div>
        </div>
      )
    },
    {
      title: "Por que usar Git Flow?",
      content: (
        <div className="text-left space-y-4">
          <div className="bg-blue-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2 text-blue-700">Vantagens:</h3>
            <ul className="space-y-2">
              <li>✓ Organização clara do desenvolvimento</li>
              <li>✓ Facilita trabalho em equipe</li>
              <li>✓ Produção sempre estável</li>
              <li>✓ Permite releases planejadas</li>
              <li>✓ Hotfixes sem afetar desenvolvimento</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-4 rounded-lg">
            <h3 className="font-semibold mb-2 text-yellow-700">Quando usar:</h3>
            <ul className="space-y-1 text-sm">
              <li>• Projetos com releases programadas</li>
              <li>• Times médios e grandes</li>
              <li>• Produtos que precisam suportar múltiplas versões</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Alternativas ao Git Flow",
      content: (
        <div className="text-left space-y-3">
          <div className="bg-green-50 p-3 rounded-lg">
            <h3 className="font-bold text-green-700 mb-2">GitHub Flow</h3>
            <p className="text-sm mb-2">Mais simples: apenas main + feature branches</p>
            <p className="text-xs text-gray-600">Ideal para: deploy contínuo, times pequenos</p>
          </div>
          <div className="bg-purple-50 p-3 rounded-lg">
            <h3 className="font-bold text-purple-700 mb-2">GitLab Flow</h3>
            <p className="text-sm mb-2">Meio termo: environment branches</p>
            <p className="text-xs text-gray-600">Ideal para: múltiplos ambientes (dev, staging, prod)</p>
          </div>
          <div className="bg-blue-50 p-3 rounded-lg">
            <h3 className="font-bold text-blue-700 mb-2">Trunk-Based Development</h3>
            <p className="text-sm mb-2">Todos trabalham na main com short-lived branches</p>
            <p className="text-xs text-gray-600">Ideal para: CI/CD avançado, times experientes</p>
          </div>
          <p className="text-center text-sm font-semibold mt-4">Escolha o modelo que faz sentido para seu projeto!</p>
        </div>
      )
    },
    {
      title: "Boas Práticas",
      content: (
        <div className="text-left space-y-3">
          <div className="bg-blue-50 p-3 rounded-lg">
            <h3 className="font-semibold mb-2">Commits:</h3>
            <ul className="text-sm space-y-1">
              <li>• Use commits semânticos</li>
              <li>• Mensagens claras e descritivas</li>
              <li>• Commits pequenos e frequentes</li>
              <li>• Uma funcionalidade por commit</li>
            </ul>
          </div>
          <div className="bg-green-50 p-3 rounded-lg">
            <h3 className="font-semibold mb-2">Branches:</h3>
            <ul className="text-sm space-y-1">
              <li>• Siga um padrão (Git Flow, GitHub Flow)</li>
              <li>• Nome descritivo (feature/login)</li>
              <li>• Manter atualizada com main/develop</li>
              <li>• Deletar após merge</li>
            </ul>
          </div>
          <div className="bg-yellow-50 p-3 rounded-lg">
            <h3 className="font-semibold mb-2">Geral:</h3>
            <ul className="text-sm space-y-1">
              <li>• Usar .gitignore</li>
              <li>• Fazer pull antes de push</li>
              <li>• Revisar código antes do commit</li>
              <li>• Documentar bem o projeto</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Recursos para Continuar Aprendendo",
      icon: <BookOpen className="w-16 h-16 text-blue-600 mx-auto mb-4" />,
      content: (
        <div className="text-left space-y-4">
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Documentação:</h3>
            <ul className="space-y-1 text-sm">
              <li>• Git Documentation (git-scm.com)</li>
              <li>• GitHub Docs (docs.github.com)</li>
            </ul>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Prática:</h3>
            <ul className="space-y-1 text-sm">
              <li>• learngitbranching.js.org</li>
              <li>• GitHub Learning Lab</li>
            </ul>
          </div>
          <div className="bg-gray-100 p-4 rounded-lg">
            <h3 className="font-semibold mb-2">Comunidade:</h3>
            <ul className="space-y-1 text-sm">
              <li>• Stack Overflow</li>
              <li>• GitHub Community</li>
            </ul>
          </div>
        </div>
      )
    },
    {
      title: "Obrigado!",
      icon: <span className="text-6xl">🎉</span>,
      content: (
        <div className="text-center space-y-6">
          <p className="text-2xl font-semibold">Perguntas?</p>
          <div className="bg-blue-50 p-6 rounded-lg">
            <p className="text-lg mb-2">Contato:</p>
            <p className="text-gray-700">silviocavalcanti2011@gmail.com</p>
            <p className="text-gray-700">github.com/SilvioCavalcantiBonfim</p>
          </div>
          <p className="text-lg text-gray-600">Continue praticando e explorando!</p>
        </div>
      )
    }
  ];

  const nextSlide = () => {
    setCurrentSlide((prev) => (prev + 1) % slides.length);
  };

  const prevSlide = () => {
    setCurrentSlide((prev) => (prev - 1 + slides.length) % slides.length);
  };

  const goToSlide = (index: number) => {
    setCurrentSlide(index);
  };

  return (
    <div className="w-full h-screen bg-linear-to-br from-gray-50 to-blue-50 flex flex-col">
      <div className="flex-1 flex items-center justify-center p-8">
        <div className="bg-white rounded-2xl shadow-2xl w-full h-full max-h-[600px] p-12 flex flex-col">
          <div className="flex-1 flex flex-col items-center justify-center">
            {slides[currentSlide].icon}
            <h1 className="text-4xl font-bold text-gray-800 mb-6 text-center">
              {slides[currentSlide].title}
            </h1>
            {slides[currentSlide].subtitle && (
              <h2 className="text-2xl text-gray-600 mb-4 text-center">
                {slides[currentSlide].subtitle}
              </h2>
            )}
            <div className="w-full mt-6">
              {slides[currentSlide].content}
            </div>
          </div>
        </div>
      </div>

      <div className="bg-white border-t border-gray-200 p-4">
        <div className="max-w-4xl mx-auto flex items-center justify-between">
          <button
            onClick={prevSlide}
            className="flex items-center cursor-pointer space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide === 0}
          >
            <ChevronLeft className="w-5 h-5" />
            <span>Anterior</span>
          </button>

          <div className="flex items-center space-x-2">
            {slides.map((_, index) => (
              <button
                key={index}
                onClick={() => goToSlide(index)}
                className={`w-2 h-2 rounded-full transition-all ${
                  index === currentSlide
                    ? 'bg-blue-600 w-8'
                    : 'bg-gray-300 hover:bg-gray-400'
                }`}
              />
            ))}
          </div>

          <button
            onClick={nextSlide}
            className="flex items-center cursor-pointer space-x-2 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={currentSlide === slides.length - 1}
          >
            <span>Próximo</span>
            <ChevronRight className="w-5 h-5" />
          </button>
        </div>

        <div className="text-center mt-2 text-sm text-gray-600">
          Slide {currentSlide + 1} de {slides.length}
        </div>
      </div>
    </div>
  );
};

export default Presentation;