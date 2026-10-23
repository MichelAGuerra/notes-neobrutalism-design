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
  { id: 'f1', name: 'Movie Review', color: 'cyan', createdAt: '2025-02-10' },
  { id: 'f2', name: 'Class Notes', color: 'pink', createdAt: '2025-02-12' },
  { id: 'f3', name: 'Book Lists', color: 'yellow', createdAt: '2025-02-14' },
];

export const INITIAL_NOTES: Note[] = [
  {
    id: 'n1',
    folderId: 'f2',
    title: 'Mid test exam revision',
    content: 'Ultrices viverra odio congue lecos felis, libero egestas nunc sagi are masa, elit ornare eget sem veib in ulum.\n\nIn augue cursus of adipiscing felis, diam volutpat mauris, id and.',
    color: 'yellow',
    isPinned: true,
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
    isPinned: true,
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
