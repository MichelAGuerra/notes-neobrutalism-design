import { ColorPaletteItem, Folder, Note } from '../types';

export const COLOR_PALETTE: ColorPaletteItem[] = [
  { id: 'yellow', bg: 'bg-[#FFDE59]', border: 'border-black', name: 'Canary Yellow', hex: '#FFDE59' },
  { id: 'pink', bg: 'bg-[#FF91A4]', border: 'border-black', name: 'Bubblegum Pink', hex: '#FF91A4' },
  { id: 'cyan', bg: 'bg-[#70D6FF]', border: 'border-black', name: 'Sky Cyan', hex: '#70D6FF' },
  { id: 'green', bg: 'bg-[#8AC926]', border: 'border-black', name: 'Lime Green', hex: '#8AC926' },
  { id: 'purple', bg: 'bg-[#C77DFF]', border: 'border-black', name: 'Pastel Purple', hex: '#C77DFF' },
  { id: 'orange', bg: 'bg-[#FF9F1C]', border: 'border-black', name: 'Mango Orange', hex: '#FF9F1C' },
];

export const INITIAL_FOLDERS: Folder[] = [
  { id: 'f_prompts', name: '🤖 Prompts de Recriação IA', color: 'orange', createdAt: '2026-10-26' },
  { id: 'f1', name: 'Movie Review', color: 'cyan', createdAt: '2025-02-10' },
  { id: 'f2', name: 'Class Notes', color: 'pink', createdAt: '2025-02-12' },
  { id: 'f3', name: 'Book Lists', color: 'yellow', createdAt: '2025-02-14' },
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'prompt_master',
    folderId: 'f_prompts',
    title: '📌 PROMPT MASTER: Arquitetura & Plano de Recriação do Notes+',
    content: `Copie o prompt mestre abaixo e envie para o Claude 3.7 / Sonnet, Cursor Composer ou ChatGPT para recriar esta aplicação completa do zero:

---
Atue como um Engenheiro Frontend & Full-Stack Sênior especialista em React, TypeScript, Tailwind CSS, GSAP e Firebase.

Construa uma aplicação SaaS completa e profissional de anotações chamada "Notes+ Cartoon Neubrutalism Edition".

## 🎯 ESPECIFICAÇÕES PRINCIPAIS:
1. DESIGN SYSTEM NEUBRUTALISTA & CARTOON:
   - Bordas pretas pesadas (border-3 e border-4 border-black).
   - Sombras duras sem desfoque (shadow-[4px_4px_0px_0px_#000] e shadow-[6px_6px_0px_0px_#000]).
   - Paleta pop vibrante: Amarelo Canário (#FFDE59), Rosa Chiclete (#FF91A4), Ciano (#70D6FF), Verde Lima (#8AC926), Roxo Pastel (#C77DFF), Laranja Manga (#FF9F1C).
   - Zero-Pill discipline (elementos rounded-2xl e 3xl com cantos recortados estilo gibi, nunca pílulas redondas).
   - Tachinha 3D de fixação (pushpin sticker) nos cards fixados.

2. ARQUITETURA DE DADOS REPOSITORY PATTERN:
   - Isolar a camada de dados em uma interface NotesRepository.
   - Modo Convidado: LocalStorage reativo com listeners em tempo real.
   - Modo Firebase: Google OAuth, Firestore NoSQL em subcoleções (/users/{userId}/notes, folders, tags, templates), cache multi-aba (persistentMultipleTabManager) e regras firestore.rules isoladas.
   - Migração automática das notas locais para a nuvem no primeiro login.

3. ANIMAÇÕES GSAP & EFEITOS CARTOON:
   - Animação de Salvar: carimbo elástico com squash & stretch ("NOTA SALVA! 🚀") e chegada com bounce no grid.
   - Animação de Deletar: tremor de susto (wobble), rotação com encolhimento espiral e explosão radial de estrelas cartoon douradas.
   - Microinterações em botões, modais com pop elástico e acessibilidade total a prefers-reduced-motion.

4. EDITOR RICO & HISTÓRICO:
   - Editor Tiptap headless com barra de ferramentas cartoon flutuante (listas, checkboxes, código, títulos).
   - Histórico com limite de 50 snapshots e restauração em 1 clique.
   - Internacionalização completa em tempo real para pt-BR, en e es.

Construa o projeto de forma modular em etapas bem definidas.`,
    color: 'yellow',
    isPinned: true,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Prompts IA', 'Roadmap', 'FullStack'],
    version: 1,
    date: '26/10/2026',
    time: '10:00 AM, Monday',
    createdAt: new Date('2026-10-26T10:00:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:00:00').toISOString(),
  },
  {
    id: 'prompt_design',
    folderId: 'f_prompts',
    title: '🎨 PROMPT 1: Design System Neubrutalista & Tokens Cartoon',
    content: `Copie este prompt focado em construir a identidade visual e o design system do Notes+:

---
Atue como Designer de UI/UX e Desenvolvedor Frontend especialista em Neubrutalismo e Cartoon Pop.

Implemente o Design System do Notes+ com Tailwind CSS e React com os seguintes tokens e diretrizes:

1. PALETA DE CORES (Vibrante + Pastel HQ):
   - Amarelo Canário: #FFDE59 (ação primária, notas padrão, badges de destaque)
   - Rosa Chiclete: #FF91A4 (branding N+, modais, notas criativas)
   - Ciano Céu: #70D6FF (pastas, filtros ativos, botões informativos)
   - Verde Lima: #8AC926 (status sincronizado, tags ativas, arquivos)
   - Roxo Pastel: #C77DFF (calendário, tags de estudo e leitura)
   - Laranja Manga: #FF9F1C (banner PRO, avisos, prompts)
   - Fundo da Tela: #F4F0EA (estética de papel e página de quadrinhos)
   - Tinta Base: Preto #000000 para bordas, sombras e textos bold.

2. BORDAS E SOMBRAS NEUBRUTALISTAS:
   - Bordas: border-3 border-black em botões/inputs; border-4 border-black em cards e modais.
   - Sombras Duras sem blur:
     * Botões: shadow-[3px_3px_0px_0px_#000]
     * Cards de notas: shadow-[5px_5px_0px_0px_#000]
     * Hover no card: hover:-translate-y-1 hover:shadow-[7px_7px_0px_0px_#000]
     * Modais: shadow-[8px_8px_0px_0px_#000]
     * Pressionar botão: active:translate-x-1 active:translate-y-1 active:shadow-none

3. REGRAS DE GEOMETRIA (ZERO-PILL):
   - Não use formato de pílula redonda infinita (proibido rounded-full em botões de ação). Use rounded-xl e rounded-2xl estruturados.
   - Rotações lúdicas: logo com rotate-[-3deg], botões secundários com pequenos ângulos orgânicos.

4. ADESIVOS CARTOON:
   - Pushpin 3D: tachinha vermelha de cabeça esférica com brilho e sombra realista no topo de cards fixados.
   - Badge "📌 FIXADA" com contraste neubrutalista.
   - Efeito visual de carimbo para notas salvas e etiquetas de status.

Crie os componentes visuais reutilizáveis: CustomButton, CartoonCard, CustomInput e ModalShell.`,
    color: 'pink',
    isPinned: true,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Design System', 'Neubrutalismo', 'Tailwind'],
    version: 1,
    date: '26/10/2026',
    time: '10:05 AM, Monday',
    createdAt: new Date('2026-10-26T10:05:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:05:00').toISOString(),
  },
  {
    id: 'prompt_gsap',
    folderId: 'f_prompts',
    title: '✨ PROMPT 2: Animações GSAP Cartoon & Microinterações HQ',
    content: `Copie este prompt para implementar todas as animações físicas de desenho animado usando GSAP:

---
Atue como um Engenheiro Especialista em Animações Web com GSAP (GreenSock) e Microinterações Lúdicas.

Implemente no app Notes+ todas as animações com a biblioteca "gsap" e "@gsap/react":

1. ANIMAÇÃO DE DELEÇÃO CARTOON:
   - Criar timeline GSAP disparada ao confirmar a exclusão:
     a) Efeito "Susto/Pânico": nota vibra com tremor rápido horizontal (x: [-6, 6, -4, 4, 0] em 120ms).
     b) Encolhimento Espiral: rotação acentuada (-25deg), redução de escala (scale: 0.05) com ease "back.in(2.2)" em 350ms até sumir.
     c) CartoonStarBurst: Dispara um estouro radial de 8 a 12 estrelas amarelas/laranjas giratórias com feixes que se espalham a partir do centro da nota deletada e desvanecem.
     d) Grid Preservado: a nota encolhe mantendo a transição de layout limpa.

2. ANIMAÇÃO DE SALVAMENTO COM CARIMBO E SQUASH & STRETCH:
   - Ao salvar a nota:
     a) Overlay com selo vintage "NOTA SALVA! 🚀" que despenca do topo em 220ms com leve rotação (-6deg).
     b) Efeito Squash & Stretch: impacto em scale: 1.25, achatamento elástico (scaleY: 0.88, scaleX: 1.15) estabilizando com ease "elastic.out(1.2, 0.4)".
     c) Partículas de estrelinhas cadentes ao redor do carimbo.
     d) Chegada no Card: ao fechar o editor, o card no grid realiza um pulo elástico (y: [-12, 0], duration: 0.4s, ease: "bounce.out") com brilho de contorno.

3. ANIMAÇÃO DE FIXAÇÃO (PIN TOGGLE):
   - A tachinha 3D salta (scale: 1.35, rotate: -18deg) e crava com firmeza no topo do card ao ser clicada.

4. MODAIS E ENTRADA DE CARDS:
   - Abertura de modais com pop elástico (scale: 0.85 -> 1.02 -> 1, ease: "back.out(1.6)").
   - Grid de cards com animação stagger fluida (stagger: 0.03s, y: 15 -> 0, opacity: 0 -> 1).

5. ACESSIBILIDADE (PREFERS-REDUCED-MOTION):
   - Se o usuário desativar animações ou tiver preferência do sistema por movimento reduzido, execute cortes imediatos com opacidade simples (0.15s), sem rotações nem tremores.

Centralize as funções em "src/lib/gsap.ts" para fácil consumo por componentes React.`,
    color: 'cyan',
    isPinned: true,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['GSAP', 'Animações', 'Cartoon'],
    version: 1,
    date: '26/10/2026',
    time: '10:10 AM, Monday',
    createdAt: new Date('2026-10-26T10:10:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:10:00').toISOString(),
  },
  {
    id: 'prompt_step1',
    folderId: 'f_prompts',
    title: '⚙️ PROMPT 3: Etapa 1 - Setup Base, Repositório Híbrido & i18n',
    content: `Copie este prompt para criar a base arquitetural e o suporte multilíngue:

---
Atue como Engenheiro de Software Sênior. Configure a base do Notes+ com Vite, React, TypeScript e Tailwind CSS v4:

1. INTERFACE REPOSITORY PATTERN (NotesRepository):
   - Crie uma abstração desacoplada para suportar tanto armazenamento local quanto na nuvem:
     * subscribeNotes(callback: (notes: Note[], hasPendingWrites: boolean) => void): () => void
     * subscribeFolders(callback: (folders: Folder[]) => void): () => void
     * subscribeTags(callback: (tags: Tag[]) => void): () => void
     * subscribeTemplates(callback: (templates: Template[]) => void): () => void
     * saveNote(noteData: Partial<Note>, createSnapshot?: boolean): Promise<Note>
     * deleteNote(noteId: string, permanent?: boolean): Promise<void>
     * saveFolder, deleteFolder, saveTag, deleteTag, saveTemplate, deleteTemplate.
     * getNoteVersions(noteId: string): Promise<NoteVersion[]>
     * restoreNoteVersion(noteId: string, version: NoteVersion): Promise<void>
     * migrateLegacyData(conflictPrefix: string): Promise<{ importedNotes: number; importedFolders: number }>

2. IMPLEMENTAÇÃO LOCALSTORAGE (OFFLINE-FIRST):
   - Crie "LocalStorageNotesRepository" que gerencia as chaves "notes_plus_notes", "notes_plus_folders", etc.
   - Sistema de listeners reativos para emitir atualizações imediatas a todos os componentes inscritos.
   - Semeie dados iniciais quando as chaves estiverem vazias.

3. INTERNACIONALIZAÇÃO DINÂMICA (i18n):
   - Suporte completo aos idiomas: Português (pt-BR), Inglês (en) e Espanhol (es).
   - Detectar idioma do navegador no primeiro acesso, com fallback para pt-BR.
   - I18nContext fornecendo a função "t" com traduções de menus, botões, modais, mensagens de erro e diálogos de confirmação.
   - Alternância de idioma instantânea sem recarregar a página e persistida nas preferências do usuário.

Estruture os arquivos em "src/types/index.ts", "src/services/repository.ts" e "src/contexts/I18nContext.tsx".`,
    color: 'green',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Etapa 1', 'i18n', 'Repository'],
    version: 1,
    date: '26/10/2026',
    time: '10:15 AM, Monday',
    createdAt: new Date('2026-10-26T10:15:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:15:00').toISOString(),
  },
  {
    id: 'prompt_step2',
    folderId: 'f_prompts',
    title: '📝 PROMPT 4: Etapa 2 - Editor Tiptap, Histórico 50 Versões & Modelos',
    content: `Copie este prompt para implementar o editor de texto rico com controle de versões e templates:

---
Atue como Engenheiro Frontend especialista no editor Tiptap (ProseMirror) e gestão de histórico.

Implemente no app Notes+ os seguintes recursos avançados de edição:

1. EDITOR TIPTAP HEADLESS COM BARRA FLUTUANTE CARTOON:
   - Configure o Tiptap com extensões: StarterKit, Underline, TaskList, TaskItem (checkboxes interativos funcionais), Highlight e Placeholder.
   - Barra de Ferramentas Estilizada em Neubrutalismo:
     * Botões com borda 2px preta e fundo branco que ficam amarelos quando ativos.
     * Negrito, Itálico, Sublinhado, Riscado, Código inline, Bloco de citação.
     * Títulos: H1, H2, H3.
     * Listas: Marcadores (bullets), Lista numerada e Checklist de tarefas interativas.
     * Divisor horizontal e paleta de cores para o card (Amarelo, Rosa, Ciano, Verde, Roxo, Laranja).

2. SISTEMA DE HISTÓRICO DE VERSÕES (SNAPSHOTS):
   - Criar snapshot automático a cada salvamento explícito ou a cada 5 minutos de edição contínua.
   - Limite FIFO estrito de até 50 versões por nota para otimizar espaço.
   - Modal de Histórico:
     * Lista cronológica de snapshots com número da versão e horário relativo/absoluto.
     * Visualização lado a lado do conteúdo da versão selecionada.
     * Botão "Restaurar Esta Versão": restaura o conteúdo imediatamente e grava um novo snapshot comemorativo.

3. BIBLIOTECA DE TEMPLATES (MODELOS DE NOTAS):
   - Modelos Nativos traduzidos automaticamente de acordo com o idioma ativo (pt-BR, en, es):
     * Reunião Ágil (Objetivo, Pauta, Decisões, Ações)
     * Resenha de Livro/Filme (Título, Nota em estrelas, Análise, Frases marcantes)
     * Planejamento Semanal (Prioridades, Dias da semana, Hábitos)
     * Brainstorming Criativo (Conceito, Variações, Prós e Contras)
   - Permitir que o usuário crie seus próprios templates personalizados.
   - Inserção com 1 clique diretamente dentro do editor.

Entregue: "NoteEditorModal.tsx", "VersionHistoryModal.tsx" e "TemplatesModal.tsx".`,
    color: 'purple',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Etapa 2', 'Tiptap', 'Histórico', 'Templates'],
    version: 1,
    date: '26/10/2026',
    time: '10:20 AM, Monday',
    createdAt: new Date('2026-10-26T10:20:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:20:00').toISOString(),
  },
  {
    id: 'prompt_step3',
    folderId: 'f_prompts',
    title: '🔥 PROMPT 5: Etapa 3 - Backend Firebase, Autenticação & Sync Multi-Aba',
    content: `Copie este prompt para integrar o backend em nuvem escalável com Firebase e Firestore:

---
Atue como Engenheiro Full-Stack Cloud & Especialista Firebase.

Implemente no app Notes+ a sincronização na nuvem com Firebase Auth e Cloud Firestore:

1. AUTENTICAÇÃO FIREBASE:
   - Provedor: Google OAuth (SignInWithPopup) e modo Convidado/Anônimo.
   - Gravar perfil do usuário em "/users/{userId}" com campos: name, email, photoURL e preferences: { theme, language, reducedMotion }.

2. SCHEMA NO-SQL FIRESTORE PARTICIONADO POR USUÁRIO:
   - Estrutura hierárquica segura:
     * /users/{userId}/notes/{noteId}: { title, content, searchableText, folderId, color, isPinned, state, tagIds, version, date, time, createdAt, updatedAt }
     * /users/{userId}/folders/{folderId}: { name, color, createdAt, updatedAt }
     * /users/{userId}/tags/{tagId}: { name, color, createdAt }
     * /users/{userId}/templates/{templateId}: { name, content, category, isCustom, createdAt }
     * /users/{userId}/notes/{noteId}/versions/{versionId}: subcoleção com os snapshots.

3. CACHE LOCAL MULTI-ABA (OFFLINE-FIRST):
   - Inicializar o Firestore com:
     initializeFirestore(app, { localCache: persistentLocalCache({ tabManager: persistentMultipleTabManager() }) })
   - Garantir que todas as edições funcionem offline e sejam sincronizadas instantaneamente ao reconectar.
   - Indicador de status visual na barra superior baseado no listener onSnapshot (snapshot.metadata.hasPendingWrites):
     * "Salvo Localmente" (laranja)
     * "Sincronizando..." (amarelo com spinner animado)
     * "Sincronizado" (verde com ícone de nuvem)
     * "Offline" (cinza)

4. REGRAS DE SEGURANÇA (FIRESTORE.RULES):
   - Trancar coleções raiz e garantir isolamento restrito por UID:
     rules_version = '2';
     service cloud.firestore {
       match /databases/{database}/documents {
         match /users/{userId}/{allPaths=**} {
           allow read, write: if request.auth != null && request.auth.uid == userId;
         }
       }
     }

5. MIGRAÇÃO TRANSPARENTE CONVIDADO -> NUVEM:
   - Ao fazer login pela primeira vez, verificar se existem notas locais gravadas no LocalStorage.
   - Oferecer modal de importação com backup prévio e gravação em lote (writeBatch) idempotente.

Entregue: "src/lib/firebase.ts", "FirestoreNotesRepository" em "src/services/repository.ts" e "firestore.rules".`,
    color: 'orange',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Etapa 3', 'Firebase', 'Firestore', 'Segurança'],
    version: 1,
    date: '26/10/2026',
    time: '10:25 AM, Monday',
    createdAt: new Date('2026-10-26T10:25:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:25:00').toISOString(),
  },
  {
    id: 'prompt_tips',
    folderId: 'f_prompts',
    title: '💡 PROMPT 6: Dicas de Contexto & .cursorrules para IAs de Código',
    content: `Copie este arquivo de regras e configurações (.cursorrules / System Instructions) para guiar o Cursor Composer, Windsurf ou Claude Code a manter a fidelidade do projeto:

---
# .cursorrules / Instruções de Sistema para o Projeto Notes+

1. PERSONALIDADE & ESTÉTICA:
   - Todas as interfaces devem seguir à risca o estilo Neubrutalista / Cartoon Pop.
   - Nunca use componentes nativos com bordas padrão finas (1px cinza claro) ou sombras suaves borradas (blur).
   - Sombras sempre devem ser duras e em preto puro: shadow-[3px_3px_0px_0px_#000], shadow-[5px_5px_0px_0px_#000], shadow-[8px_8px_0px_0px_#000].
   - Bordas sempre em preto sólido: border-3 ou border-4 border-black.
   - Aplique cantos arredondados generosos: rounded-2xl e rounded-3xl.
   - Não crie botões estilo pílula redonda infinita (rounded-full).
   - Inclua sempre adesivos visuais lúdicos: tachinhas 3D nos cards fixados, carimbos e estrelinhas.

2. CÓDIGO E ARQUITETURA:
   - Mantenha sempre TypeScript estrito com tipos centralizados em "src/types/index.ts".
   - Não acesse o LocalStorage ou Firestore diretamente de dentro dos componentes; utilize exclusivamente a interface "NotesRepository".
   - Use Lucide Icons com stroke-[2.5] ou stroke-[3] para manter o traço espesso de história em quadrinhos.
   - Toda alteração de texto visível ao usuário deve passar pelo sistema de i18n ("useI18n()").

3. ANIMAÇÕES:
   - Use a suite de utilitários GSAP em "src/lib/gsap.ts".
   - Sempre consulte a propriedade "reducedMotion" das preferências do usuário antes de rodar animações complexas.
   - Nas deleções, use sempre a animação com tremor, encolhimento e explosão radial de estrelas cartoon.`,
    color: 'yellow',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t_prompts'],
    tags: ['Dicas IA', 'Cursor', 'Configuração'],
    version: 1,
    date: '26/10/2026',
    time: '10:30 AM, Monday',
    createdAt: new Date('2026-10-26T10:30:00').toISOString(),
    updatedAt: new Date('2026-10-26T10:30:00').toISOString(),
  },
  {
    id: 'n1',
    folderId: 'f2',
    title: 'Mid test exam revision',
    content: 'Ultrices viverra odio congue lecos felis, libero egestas nunc sagi are masa, elit ornare eget sem veib in ulum.\n\nIn augue cursus of adipiscing felis, diam volutpat mauris, id and.',
    color: 'yellow',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t1'],
    tags: ['Study', 'Exam'],
    version: 1,
    date: '12/12/2025',
    time: '10:30 PM, Monday',
    createdAt: new Date('2025-02-12T22:30:00').toISOString(),
    updatedAt: new Date('2025-02-12T22:30:00').toISOString(),
  },
  {
    id: 'n2',
    folderId: 'f2',
    title: 'Biology Chapter 4 Concepts',
    content: '1. Cellular respiration and glycolysis pathway.\n2. Mitochondrial ATP generation.\n3. Light dependent photosynthetic reactions in chloroplasts.\n\nKey diagrams need reviewing before Friday test!',
    color: 'pink',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t1'],
    tags: ['Biology', 'Class'],
    version: 1,
    date: '12/12/2025',
    time: '10:30 PM, Monday',
    createdAt: new Date('2025-02-12T22:30:00').toISOString(),
    updatedAt: new Date('2025-02-12T22:30:00').toISOString(),
  },
  {
    id: 'n3',
    folderId: 'f1',
    title: "Jonas's Cinema Notes & Ideas",
    content: 'The cinematography in vintage animations: use bold outlines and limited palettes to evoke playful nostalgia. Notice how dynamic shadow placement gives 2D objects palpable weight!',
    color: 'cyan',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t3'],
    tags: ['Cinema', 'Review'],
    version: 1,
    date: '14/12/2025',
    time: '04:30 PM, Sunday',
    createdAt: new Date('2025-02-14T16:30:00').toISOString(),
    updatedAt: new Date('2025-02-14T16:30:00').toISOString(),
  },
  {
    id: 'n4',
    folderId: 'f3',
    title: 'Sci-Fi Books to Read This Year',
    content: '1. Dune Messiah - Frank Herbert\n2. Neuromancer - William Gibson\n3. Hyperion - Dan Simmons\n4. Snow Crash - Neal Stephenson\n5. The Left Hand of Darkness - Ursula K. Le Guin',
    color: 'purple',
    isPinned: false,
    state: 'active',
    isArchived: false,
    isTrashed: false,
    tagIds: ['t3'],
    tags: ['Reading', 'SciFi'],
    version: 1,
    date: '15/12/2025',
    time: '02:15 PM, Tuesday',
    createdAt: new Date('2025-02-15T14:15:00').toISOString(),
    updatedAt: new Date('2025-02-15T14:15:00').toISOString(),
  }
];

export const getBgColorClass = (colorId: string): string => {
  const found = COLOR_PALETTE.find(c => c.id === colorId);
  return found ? found.bg : 'bg-[#FFDE59]';
};

export const getHexColor = (colorId: string): string => {
  const found = COLOR_PALETTE.find(c => c.id === colorId);
  return found ? found.hex : '#FFDE59';
};
