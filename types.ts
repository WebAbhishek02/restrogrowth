
export interface ContentBlock {
  type: 'paragraph' | 'heading' | 'list' | 'highlight' | 'checklist' | 'table' | 'note';
  content?: string;
  items?: string[];
  headers?: string[];
  rows?: string[][];
}

export interface Section {
  id: string;
  title: string;
  category: string;
  blocks: ContentBlock[];
}

// --- Agency OS Types ---

export interface Client {
  id: string;
  name: string;
  businessName: string;
  city: string;
  email: string;
  phone: string;
  status: 'lead' | 'onboarding' | 'active' | 'churned';
  joinedDate: string;
  avatarUrl?: string;
}

export interface Task {
  id: string;
  title: string;
  isCompleted: boolean;
  kpi?: string;
  assignee?: string;
  notes?: string;         // New: Notes specific to this task
  attachments?: string[]; // New: Files specific to this task
}

export interface Phase {
  id: string;
  name: string;
  weight: number; // Percentage weight (e.g., 20 for 20%)
  tasks: Task[];
}

export interface Project {
  id: string;
  clientId: string;
  name: string;
  status: 'planning' | 'in-progress' | 'completed' | 'paused';
  startDate: string;
  dueDate?: string;
  phases: Phase[];
  notes: string[];
}

export interface Template {
  id: string;
  title: string;
  description: string;
  content: string;
  category: 'Script' | 'Checklist' | 'SOP' | 'Framework';
}

export interface TrackerTask {
  id: string;
  task: string;
  status: 'pending' | 'in-progress' | 'completed';
  phase: string;
  kpi?: string;
}
