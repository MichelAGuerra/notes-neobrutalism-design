import { LanguageCode, Template } from '../types';

export const getNativeTemplates = (lang: LanguageCode): Template[] => {
  switch (lang) {
    case 'pt-BR':
      return [
        {
          id: 'tpl_meeting_pt',
          name: 'Reunião de Alinhamento (Daily / Sync)',
          category: 'Trabalho & Projetos',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 🎯 Objetivo da Reunião
Alinhamento rápido de metas e desimpedimento de tarefas.

### 👥 Participantes
- [ ] Nome 1
- [ ] Nome 2

### 📌 Pauta
1. O que foi concluído ontem?
2. Quais são os focos para hoje?
3. Há algum impedimento ou bloqueio?

### ✅ Próximos Passos & Responsáveis
- [ ] Tarefa A -> Responsável
- [ ] Tarefa B -> Responsável`,
        },
        {
          id: 'tpl_study_pt',
          name: 'Resumo de Estudos & Provas',
          category: 'Educação',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📚 Disciplina & Tópico
Matéria: 
Capítulo / Módulo: 

### 💡 Conceitos Chave
- **Conceito 1:** Definição prática e fórmula/regra.
- **Conceito 2:** Exemplos práticos e contra-exemplos.

### ❓ Perguntas de Revisão
1. O que acontece se...?
2. Qual a principal diferença entre X e Y?

### 📝 Resumo Rápido em 3 Linhas
Escreva aqui em suas próprias palavras para fixar na memória.`,
        },
        {
          id: 'tpl_planner_pt',
          name: 'Planejamento Diário Produtivo',
          category: 'Produtividade',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### ☀️ Foco Principal do Dia
Qual a única coisa que tornará o dia um sucesso absoluto?

### 🚀 Top 3 Prioridades
1. [ ] Prioridade 1
2. [ ] Prioridade 2
3. [ ] Prioridade 3

### 📋 Tarefas Secundárias
- [ ] Responder e-mails e mensagens
- [ ] Organizar arquivos

### 🧠 Reflexão da Noite
O que funcionou bem hoje? O que melhorar amanhã?`,
        },
        {
          id: 'tpl_book_pt',
          name: 'Resenha & Ficha de Leitura',
          category: 'Leitura & Criatividade',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📖 Livro & Autor
Título: 
Autor: 
Gênero: 

### 🌟 Citações Marcantes
> "Uma frase marcante do livro aqui."

### 🔑 Principais Ensinamentos / Ideias
1. Ponto principal 1
2. Ponto principal 2

### ⭐ Avaliação (1 a 5 estrelas)
⭐⭐⭐⭐⭐ (Recomendo fortemente!)`,
        },
      ];

    case 'es':
      return [
        {
          id: 'tpl_meeting_es',
          name: 'Reunión de Equipo (Daily / Sync)',
          category: 'Trabajo y Proyectos',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 🎯 Objetivo de la Reunión
Alineación rápida de objetivos y desbloqueo de tareas.

### 👥 Asistentes
- [ ] Nombre 1
- [ ] Nombre 2

### 📌 Puntos del Día
1. ¿Qué se completó ayer?
2. ¿Cuáles son los focos de hoy?
3. ¿Hay algún impedimento o bloqueo?

### ✅ Próximos Pasos y Responsables
- [ ] Tarea A -> Responsable
- [ ] Tarea B -> Responsable`,
        },
        {
          id: 'tpl_study_es',
          name: 'Resumen de Estudio y Exámenes',
          category: 'Educación',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📚 Asignatura y Tema
Materia: 
Capítulo / Módulo: 

### 💡 Conceptos Clave
- **Concepto 1:** Definición práctica y regla/fórmula.
- **Concepto 2:** Ejemplos prácticos y diferencias.

### ❓ Preguntas de Repaso
1. ¿Qué sucede si...?
2. ¿Cuál es la diferencia entre X y Y?

### 📝 Resumen Breve en 3 Líneas
Escribe aquí con tus propias palabras para fijar el conocimiento.`,
        },
        {
          id: 'tpl_planner_es',
          name: 'Planificador Diario Productivo',
          category: 'Productividad',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### ☀️ Foco Principal del Día
¿Cuál es la única cosa que hará de este día un éxito?

### 🚀 Top 3 Prioridades
1. [ ] Prioridad 1
2. [ ] Prioridad 2
3. [ ] Prioridad 3

### 📋 Tareas Secundarias
- [ ] Responder correos y mensajes
- [ ] Organizar apuntes

### 🧠 Reflexión de la Noche
¿Qué funcionó bien hoy? ¿Qué mejorar mañana?`,
        },
        {
          id: 'tpl_book_es',
          name: 'Ficha de Lectura y Reseña',
          category: 'Lectura y Creatividad',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📖 Libro y Autor
Título: 
Autor: 
Género: 

### 🌟 Citas Memorables
> "Una frase memorable del libro aquí."

### 🔑 Ideas Principales
1. Idea clave 1
2. Idea clave 2

### ⭐ Calificación (1 a 5 estrellas)
⭐⭐⭐⭐⭐ (¡Muy recomendado!)`,
        },
      ];

    case 'en':
    default:
      return [
        {
          id: 'tpl_meeting_en',
          name: 'Team Sync Meeting (Daily / Standup)',
          category: 'Work & Projects',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 🎯 Meeting Objective
Quick alignment on project milestones and clearing roadblocks.

### 👥 Attendees
- [ ] Name 1
- [ ] Name 2

### 📌 Agenda
1. What was completed yesterday?
2. What are the key focus areas for today?
3. Any blockers or dependencies?

### ✅ Action Items & Owners
- [ ] Task A -> Owner
- [ ] Task B -> Owner`,
        },
        {
          id: 'tpl_study_en',
          name: 'Study Revision & Exam Notes',
          category: 'Education',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📚 Subject & Topic
Course / Class: 
Chapter / Unit: 

### 💡 Core Concepts
- **Concept 1:** Definition, equation, or fundamental rule.
- **Concept 2:** Real world examples and edge cases.

### ❓ Revision Questions
1. What happens if...?
2. What is the fundamental difference between X and Y?

### 📝 3-Line Summary
Summarize in your own words to solidify retention.`,
        },
        {
          id: 'tpl_planner_en',
          name: 'Productive Daily Planner',
          category: 'Productivity',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### ☀️ Daily Big Win Focus
What is the single most important outcome for today?

### 🚀 Top 3 Priorities
1. [ ] Priority 1
2. [ ] Priority 2
3. [ ] Priority 3

### 📋 Secondary Tasks
- [ ] Inbox zero & messages
- [ ] File tidy up

### 🧠 Evening Review
What went great today? What can be optimized tomorrow?`,
        },
        {
          id: 'tpl_book_en',
          name: 'Book Notes & Review',
          category: 'Reading & Ideas',
          isCustom: false,
          createdAt: new Date().toISOString(),
          content: `### 📖 Book & Author
Title: 
Author: 
Genre: 

### 🌟 Highlighted Quotes
> "A memorable quote from the book here."

### 🔑 Key Takeaways
1. Key takeaway 1
2. Key takeaway 2

### ⭐ Rating (1 to 5 Stars)
⭐⭐⭐⭐⭐ (Highly recommended!)`,
        },
      ];
  }
};
