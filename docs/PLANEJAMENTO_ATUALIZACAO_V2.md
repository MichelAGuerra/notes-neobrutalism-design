# Planejamento de Atualização: Notes Plus V2 (Firebase Migration + i18n)

Este documento detalha o plano de execução para a evolução arquitetural do **Notes Plus** para a versão 2.0 (Workspace Pessoal em Nuvem com suporte Offline-First, Internacionalização e Micro-interações GSAP).

---

## 1. Objetivos da Versão 2.0
- **Autenticação e Nuvem:** Login com Google OAuth e Email Link (Passwordless) via Firebase Auth, mantendo o modo "Continuar sem conta" (armazenamento local).
- **Persistência e Sincronização Multi-dispositivo:** Firestore com `persistentLocalCache` e `persistentMultipleTabManager()`, isolamento total por usuário (`/users/{userId}`).
- **Migração Idempotente:** Assistente de migração segura do armazenamento legado (`notes_plus_notes` / `notes_plus_folders`), gerando backup antes da sincronização.
- **Resolução de Conflitos:** Preservação do registro remoto e criação de nota duplicada de conflito (`[Conflito/Conflict/Conflicto] Título`) em caso de edições concorrentes.
- **Internacionalização (i18n):** Suporte nativo e alternância em tempo real entre Português do Brasil (`pt-BR`), Inglês (`en`) e Espanhol (`es`), com persistência da preferência no perfil do usuário e fallback inteligente.
- **Módulos do Workspace:**
  - Gerenciamento de Tags (CRUD e associação N:M via `tagIds`).
  - Modelos/Templates (modelos nativos traduzidos por idioma e modelos personalizados do usuário).
  - Histórico de Versões (snapshots a cada 5 min de edição contínua ou ao fechar a nota, com limite de 50 versões).
  - Repositório Unificado (`NotesRepository`) desacoplando a camada de UI do Firestore/LocalStorage.
- **Design & GSAP:** Micro-interações táteis (pressão de botões de 100-160ms, transições de modais/sidebar de 200-280ms, reordenação com Flip), respeitando `prefers-reduced-motion` e preferências do usuário no estilo Neubrutalismo Cartoon.
- **PWA & Offline:** Service Worker para cache estático de assets e funcionamento 100% offline.

---

## 2. Arquitetura e Modelagem de Dados

### 2.1 Esquema Firestore (`/users/{userId}`)
```
users/{userId}
  ├── profile & preferences: { name, email, preferences: { theme, language, reducedMotion }, updatedAt }
  ├── folders/{folderId}: { name, color, createdAt, updatedAt }
  ├── notes/{noteId}: { title, content, searchableText, folderId, color, state ('active'|'archived'|'trashed'), pinned, tagIds: string[], version, createdAt, updatedAt }
  │     └── versions/{versionId}: { createdAt, content, title, version } (limite max 50)
  ├── tags/{tagId}: { name, color, createdAt }
  └── templates/{templateId}: { name, content, category, isCustom, createdAt }
```

### 2.2 Regras de Segurança (`firestore.rules`)
- Trancamento de raiz por padrão (`allow read, write: if false;`).
- Liberação exclusiva para o proprietário autenticado:
  ```
  match /users/{userId}/{document=**} {
    allow read, write: if request.auth != null && request.auth.uid == userId;
  }
  ```

---

## 3. Fases de Execução

### Fase 1: Setup do Firebase e Blueprint
- Provisionamento do Firebase via ferramenta oficial AI Studio (`show_aistudio_ui` / `ProvisionFirebase`).
- Criação de `firebase-blueprint.json` e definição de `firestore.rules`.
- Instalação dos pacotes necessários (`firebase`, `gsap`, `@gsap/react`).

### Fase 2: Camada de Internacionalização (i18n)
- Criação do dicionário de traduções em `src/i18n/` (`pt-BR`, `en`, `es`).
- Hook e Contexto `useI18n` com detecção automática do navegador e sincronização com o perfil do usuário.
- Templates nativos traduzidos em cada idioma (Reunião/Meeting, Revisão de Estudos/Study Notes, Planejamento Diário/Daily Planner, Resenha de Livro/Book Review).

### Fase 3: Camada de Dados e Repositório (`NotesRepository`)
- Criação da interface abstrata `NotesRepository` e implementações `FirestoreNotesRepository` e `LocalStorageNotesRepository`.
- Configuração do Firestore com cache local persistente (`initializeFirestore` com `persistentLocalCache` e `persistentMultipleTabManager()`).
- Indicadores visuais de sincronização: *Salvo localmente*, *Sincronizando*, *Sincronizado*.
- Lógica de migração idempotente do `v1` para `v2` com backup automático.
- Histórico de versões (snapshots) com limite de 50 por nota.

### Fase 4: Autenticação e Gestão de Sessão
- Criação do `AuthContext` com suporte a Google Sign-in Popup, Link por E-mail (Passwordless) e Modo Offline Local (sem conta).
- Modal Neubrutalista de Autenticação / Conectar Conta.

### Fase 5: Módulos do Workspace (Tags, Templates, Histórico)
- Sistema completo de Tags com seletor customizado e filtro na listagem.
- Modal de Templates (escolher modelo nativo ou salvar nota atual como modelo).
- Gaveta/Modal de Histórico de Versões para restauração pontual.

### Fase 6: Animações GSAP & PWA
- Integração de animações GSAP táteis com verificação de acessibilidade (`reducedMotion`).
- Service Worker PWA (`public/sw.js`) e registro no frontend para cache estático de assets.

### Fase 7: Testes, Lint e Validação
- Execução de `compile_applet` e verificação de layout responsivo (mínimo 390px).
- Verificação de ausência de vazamentos de memória em listeners.
