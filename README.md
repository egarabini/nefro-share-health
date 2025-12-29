# Nefro Share Health V2

> Sistema inteligente de gestão de pacientes com Doença Renal Crônica (DRC) potencializado por IA

![Version](https://img.shields.io/badge/version-2.0.0-blue.svg)
![License](https://img.shields.io/badge/license-MIT-green.svg)
![Node](https://img.shields.io/badge/node-20.x-brightgreen.svg)
![React](https://img.shields.io/badge/react-18.2-61dafb.svg)

## 🎯 Visão Geral

**Nefro Share Health V2** é uma plataforma inovadora desenvolvida para equipes de atenção primária em nefrologia, integrando **Small Language Models (SLM)**, **RAG (Retrieval-Augmented Generation)** e **Speech-to-Text** para otimizar o acompanhamento de pacientes com DRC.

### Diferenciais

- 🤖 **Agente de IA Especializado** - 8 SKILLS clínicos em nefrologia
- 🎙️ **Transcrição por Voz** - Whisper AI para documentação ágil (reduz 40% do tempo)
- 🔄 **Interoperabilidade Total** - Exportação FHIR R4 e integração RNDS
- 🔐 **SSO Corporativo** - Keycloak com 4 perfis RBAC
- 📊 **Dashboard Inteligente** - Visualização de 25 pacientes com alertas automáticos

## 🏗️ Arquitetura

```
┌─────────────┐     ┌──────────────┐     ┌─────────────┐
│   React 18  │────▶│  Node.js API │────▶│ PostgreSQL  │
│  + Vite     │     │  + Express   │     │ + pgvector  │
└─────────────┘     └──────────────┘     └─────────────┘
       │                    │                     │
       │                    ▼                     ▼
       │            ┌──────────────┐      ┌─────────────┐
       │            │   Keycloak   │      │   Ollama    │
       │            │     SSO      │      │ (Llama 3.2) │
       │            └──────────────┘      └─────────────┘
       │
       ▼
┌─────────────────────────────────────────────────┐
│  Integrações: FHIR Server, RocketChat, N8N      │
└─────────────────────────────────────────────────┘
```

## 🚀 Quick Start

### Pré-requisitos

- Node.js 20+
- PostgreSQL 15+
- Python 3.10+ (para Whisper)
- Git

### Instalação

```bash
# 1. Clonar repositório
git clone https://github.com/egarabini/nefro-share-health.git
cd nefro-share-health

# 2. Instalar dependências do frontend
cd frontend
npm install

# 3. Instalar dependências do backend
cd ../backend
npm install

# 4. Configurar variáveis de ambiente
cp .env.example .env
# Editar .env com suas configurações

# 5. Executar migrations
npm run db:migrate

# 6. Iniciar em modo desenvolvimento
npm run dev
```

## 📁 Estrutura do Projeto

```
nefro-share-health/
├── frontend/              # React + TypeScript + Vite
│   ├── src/
│   │   ├── components/    # Componentes reutilizáveis
│   │   ├── pages/         # Páginas da aplicação
│   │   ├── hooks/         # Custom hooks
│   │   ├── services/      # Clientes de API
│   │   └── types/         # Tipos TypeScript
│   └── package.json
│
├── backend/               # Node.js + Express + TypeScript
│   ├── src/
│   │   ├── routes/        # Rotas da API
│   │   ├── services/      # Lógica de negócio
│   │   ├── middleware/    # Middlewares
│   │   └── db/            # Drizzle ORM + migrations
│   └── package.json
│
├── docs/                  # Documentação completa (22 docs)
└── README.md
```

## 🎓 Documentação

A documentação completa está disponível na pasta `/docs`:

- [00-INDICE.md](docs/00-INDICE.md) - Índice completo
- [01-Visao-Geral.md](docs/01-Visao-Geral.md) - Visão geral do projeto
- [02-Arquitetura-Sistema.md](docs/02-Arquitetura-Sistema.md) - Arquitetura detalhada
- [17-Roadmap-Implementacao.md](docs/17-Roadmap-Implementacao.md) - Roadmap de 5 sprints

**Total:** 22 documentos técnicos | ~15.000 linhas | 100+ exemplos de código

## 🤖 SKILLS de IA

O sistema possui 8 SKILLS especializados:

1. **Classificação DRC** - Estágios KDIGO 2024
2. **Cálculo de TFG** - CKD-EPI 2021
3. **Detecção de LRA** - Critérios KDIGO
4. **Ajuste de Medicamentos** - Baseado em TFG
5. **Manejo de Hiperkalemia** - Protocolos SBN
6. **Mapeamento de Terminologias** - CID-10, SUS, LOINC
7. **Validação RNDS** - ValueSets FHIR
8. **Geração FHIR** - Recursos R4

## 🔐 Perfis de Acesso (RBAC)

- **ADMIN_SISTEMA** - Administração global
- **GESTOR_ESTABELECIMENTO** - Gestão de unidade
- **COORDENADOR_EQUIPE** - Gestão de equipe
- **ATENDENTE_CLINICO** - Médicos e enfermeiros

## 🛠️ Tecnologias

### Frontend
- React 18.2 + TypeScript
- Vite 5.0
- TailwindCSS 3.4
- Recharts 2.10
- Keycloak-js 23.0

### Backend
- Node.js 20 LTS
- Express 4.18
- Drizzle ORM 0.29
- PostgreSQL 15 + pgvector
- JWT + Keycloak

### IA & ML
- Ollama (Llama 3.2 3B)
- Whisper AI (faster-whisper)
- all-MiniLM-L6-v2 (embeddings)

### Infraestrutura
- Keycloak SSO
- FHIR Server (HAPI FHIR)
- RocketChat
- N8N (automação)

## 📊 Roadmap

### Sprint 1 (Semanas 1-2) - Fundação ✅
- Configuração de ambiente
- Autenticação Keycloak
- CRUD de pacientes

### Sprint 2 (Semanas 3-4) - Dashboard 🚧
- Grid de 25 pacientes
- Gráficos de evolução
- Página de detalhes

### Sprint 3 (Semanas 5-6) - Funcionalidades Clínicas
- Registro de exames
- Prescrições médicas
- Sistema de alertas

### Sprint 4 (Semanas 7-8) - IA e RAG
- Pipeline RAG
- 8 SKILLS implementados
- Chat com agente

### Sprint 5 (Semanas 9-10) - Whisper e FHIR
- Transcrição por voz
- Exportação FHIR/RNDS
- Deploy em produção

## 🤝 Contribuindo

1. Fork o projeto
2. Crie uma branch para sua feature (`git checkout -b feature/AmazingFeature`)
3. Commit suas mudanças (`git commit -m 'Add some AmazingFeature'`)
4. Push para a branch (`git push origin feature/AmazingFeature`)
5. Abra um Pull Request

## 📝 License

Este projeto está sob a licença MIT. Veja o arquivo [LICENSE](LICENSE) para mais detalhes.

## 👥 Equipe

Desenvolvido com ❤️ para equipes de nefrologia em Montes Claros/MG

---

**Status:** 🚀 Em desenvolvimento ativo | **Versão:** 2.0.0 | **Última atualização:** 2025-12-29
