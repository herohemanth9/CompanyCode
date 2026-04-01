export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export interface Database {
  public: {
    Tables: {
      products: {
        Row: {
          id: string
          title: string
          category: string
          description: string
          features: Json
          image_url: string | null
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          category: string
          description: string
          features?: Json
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          category?: string
          description?: string
          features?: Json
          image_url?: string | null
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      projects: {
        Row: {
          id: string
          title: string
          client: string
          year: number
          category: string
          description: string
          results: string
          technologies: Json
          image_url: string | null
          is_featured: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          client: string
          year: number
          category: string
          description: string
          results: string
          technologies?: Json
          image_url?: string | null
          is_featured?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          client?: string
          year?: number
          category?: string
          description?: string
          results?: string
          technologies?: Json
          image_url?: string | null
          is_featured?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      jobs: {
        Row: {
          id: string
          title: string
          department: string
          location: string
          type: string
          experience_level: string
          description: string
          requirements: Json
          responsibilities: Json
          is_internship: boolean
          is_active: boolean
          created_at: string
          updated_at: string
        }
        Insert: {
          id?: string
          title: string
          department: string
          location: string
          type: string
          experience_level: string
          description: string
          requirements?: Json
          responsibilities?: Json
          is_internship?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
        Update: {
          id?: string
          title?: string
          department?: string
          location?: string
          type?: string
          experience_level?: string
          description?: string
          requirements?: Json
          responsibilities?: Json
          is_internship?: boolean
          is_active?: boolean
          created_at?: string
          updated_at?: string
        }
      }
      applications: {
        Row: {
          id: string
          job_id: string | null
          name: string
          email: string
          message: string
          resume_url: string | null
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          job_id?: string | null
          name: string
          email: string
          message: string
          resume_url?: string | null
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          job_id?: string | null
          name?: string
          email?: string
          message?: string
          resume_url?: string | null
          status?: string
          created_at?: string
        }
      }
      contacts: {
        Row: {
          id: string
          name: string
          email: string
          project_description: string
          status: string
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          email: string
          project_description: string
          status?: string
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          email?: string
          project_description?: string
          status?: string
          created_at?: string
        }
      }
    }
  }
}
