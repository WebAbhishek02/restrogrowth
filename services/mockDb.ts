
import { Client, Project, Phase } from '../types';

// --- Initial Data Seeding ---

const DEFAULT_PHASES: Phase[] = [
  {
    id: 'audit',
    name: 'Phase 1: Audit & Strategy',
    weight: 15,
    tasks: [
      { id: 't1', title: 'Competitor Analysis (Pricing/Footfall)', isCompleted: false, notes: 'Key competitor is Spicy Treat (500m away).', attachments: [] },
      { id: 't2', title: 'SWOT Analysis & Brand Audit', isCompleted: false },
      { id: 't3', title: 'Define USP & Target Personas', isCompleted: false },
      { id: 't4', title: 'Pricing & Offer Engineering', isCompleted: false }
    ]
  },
  {
    id: 'content',
    name: 'Phase 2: Content Production',
    weight: 25,
    tasks: [
      { id: 't5', title: 'Food Photography Shoot (20 dishes)', isCompleted: false },
      { id: 't6', title: 'Reels Production (4 Sizzle Reels)', isCompleted: false },
      { id: 't7', title: 'Design Menu/Offer Creatives', isCompleted: false },
      { id: 't8', title: 'Create 30-Day Content Calendar', isCompleted: false }
    ]
  },
  {
    id: 'web',
    name: 'Phase 3: Website & SEO',
    weight: 25,
    tasks: [
      { id: 't9', title: 'Wireframe & UI Design', isCompleted: false },
      { id: 't10', title: 'Dev: Home, Menu, Reserve Pages', isCompleted: false },
      { id: 't11', title: 'Google Business Profile Optimization', isCompleted: false },
      { id: 't12', title: 'SEO Meta Tags & Schema Setup', isCompleted: false }
    ]
  },
  {
    id: 'ads',
    name: 'Phase 4: Ads & Distribution',
    weight: 20,
    tasks: [
      { id: 't13', title: 'Meta Ads Setup (Pixel/Manager)', isCompleted: false },
      { id: 't14', title: 'Launch Awareness Campaign (Radius)', isCompleted: false },
      { id: 't15', title: 'Launch Retargeting (Offer) Campaign', isCompleted: false },
      { id: 't16', title: 'Setup WhatsApp Automation', isCompleted: false }
    ]
  },
  {
    id: 'report',
    name: 'Phase 5: Reporting & Optimize',
    weight: 15,
    tasks: [
      { id: 't17', title: 'Setup Analytics Dashboard', isCompleted: false },
      { id: 't18', title: 'First Monthly Report Generation', isCompleted: false },
      { id: 't19', title: 'Review & Adjust Offer Strategy', isCompleted: false }
    ]
  }
];

const MOCK_CLIENTS: Client[] = [
  {
    id: 'c1',
    name: 'Rajesh Kumar',
    businessName: 'Spice Garden',
    city: 'Rewa',
    email: 'rajesh@spicegarden.com',
    phone: '+91 98765 43210',
    status: 'active',
    joinedDate: '2023-10-15'
  },
  {
    id: 'c2',
    name: 'Priya Singh',
    businessName: 'The Urban Cafe',
    city: 'Satna',
    email: 'priya@urbancafe.in',
    phone: '+91 98765 12345',
    status: 'onboarding',
    joinedDate: '2023-11-01'
  }
];

const MOCK_PROJECTS: Project[] = [
  {
    id: 'p1',
    clientId: 'c1',
    name: 'Spice Garden Launch',
    status: 'in-progress',
    startDate: '2023-10-20',
    phases: JSON.parse(JSON.stringify(DEFAULT_PHASES)), // Deep copy
    notes: ['Client prefers red/gold theme.', 'Focus on family weekend offers.']
  },
  {
    id: 'p2',
    clientId: 'c2',
    name: 'Urban Cafe Rebranding',
    status: 'planning',
    startDate: '2023-11-05',
    phases: JSON.parse(JSON.stringify(DEFAULT_PHASES)),
    notes: ['Need to shoot new menu items.']
  }
];

// Set initial progress for mock data
MOCK_PROJECTS[0].phases[0].tasks.forEach(t => t.isCompleted = true); // Phase 1 done
MOCK_PROJECTS[0].phases[1].tasks[0].isCompleted = true; // Photo shoot done

// --- DB Service ---

const STORAGE_KEYS = {
  CLIENTS: 'agency_os_clients',
  PROJECTS: 'agency_os_projects'
};

export const db = {
  init: () => {
    if (!localStorage.getItem(STORAGE_KEYS.CLIENTS)) {
      localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(MOCK_CLIENTS));
    }
    if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(MOCK_PROJECTS));
    }
  },

  getClients: (): Client[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.CLIENTS) || '[]');
  },

  addClient: (client: Client) => {
    const clients = db.getClients();
    clients.push(client);
    localStorage.setItem(STORAGE_KEYS.CLIENTS, JSON.stringify(clients));
  },

  getProjects: (): Project[] => {
    return JSON.parse(localStorage.getItem(STORAGE_KEYS.PROJECTS) || '[]');
  },

  getProjectById: (id: string): Project | undefined => {
    const projects = db.getProjects();
    return projects.find(p => p.id === id);
  },

  createProject: (clientId: string, name: string) => {
    const projects = db.getProjects();
    const newProject: Project = {
      id: 'p' + Date.now(),
      clientId,
      name,
      status: 'planning',
      startDate: new Date().toISOString().split('T')[0],
      phases: JSON.parse(JSON.stringify(DEFAULT_PHASES)),
      notes: []
    };
    projects.push(newProject);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return newProject;
  },

  toggleTask: (projectId: string, phaseId: string, taskId: string) => {
    const projects = db.getProjects();
    const projectIndex = projects.findIndex(p => p.id === projectId);
    if (projectIndex === -1) return;

    const phase = projects[projectIndex].phases.find(p => p.id === phaseId);
    if (!phase) return;

    const task = phase.tasks.find(t => t.id === taskId);
    if (task) {
      task.isCompleted = !task.isCompleted;
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    }
    return projects[projectIndex];
  },

  updateTaskDetails: (projectId: string, phaseId: string, taskId: string, notes: string, attachment?: string) => {
    const projects = db.getProjects();
    const projectIndex = projects.findIndex(p => p.id === projectId);
    if (projectIndex === -1) return;

    const phase = projects[projectIndex].phases.find(p => p.id === phaseId);
    if (!phase) return;

    const task = phase.tasks.find(t => t.id === taskId);
    if (task) {
      task.notes = notes;
      if (attachment) {
        if (!task.attachments) task.attachments = [];
        task.attachments.push(attachment);
      }
      localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    }
    return projects[projectIndex];
  },

  addProjectNote: (projectId: string, note: string) => {
    const projects = db.getProjects();
    const projectIndex = projects.findIndex(p => p.id === projectId);
    if (projectIndex === -1) return;

    projects[projectIndex].notes.push(note);
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
    return projects[projectIndex];
  },

  calculateProgress: (project: Project): number => {
    let totalWeightedProgress = 0;
    let totalWeight = 0;

    project.phases.forEach(phase => {
      const completed = phase.tasks.filter(t => t.isCompleted).length;
      const total = phase.tasks.length;
      if (total === 0) return;
      
      const phaseProgress = completed / total;
      totalWeightedProgress += phaseProgress * phase.weight;
      totalWeight += phase.weight;
    });

    if (totalWeight === 0) return 0;
    return Math.round((totalWeightedProgress / totalWeight) * 100);
  }
};

// Initialize on load
db.init();
