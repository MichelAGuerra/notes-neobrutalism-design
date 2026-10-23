import { LanguageCode } from '../types';

export interface Translations {
  common: {
    appName: string;
    edition: string;
    allNotes: string;
    calendarView: string;
    archive: string;
    trash: string;
    folders: string;
    tags: string;
    templates: string;
    addNew: string;
    addNote: string;
    newFolder: string;
    newTag: string;
    searchPlaceholder: string;
    clearSearch: string;
    all: string;
    todays: string;
    thisWeek: string;
    thisMonth: string;
    save: string;
    cancel: string;
    delete: string;
    restore: string;
    deletePermanent: string;
    edit: string;
    pin: string;
    unpin: string;
    copy: string;
    copied: string;
    pinned: string;
    otherNotes: string;
    words: string;
    characters: string;
    loading: string;
    offlineMode: string;
    backupAndExport: string;
    preferences: string;
  };
  sync: {
    synced: string;
    syncing: string;
    savedLocally: string;
    offline: string;
    localMode: string;
    cloudConnected: string;
  };
  auth: {
    signIn: string;
    signOut: string;
    guestMode: string;
    guestNotice: string;
    connectAccount: string;
    googleSignIn: string;
    emailLinkSignIn: string;
    enterEmail: string;
    sendLink: string;
    linkSent: string;
    linkSentDesc: string;
    connectedAs: string;
    continueWithoutAccount: string;
    modalTitle: string;
    modalSubtitle: string;
  };
  migration: {
    title: string;
    description: string;
    importButton: string;
    skipButton: string;
    backupDownloaded: string;
    success: string;
  };
  conflict: {
    conflictPrefix: string;
    notice: string;
  };
  templates: {
    modalTitle: string;
    chooseTemplate: string;
    saveAsTemplate: string;
    templateName: string;
    nativeCategory: string;
    customCategory: string;
    useTemplate: string;
    createdSuccess: string;
  };
  history: {
    modalTitle: string;
    version: string;
    restoreVersion: string;
    snapshotTaken: string;
    noHistory: string;
    restoredSuccess: string;
  };
  tags: {
    addTag: string;
    tagPlaceholder: string;
    createTag: string;
    filterByTag: string;
  };
  settings: {
    modalTitle: string;
    language: string;
    reducedMotion: string;
    reducedMotionDesc: string;
    proUnlocked: string;
    proDesc: string;
    theme: string;
  };
  emptyState: {
    noNotes: string;
    noNotesDesc: string;
    createFirst: string;
    trashEmpty: string;
    archiveEmpty: string;
  };
}

export const translations: Record<LanguageCode, Translations> = {
  'pt-BR': {
    common: {
      appName: 'Notes Plus',
      edition: 'Edição Cartoon V2',
      allNotes: 'Todas as Notas',
      calendarView: 'Visualização de Calendário',
      archive: 'Arquivo',
      trash: 'Lixeira',
      folders: 'Pastas',
      tags: 'Etiquetas',
      templates: 'Modelos',
      addNew: 'Criar Novo',
      addNote: 'Nova Nota',
      newFolder: 'Nova Pasta',
      newTag: 'Nova Tag',
      searchPlaceholder: 'Pesquisar notas, tags ou conteúdo...',
      clearSearch: 'Limpar busca',
      all: 'Tudo',
      todays: 'Hoje',
      thisWeek: 'Esta Semana',
      thisMonth: 'Este Mês',
      save: 'Salvar',
      cancel: 'Cancelar',
      delete: 'Excluir',
      restore: 'Restaurar',
      deletePermanent: 'Excluir Definitivamente',
      edit: 'Editar',
      pin: 'Fixar',
      unpin: 'Desafixar',
      copy: 'Copiar',
      copied: 'Copiado!',
      pinned: 'Fixadas',
      otherNotes: 'Outras Notas',
      words: 'palavras',
      characters: 'caracteres',
      loading: 'Carregando...',
      offlineMode: 'Modo Offline',
      backupAndExport: 'Backup & Exportar',
      preferences: 'Preferências',
    },
    sync: {
      synced: 'Sincronizado',
      syncing: 'Sincronizando...',
      savedLocally: 'Salvo localmente',
      offline: 'Offline',
      localMode: 'Modo Local (Sem Conta)',
      cloudConnected: 'Nuvem Conectada',
    },
    auth: {
      signIn: 'Entrar na Conta',
      signOut: 'Sair',
      guestMode: 'Visitante (Sem Conta)',
      guestNotice: 'Suas notas estão salvas somente neste navegador.',
      connectAccount: 'Conectar com Google ou E-mail para sincronizar entre aparelhos!',
      googleSignIn: 'Continuar com Google',
      emailLinkSignIn: 'Entrar com Link por E-mail',
      enterEmail: 'Digite seu e-mail...',
      sendLink: 'Enviar Link de Acesso',
      linkSent: 'Link Enviado!',
      linkSentDesc: 'Verifique sua caixa de entrada e clique no link para autenticar instantaneamente sem senha.',
      connectedAs: 'Conectado como',
      continueWithoutAccount: 'Continuar sem conta (Local)',
      modalTitle: 'Acessar Workspace',
      modalSubtitle: 'Sincronize suas notas em tempo real no estilo Cartoon Neubrutalista!',
    },
    migration: {
      title: 'Notas Locais Encontradas!',
      description: 'Encontramos notas salvas da versão anterior. Deseja importá-las para sua nuvem pessoal? Faremos um backup antes.',
      importButton: 'Importar com Segurança 🚀',
      skipButton: 'Ignorar por Enquanto',
      backupDownloaded: 'Backup de segurança gerado!',
      success: 'Notas migradas com sucesso!',
    },
    conflict: {
      conflictPrefix: '[Conflito]',
      notice: 'Conflito detectado: documento remoto preservado e cópia local salva como conflito.',
    },
    templates: {
      modalTitle: 'Modelos de Notas',
      chooseTemplate: 'Escolher Modelo Nativo',
      saveAsTemplate: 'Salvar esta nota como modelo',
      templateName: 'Nome do Modelo',
      nativeCategory: 'Modelos Nativos Prontos',
      customCategory: 'Meus Modelos Customizados',
      useTemplate: 'Usar este Modelo',
      createdSuccess: 'Modelo criado com sucesso!',
    },
    history: {
      modalTitle: 'Histórico de Versões',
      version: 'Versão',
      restoreVersion: 'Restaurar esta versão',
      snapshotTaken: 'Capturado em',
      noHistory: 'Nenhum histórico disponível para esta nota ainda.',
      restoredSuccess: 'Versão anterior restaurada com sucesso!',
    },
    tags: {
      addTag: 'Adicionar Tag',
      tagPlaceholder: 'Nome da tag (ex: Estudo, Trabalho)...',
      createTag: 'Criar Tag',
      filterByTag: 'Filtrar por Tag',
    },
    settings: {
      modalTitle: 'Configurações do Workspace',
      language: 'Idioma da Interface',
      reducedMotion: 'Reduzir Animações (Acessibilidade)',
      reducedMotionDesc: 'Desativa efeitos de movimento e flip do GSAP para maior conforto visual.',
      proUnlocked: 'Superpoderes Cartoon Ativos',
      proDesc: 'Modo Pro habilitado com espaço e doodles infinitos.',
      theme: 'Tema',
    },
    emptyState: {
      noNotes: 'Nenhuma nota encontrada!',
      noNotesDesc: 'Seu caderno cartoon está pronto para suas ideias geniais e rascunhos.',
      createFirst: 'Criar Primeira Nota ✏️',
      trashEmpty: 'A lixeira está vazia!',
      archiveEmpty: 'Nenhuma nota arquivada no momento.',
    },
  },

  'en': {
    common: {
      appName: 'Notes Plus',
      edition: 'Cartoon Edition V2',
      allNotes: 'All Notes',
      calendarView: 'Calendar View',
      archive: 'Archive',
      trash: 'Trash Bin',
      folders: 'Folders',
      tags: 'Tags',
      templates: 'Templates',
      addNew: 'Add New',
      addNote: 'New Note',
      newFolder: 'New Folder',
      newTag: 'New Tag',
      searchPlaceholder: 'Search notes, tags, or content...',
      clearSearch: 'Clear search',
      all: 'All',
      todays: 'Today',
      thisWeek: 'This Week',
      thisMonth: 'This Month',
      save: 'Save',
      cancel: 'Cancel',
      delete: 'Delete',
      restore: 'Restore',
      deletePermanent: 'Delete Permanently',
      edit: 'Edit',
      pin: 'Pin',
      unpin: 'Unpin',
      copy: 'Copy',
      copied: 'Copied!',
      pinned: 'Pinned',
      otherNotes: 'Other Notes',
      words: 'words',
      characters: 'characters',
      loading: 'Loading...',
      offlineMode: 'Offline Mode',
      backupAndExport: 'Backup & Export',
      preferences: 'Preferences',
    },
    sync: {
      synced: 'Synced',
      syncing: 'Syncing...',
      savedLocally: 'Saved locally',
      offline: 'Offline',
      localMode: 'Local Mode (No Account)',
      cloudConnected: 'Cloud Connected',
    },
    auth: {
      signIn: 'Sign In',
      signOut: 'Sign Out',
      guestMode: 'Guest (No Account)',
      guestNotice: 'Your notes are stored locally in this browser.',
      connectAccount: 'Connect with Google or Email Link to sync across all your devices!',
      googleSignIn: 'Continue with Google',
      emailLinkSignIn: 'Sign In with Email Link',
      enterEmail: 'Enter your email...',
      sendLink: 'Send Sign-in Link',
      linkSent: 'Link Sent!',
      linkSentDesc: 'Check your email inbox and click the passwordless link to sign in instantly.',
      connectedAs: 'Connected as',
      continueWithoutAccount: 'Continue without account (Local)',
      modalTitle: 'Access Workspace',
      modalSubtitle: 'Sync your notes seamlessly with cartoon Neubrutalist powers!',
    },
    migration: {
      title: 'Local Notes Detected!',
      description: 'We detected legacy notes from the previous version. Would you like to import them into your personal cloud? A backup will be downloaded first.',
      importButton: 'Safe Import 🚀',
      skipButton: 'Skip for Now',
      backupDownloaded: 'Backup file generated safely!',
      success: 'Notes successfully migrated!',
    },
    conflict: {
      conflictPrefix: '[Conflict]',
      notice: 'Conflict detected: remote document preserved and local draft saved as a conflict copy.',
    },
    templates: {
      modalTitle: 'Note Templates',
      chooseTemplate: 'Choose Starter Template',
      saveAsTemplate: 'Save this note as a template',
      templateName: 'Template Name',
      nativeCategory: 'Built-in Templates',
      customCategory: 'My Custom Templates',
      useTemplate: 'Use Template',
      createdSuccess: 'Template created successfully!',
    },
    history: {
      modalTitle: 'Version History',
      version: 'Version',
      restoreVersion: 'Restore this version',
      snapshotTaken: 'Captured on',
      noHistory: 'No version snapshots available for this note yet.',
      restoredSuccess: 'Previous version restored successfully!',
    },
    tags: {
      addTag: 'Add Tag',
      tagPlaceholder: 'Tag name (e.g. Study, Work)...',
      createTag: 'Create Tag',
      filterByTag: 'Filter by Tag',
    },
    settings: {
      modalTitle: 'Workspace Settings',
      language: 'Interface Language',
      reducedMotion: 'Reduced Motion (Accessibility)',
      reducedMotionDesc: 'Disables GSAP motion and flip animations for visual comfort.',
      proUnlocked: 'Cartoon Superpowers Active',
      proDesc: 'Pro mode enabled with unlimited space and doodles.',
      theme: 'Theme',
    },
    emptyState: {
      noNotes: 'No Notes Found!',
      noNotesDesc: 'Your cartoon notebook is ready for brilliant thoughts, doodles, and plans.',
      createFirst: 'Create First Note ✏️',
      trashEmpty: 'Trash is empty!',
      archiveEmpty: 'No archived notes at the moment.',
    },
  },

  'es': {
    common: {
      appName: 'Notes Plus',
      edition: 'Edición Cartoon V2',
      allNotes: 'Todas las Notas',
      calendarView: 'Vista de Calendario',
      archive: 'Archivo',
      trash: 'Papelera',
      folders: 'Carpetas',
      tags: 'Etiquetas',
      templates: 'Plantillas',
      addNew: 'Crear Nuevo',
      addNote: 'Nueva Nota',
      newFolder: 'Nueva Carpeta',
      newTag: 'Nueva Etiqueta',
      searchPlaceholder: 'Buscar notas, etiquetas o contenido...',
      clearSearch: 'Limpiar búsqueda',
      all: 'Todo',
      todays: 'Hoy',
      thisWeek: 'Esta Semana',
      thisMonth: 'Este Mes',
      save: 'Guardar',
      cancel: 'Cancelar',
      delete: 'Eliminar',
      restore: 'Restaurar',
      deletePermanent: 'Eliminar Definitivamente',
      edit: 'Editar',
      pin: 'Fijar',
      unpin: 'Desfijar',
      copy: 'Copiar',
      copied: '¡Copiado!',
      pinned: 'Fijadas',
      otherNotes: 'Otras Notas',
      words: 'palabras',
      characters: 'caracteres',
      loading: 'Cargando...',
      offlineMode: 'Modo Desconectado',
      backupAndExport: 'Copia y Exportar',
      preferences: 'Preferencias',
    },
    sync: {
      synced: 'Sincronizado',
      syncing: 'Sincronizando...',
      savedLocally: 'Guardado localmente',
      offline: 'Desconectado',
      localMode: 'Modo Local (Sin Cuenta)',
      cloudConnected: 'Nube Conectada',
    },
    auth: {
      signIn: 'Iniciar Sesión',
      signOut: 'Cerrar Sesión',
      guestMode: 'Invitado (Sin Cuenta)',
      guestNotice: 'Tus notas están guardadas únicamente en este navegador.',
      connectAccount: '¡Conecta con Google o Enlace de Correo para sincronizar en todos tus dispositivos!',
      googleSignIn: 'Continuar con Google',
      emailLinkSignIn: 'Acceder con Enlace de Correo',
      enterEmail: 'Escribe tu correo...',
      sendLink: 'Enviar Enlace de Acceso',
      linkSent: '¡Enlace Enviado!',
      linkSentDesc: 'Revisa tu bandeja de entrada y pulsa en el enlace para iniciar sesión al instante sin contraseña.',
      connectedAs: 'Conectado como',
      continueWithoutAccount: 'Continuar sin cuenta (Local)',
      modalTitle: 'Acceder al Workspace',
      modalSubtitle: '¡Sincroniza tus notas en tiempo real con superpoderes cartoon!',
    },
    migration: {
      title: '¡Notas Locales Detectadas!',
      description: 'Encontramos notas de la versión previa. ¿Deseas importarlas a tu nube personal? Crearemos una copia de seguridad antes.',
      importButton: 'Importar con Seguridad 🚀',
      skipButton: 'Omitir por Ahora',
      backupDownloaded: '¡Copia de seguridad descargada!',
      success: '¡Notas migradas con éxito!',
    },
    conflict: {
      conflictPrefix: '[Conflicto]',
      notice: 'Conflicto detectado: documento remoto preservado y borrador local guardado como copia de conflicto.',
    },
    templates: {
      modalTitle: 'Plantillas de Notas',
      chooseTemplate: 'Elegir Plantilla Inicial',
      saveAsTemplate: 'Guardar esta nota como plantilla',
      templateName: 'Nombre de la Plantilla',
      nativeCategory: 'Plantillas Nativas Listas',
      customCategory: 'Mis Plantillas Personalizadas',
      useTemplate: 'Usar Plantilla',
      createdSuccess: '¡Plantilla creada con éxito!',
    },
    history: {
      modalTitle: 'Historial de Versiones',
      version: 'Versión',
      restoreVersion: 'Restaurar esta versión',
      snapshotTaken: 'Capturado en',
      noHistory: 'Aún no hay historial de versiones para esta nota.',
      restoredSuccess: '¡Versión anterior restaurada con éxito!',
    },
    tags: {
      addTag: 'Añadir Etiqueta',
      tagPlaceholder: 'Nombre de la etiqueta (ej: Estudio, Trabajo)...',
      createTag: 'Crear Etiqueta',
      filterByTag: 'Filtrar por Etiqueta',
    },
    settings: {
      modalTitle: 'Ajustes del Workspace',
      language: 'Idioma de la Interfaz',
      reducedMotion: 'Reducir Animaciones (Accesibilidad)',
      reducedMotionDesc: 'Desactiva efectos de movimiento de GSAP para mayor confort visual.',
      proUnlocked: 'Superpoderes Cartoon Activos',
      proDesc: 'Modo Pro activo con espacio y garabatos ilimitados.',
      theme: 'Tema',
    },
    emptyState: {
      noNotes: '¡No se encontraron notas!',
      noNotesDesc: 'Tu libreta cartoon está lista para tus ideas geniales y apuntes.',
      createFirst: 'Crear Primera Nota ✏️',
      trashEmpty: '¡La papelera está vacía!',
      archiveEmpty: 'No hay notas archivadas por el momento.',
    },
  },
};
