import axios from 'axios';
import api from './client';
import type { ProjectStatusPhase } from '@/types/project';

// Types

export interface CareerVacancy {
    id?: number;
    title: string; // position title
    category: string; // acts as a searchable category
    location?: string;
    type?: string; // full-time/part-time/contract
    isRemote?: boolean;
    isActive?: boolean;
    salary?: string;
    closingDate?: string;
    description?: string;
    responsibilities: string[];
    requirements: string[];
}
export interface Service {
  id: number;
  slug: string;
  title: string;
  shortDesc: string;
  description?: string;
  icon: string;
  features: string[];
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
}

export interface Project {
  id: number;
  slug: string;
  name: string;
  capacity: string;
  client: string;
  role: string;
  description?: string;
  scope: string[];
  status: 'ongoing' | 'completed' | 'upcoming';
  isFeatured: boolean;
  featuredImage?: string;
  ProjectImages: string[];
  location?: string;
  startDate?: string;
  completionDate?: string;
  isActive: boolean;
  sortOrder: number;
  createdAt: string;
  updatedAt: string;
  gallery:string[];
  salientFeature:string;
  statusPhases?: ProjectStatusPhase[] | string;
}

export interface Blog {
  id: number;
  slug: string;
  title: string;
  excerpt: string;
  content: string;
  featuredImage?: string;
  images: string[];
  category: string;
  tags: string[];
  author: string;
  status: 'draft' | 'published' | 'archived';
  publishedAt?: string;
  viewCount: number;
  isFeatured: boolean;
  metaTitle?: string;
  metaDescription?: string;
  createdAt: string;
  updatedAt: string;
}

export type MemberType = 'core' | 'intern' | 'volunteer' | 'assistant';

export interface TeamMember {
  id: number;
  memberType: MemberType;
  duration?: string | null;
  name: string;
  position: string;
  department?: string;
  email: string;
  phone?: string;
  bio?: string;
  image?: string;
  linkedin?: string;
  facebook?: string;
  twitter?: string;
  isActive: boolean;
  sortOrder: number;
}

export interface ContactSubmission {
  id: number;
  name: string;
  email: string;
  phone?: string;
  subject: string;
  message: string;
  type: 'partner' | 'consult' | 'general' | 'career' | 'team' | 'research';
  status: 'new' | 'read' | 'replied' | 'archived';
  notes?: string;
  teamMemberId?: number;
  teamMemberName?: string;
  createdAt: string;
  url:string;
}

export interface Research {
  id: number;
  title: string;
  summary: string;
  image?: string | null;
  imageDisplay: 'thumbnail' | 'full';
  link?: string | null;
  isActive: boolean;
  sortOrder: number;
}

export interface Credential {
  id: number;
  title: string;
  issuer: string;
  details: string[];
  documentUrl?: string | null;
  buttonLabel: string;
  isActive: boolean;
  sortOrder: number;
}

export interface SiteConfig {
  id?: number;
  key: string;
  value: string;
  type: 'string' | 'json' | 'number' | 'boolean';
  category: string;
  description?: string;
  createdAt?: string;
  updatedAt?: string;
}


export interface Testimonial{
  id:number;
  name:string;
  image?:string;
  company?:string;
  isActive:boolean;
  quote:string;


}



// project tracking kinda status

export interface SubTask{
  name:string;
  progress:number;
}

export interface Task{
  title:string;
  tasks: SubTask[]

}

// Parsed config object returned by getAll
export interface SiteConfigObject {
  [key: string]: any;
}




// ============ SERVICES API ============
export const servicesApi = {
  // Get all services (public)
  getAll: async (params?: { active?: boolean }) => {
    const { data } = await api.get('/services', { params: { ...params, active: params?.active ? 'true' : undefined } });
    return data.services as Service[];
  },

  // Get single service
  getById: async (id: number) => {
    const { data } = await api.get(`/services/${id}`);
    return data.service as Service;
  },

  // Get by slug
  getBySlug: async (slug: string) => {
    const { data } = await api.get(`/services/slug/${slug}`);
    return data.service as Service;
  },

  // Create service (admin)
  create: async (serviceData: Partial<Service>) => {
    const { data } = await api.post('/services', serviceData);
    return data.service as Service;
  },

  // Update service (admin)
  update: async (id: number, serviceData: Partial<Service>) => {
    const { data } = await api.put(`/services/${id}`, serviceData);
    return data.service as Service;
  },

  // Delete service (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/services/${id}`);
    return data;
  },
};

// ============ PROJECTS API ============
export const projectsApi = {
  // Get all projects (public)
  getAll: async (params?: { status?: string; featured?: boolean; active?: boolean; page?: number; limit?: number; search?: string }) => {
    const { data } = await api.get('/projects', { 
      params: { 
        ...params,
        featured: params?.featured ? 'true' : undefined,
        active: params?.active ? 'true' : undefined,
        search: params?.search || undefined,
      } 
    });
    // Normalize pagination shape: backend may return `totalPages` or `pages`.
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? params?.limit ?? 10,
      // prefer `pages`, fall back to `totalPages`, and compute if missing
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { projects: data.projects as Project[], pagination };
  },

  // Get featured projects
  getFeatured: async (limit = 4) => {
    const { data } = await api.get('/projects/featured', { params: { limit } });
    return data.projects as Project[];
  },

  // Get single project
  getById: async (id: number) => {
    const { data } = await api.get(`/projects/${id}`);
    return data.project as Project;
  },

  // Get by slug
  getBySlug: async (slug: string) => {
    const { data } = await api.get(`/projects/slug/${slug}`);
    return data.project as Project;
  },

  // Create project (admin)
  create: async (projectData: Partial<Project>) => {
    const { data } = await api.post('/projects', projectData);
    return data.project as Project;
  },

  // Update project (admin)
  update: async (id: number, projectData: Partial<Project>) => {
    const { data } = await api.put(`/projects/${id}`, projectData);
    return data.project as Project;
  },

  // Delete project (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/projects/${id}`);
    return data;
  },
};

// ============ BLOGS API ============
export const blogsApi = {
  // Get all blogs (admin)
  getAll: async (params?: { status?: string; category?: string; search?: string; page?: number; limit?: number }) => {
    const { data } = await api.get('/blogs', { params });
    return { blogs: data.blogs as Blog[], pagination: data.pagination };
  },

  // Get published blogs (public)
  getPublished: async (params?: { category?: string; page?: number; limit?: number }) => {
    const { data } = await api.get('/blogs/published', { params });
    return { blogs: data.blogs as Blog[], pagination: data.pagination };
  },

  // Get recent blogs
  getRecent: async (limit = 3) => {
    const { data } = await api.get('/blogs/published', { params: { limit, sort: '-publishedAt' } });
    return data.blogs as Blog[];
  },

  // Get featured blogs
  getFeatured: async (limit = 3) => {
    const { data } = await api.get('/blogs/published', { params: { limit, featured: true } });
    return data.blogs as Blog[];
  },

  // Get blog by ID
  getById: async (id: number) => {
    const { data } = await api.get(`/blogs/${id}`);
    return data.blog as Blog;
  },

  // Get blog by slug (public)
  getBySlug: async (slug: string) => {
    const { data } = await api.get(`/blogs/slug/${slug}`);
    return data.blog as Blog;
  },

  // Get categories
  getCategories: async () => {
    const { data } = await api.get('/blogs/categories');
    return data.categories as string[];
  },

  // Create blog (admin)
  create: async (blogData: Partial<Blog>) => {
    const { data } = await api.post('/blogs', blogData);
    return data.blog as Blog;
  },

  // Update blog (admin)
  update: async (id: number, blogData: Partial<Blog>) => {
    const { data } = await api.put(`/blogs/${id}`, blogData);
    return data.blog as Blog;
  },

  // Delete blog (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/blogs/${id}`);
    return data;
  },
};

// ============ TEAM API ============
export const teamApi = {
  // Get all team members (public)
  getAll: async (params?: { active?: boolean; department?: string }) => {
    const { data } = await api.get('/team', { 
      params: { 
        active: params?.active ? 'true' : undefined,
        department: params?.department
      } 
    });
    return data.members as TeamMember[];
  },

  // Get single member
  getById: async (id: number) => {
    const { data } = await api.get(`/team/${id}`);
    return data.member as TeamMember;
  },

  // Create team member (admin)
  create: async (memberData: Partial<TeamMember>) => {
    const { data } = await api.post('/team', memberData);
    return data.member as TeamMember;
  },

  // Update team member (admin)
  update: async (id: number, memberData: Partial<TeamMember>) => {
    const { data } = await api.put(`/team/${id}`, memberData);
    return data.member as TeamMember;
  },

  // Delete team member (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/team/${id}`);
    return data;
  },
};

// ============ SITE CONFIG API ============
export const siteConfigApi = {
  // Get all configs (returns both parsed object and raw configs)
  getAll: async (category?: string) => {
    const { data } = await api.get('/config', { params: category ? { category } : undefined });
    return { configs: data.configs as SiteConfigObject, raw: data.raw as SiteConfig[] };
  },

  // Get single config by key
  getByKey: async (key: string) => {
    const { data } = await api.get(`/config/${key}`);
    return { config: data.config as SiteConfig, value: data.value };
  },

  // Get configs by category
  getByCategory: async (category: string) => {
    const { data } = await api.get('/config', { params: { category } });
    return { configs: data.configs as SiteConfigObject, raw: data.raw as SiteConfig[] };
  },

  // Create or update config (admin)
  upsert: async (configData: {
    key: string;
    value: any;
    type?: 'string' | 'json' | 'number' | 'boolean';
    category?: string;
    description?: string;
  }) => {
    const { data } = await api.post('/config', configData);
    return { config: data.config as SiteConfig, created: data.created as boolean };
  },

  // Update config by key (admin)
  update: async (key: string, configData: {
    value: any;
    type?: 'string' | 'json' | 'number' | 'boolean';
    category?: string;
    description?: string;
  }) => {
    const { data } = await api.put(`/config/${key}`, configData);
    return data.config as SiteConfig;
  },

  // Delete config by key (admin)
  delete: async (key: string) => {
    const { data } = await api.delete(`/config/${key}`);
    return data;
  },

  // Bulk update configs (admin)
  bulkUpdate: async (configs: Array<{
    key: string;
    value: any;
    type?: 'string' | 'json' | 'number' | 'boolean';
    category?: string;
    description?: string;
  }>) => {
    const { data } = await api.post('/config/bulk', { configs });
    return { configs: data.configs as SiteConfig[], count: data.count as number };
  },
};

// Legacy alias for backwards compatibility
export const configApi = siteConfigApi;

// ============ CONTACT API ============
export const contactApi = {
  // Get all contact submissions (admin)
  getAll: async (params?: { status?: string; type?: string; page?: number; limit?: number }) => {
    const { data } = await api.get('/contact', { params });
    // Backend returns `totalPages`; the Pagination component expects `pages`
    const pagination = { ...data.pagination, pages: data.pagination.totalPages };
    return { submissions: data.submissions as ContactSubmission[], pagination };
  },

  // Get single submission by ID (admin)
  getById: async (id: number) => {
    const { data } = await api.get(`/contact/${id}`);
    return data.submission as ContactSubmission;
  },

  // Submit contact form (public)
  submit: async (formData: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
    type?: 'partner' | 'consult' | 'general' | 'career' | 'team' | 'research';
    teamMemberId?: number;
    cvUrl?: string;
  }) => {
    const { data } = await api.post('/contact', formData);
    return data;
  },

  // Create contact submission (alias for submit)
  create: async (formData: {
    name: string;
    email: string;
    phone?: string;
    company?: string;
    subject: string;
    message: string;
    type?: 'partner' | 'consult' | 'general' | 'career' | 'team' | 'research';
    teamMemberId?: number;
    cvUrl?: string;
  }) => {
    const { data } = await api.post('/contact', formData);
    return data;
  },

  // Contact specific team member (public)
  contactTeamMember: async (teamMemberId: number, formData: {
    name: string;
    email: string;
    phone?: string;
    subject: string;
    message: string;
  }) => {
    const { data } = await api.post(`/contact/team/${teamMemberId}`, formData);
    return data;
  },

  // Update submission status (admin)
  updateStatus: async (id: number, status: 'new' | 'read' | 'replied' | 'archived') => {
    const { data } = await api.patch(`/contact/${id}`, { status });
    return data;
  },

  // Mark as read (admin)
  markAsRead: async (id: number) => {
    const { data } = await api.patch(`/contact/${id}`, { status: 'read' });
    return data;
  },

  // Respond to submission (admin)
  respond: async (id: number, response: string) => {
    const { data } = await api.put(`/contact/${id}/respond`, { response });
    return data;
  },

  // Delete submission (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/contact/${id}`);
    return data;
  },
};

// ============ AUTH API (for admin) ============
export const authApi = {
  login: async (credentials: { email: string; password: string }) => {
    const { data } = await api.post('/auth/login', credentials);
    return data;
  },

  register: async (userData: { name: string; email: string; password: string; role?: string }) => {
    const { data } = await api.post('/auth/register', userData);
    return data;
  },

  me: async () => {
    const { data } = await api.get('/auth/me');
    return data;
  },

  getCurrentUser: async () => {
    const { data } = await api.get('/auth/me');
    return data.user;
  },

  updateProfile: async (userData: Partial<{ name: string; email: string }>) => {
    const { data } = await api.put('/auth/profile', userData);
    return data;
  },

  changePassword: async (currentPassword: string, newPassword: string) => {
    const { data } = await api.put('/auth/change-password', { currentPassword, newPassword });
    return data;
  },
};

// ============ UPLOAD API ============
export const uploadApi = {
  // Upload single file
  uploadFile: async (formData: FormData) => {

      console.log("THis is formdata",formData)
      const { data } = await api.post('/upload/single', formData, {
        headers:{
          'content-type': 'multipart/form-data'
        }
        
      });
      console.log("This is data",data);
      return data;


  },

  uploadCv: async (formData: FormData) => {
    console.log("THis is formdata for cv",formData)
    const { data } = await api.post('/upload/upload-cv?type=cv', formData, {
      headers:{
        'content-type': 'multipart/form-data'
      }
      
    });
    console.log("This is cv upload data",data);
    return data;
  },

  // Upload a research proposal (public)
  uploadProposal: async (formData: FormData) => {
    const { data } = await api.post('/upload/upload-cv?type=proposal', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
      timeout: 60000,
    });
    return data;
  },

  // Upload multiple files
  uploadFiles: async (formData: FormData) => {
    const { data } = await api.post('/upload/multiple', formData, {
      headers: { 'Content-Type': 'multipart/form-data' },
    });
    return data;
  },

  // Delete file
  deleteFile: async (filename: string) => {
    const { data } = await api.delete('/upload', { 
      params: { filename } 
    });
    return data;
  },
};




export const testimonialApi = {
  // Create testimonial (admin)
  create: async (testimonialData: Partial<Testimonial>) => {
    const { data } = await api.post('/testimonial/create', testimonialData);
    return data.testimonial as Testimonial;
  },

  // Get all testimonials (admin/public)
  getAll: async (params?: { page?: number; limit?: number; search?: string; active?: boolean }) => {
    const { data } = await api.get('/testimonial/all', { params: { ...params, active: params?.active ? 'true' : undefined } });
    // Normalize pagination if necessary
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? params?.limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { testimonials: data.testimonials as Testimonial[], pagination };
  },
  // Delete testimonial (admin)
  delete: async (id: number) => {
    const { data } = await api.delete(`/testimonial/${id}`);
    return data;
  },
  getById: async (id: number) => {
    const { data } = await api.get(`/testimonial/${id}`);
    return data.testimonial as Testimonial;
  },
  update:async (id:number, testimonialData: Partial<Testimonial>)=>{
    const { data } = await api.put(`/testimonial/${id}`, testimonialData);
    return data.testimonial as Testimonial;
  },
  getActiveTestimonials: async (limit = 5,page=1) => {
    const { data } = await api.get('/testimonial/active', { params: { limit, page } });
    // Normalize pagination if necessary
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? limit,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { testimonials: data.testimonials as Testimonial[], pagination };
  },
};





export const careerPositionsApi = {
  getAll:async(params?:{search?:string})=>{
    const {data} = await api.get('/positions',{
      params: {
        search: params?.search || undefined
      }
    })

    return data.positions as any[];  
  },

  create:async(position:string)=>{
    const {data} = await api.post('/positions',{title:position});
    return data.position;
  },
  update:async(id:number, position:string)=>{
    const {data} = await api.put(`/positions/${id}`,{title:position});
    return data.position;
  },
  delete:async(id:number)=>{
    const {data} = await api.delete(`/positions/${id}`);
    return data;
  },
  getById:async(id:number)=>{
    const {data} = await api.get(`/positions/${id}`);
    return data.position;
  }



}



export const careersApi = {
  create:async(careerData:Partial<CareerVacancy>)=>{
    const {data} = await api.post('/careers',{...careerData});
    return data.id as number;
  },
  getAll:async(params?:{page?:number; limit?:number; search?:string; active?:boolean})=>{
    const {data} = await api.get('/careers',{params:{...params, active: params?.active ? 'true' : undefined}});
    // Normalize pagination if necessary
    console.log("This is data",data)
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? params?.limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { careers: data.submissions as CareerVacancy[], pagination };
  },
  getById:async(id:number)=>{
    const {data} = await api.get(`/careers/${id}`);
    return data.submission || data.career || data as CareerVacancy;
  },
  update:async(id:number, careerData:Partial<CareerVacancy>)=>{
    const {data} = await api.put(`/careers/${id}`,{...careerData});
    return data.career as CareerVacancy;
  },
  delete:async(id:number)=>{
    const {data} = await api.delete(`/careers/${id}`);
    return data;
  },
  getActiveCareers:async(page?:number, limit?:number)=>{
    const {data} = await api.get('/careers/active',{params:{page, limit}});
    // Normalize pagination if necessary
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { careers: data.submissions as CareerVacancy[], pagination };
  },
  getPublicCareers:async(page?:number, limit?:number)=>{
    const {data} = await api.get('/careers/public',{params:{page, limit}});
    // Response: { data: [{id, positionId, salaryRange, closingDate, isRemote, employmentType, location, Position: {title}}, ...], pagination: {} }
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;

    return { careers: data.data as any[], pagination };
  },
  getPublicCareerById:async(id:number)=>{
    const {data} = await api.get(`/careers/public/${id}`);
    // Response: { career: {id, positionId, salaryRange, closingDate, isRemote, employmentType, location, description, responsibilities, requirements, Position: {title}} }
    return data.career as any;
  }
}

// Events API
import type { Event } from '@/types/event';

export const eventsApi = {
  create: async (eventData: Partial<Event> & { images?: string[], files?: any[] }) => {
    const { data } = await api.post('/events', {
      ...eventData,
    });
    return data.event as Event;
  },
  getAll: async (params?: { page?: number; limit?: number; search?: string; active?: boolean }) => {
    const { data } = await api.get('/events', {
      params: { ...params, active: params?.active ? 'true' : undefined }
    });
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? params?.limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;
    return { events: data.events as Event[], pagination };
  },
  getById: async (id: number) => {
    const { data } = await api.get(`/events/${id}`);
    return data.event || data.submission || (data as Event);
  },
  update: async (id: number, eventData: Partial<Event> & { images?: string[], files?: any[] }) => {
    const { data } = await api.put(`/events/${id}`, { ...eventData });
    return data.event as Event;
  },
  delete: async (id: number) => {
    const { data } = await api.delete(`/events/${id}`);
    return data;
  },
  getPublicEvents: async (page?: number, limit?: number, search?: string) => {
    const { data } = await api.get('/events/public', {
      params: { page, limit, search }
    });
    const rawPagination = data.pagination || {};
    const pagination = {
      total: rawPagination.total ?? rawPagination.count ?? 0,
      page: rawPagination.page ?? 1,
      limit: rawPagination.limit ?? limit ?? 10,
      pages: rawPagination.pages ?? rawPagination.totalPages ?? (rawPagination.total && rawPagination.limit ? Math.ceil(rawPagination.total / rawPagination.limit) : undefined),
    } as any;
    return { events: data.events as Event[], pagination };
  },
  getPublicEventById: async (id: number) => {
    const { data } = await api.get(`/events/public/${id}`);
    return data.event as Event;
  },
}

// ============ RESEARCH API ============
export const researchApi = {
  // Active items (public)
  getPublic: async () => {
    const { data } = await api.get('/research/public');
    return data.research as Research[];
  },

  // All items (admin)
  getAll: async () => {
    const { data } = await api.get('/research');
    return data.research as Research[];
  },

  getById: async (id: number) => {
    const { data } = await api.get(`/research/${id}`);
    return data.research as Research;
  },

  create: async (payload: Partial<Research>) => {
    const { data } = await api.post('/research', payload);
    return data.research as Research;
  },

  update: async (id: number, payload: Partial<Research>) => {
    const { data } = await api.put(`/research/${id}`, payload);
    return data.research as Research;
  },

  delete: async (id: number) => {
    const { data } = await api.delete(`/research/${id}`);
    return data;
  },
};

// ============ CREDENTIAL API ============
export const credentialsApi = {
  // Active items (public)
  getPublic: async () => {
    const { data } = await api.get('/credentials/public');
    return data.credentials as Credential[];
  },

  // All items (admin)
  getAll: async () => {
    const { data } = await api.get('/credentials');
    return data.credentials as Credential[];
  },

  getById: async (id: number) => {
    const { data } = await api.get(`/credentials/${id}`);
    return data.credential as Credential;
  },

  create: async (payload: Partial<Credential>) => {
    const { data } = await api.post('/credentials', payload);
    return data.credential as Credential;
  },

  update: async (id: number, payload: Partial<Credential>) => {
    const { data } = await api.put(`/credentials/${id}`, payload);
    return data.credential as Credential;
  },

  delete: async (id: number) => {
    const { data } = await api.delete(`/credentials/${id}`);
    return data;
  },
};
