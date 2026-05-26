// Generated from supabase/migrations/001_initial_schema.sql
// Regenerate with: supabase gen types typescript --linked > lib/supabase/types.ts

export type Json = string | number | boolean | null | { [key: string]: Json | undefined } | Json[]

// ---------------------------------------------------------------------------
// Domain enums (mirrored from CHECK constraints)
// ---------------------------------------------------------------------------

export type TaskDomain = 'house' | 'finances' | 'garden' | 'family' | 'vehicle' | 'admin'
export type TaskStatus = 'open' | 'done' | 'snoozed'
export type TaskPriority = 'high' | 'med' | 'low'
export type TaskSource = 'manual' | 'gmail' | 'document'
export type MemberRole = 'owner' | 'member'

// ---------------------------------------------------------------------------
// Database
// ---------------------------------------------------------------------------

export type Database = {
  public: {
    Tables: {
      households: {
        Row: {
          id: string
          name: string
          address: string | null
          created_at: string
        }
        Insert: {
          id?: string
          name: string
          address?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          name?: string
          address?: string | null
          created_at?: string
        }
        Relationships: []
      }

      household_members: {
        Row: {
          id: string
          household_id: string
          user_id: string
          role: MemberRole
          display_name: string | null
          created_at: string
        }
        Insert: {
          id?: string
          household_id: string
          user_id: string
          role: MemberRole
          display_name?: string | null
          created_at?: string
        }
        Update: {
          id?: string
          household_id?: string
          user_id?: string
          role?: MemberRole
          display_name?: string | null
          created_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'household_members_household_id_fkey'
            columns: ['household_id']
            isOneToOne: false
            referencedRelation: 'households'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'household_members_user_id_fkey'
            columns: ['user_id']
            isOneToOne: false
            referencedRelation: 'users'
            referencedColumns: ['id']
          },
        ]
      }

      tasks: {
        Row: {
          id: string
          household_id: string
          domain: TaskDomain | null
          title: string
          notes: string | null
          status: TaskStatus
          priority: TaskPriority
          due_date: string | null
          recurrence: Json | null
          assigned_to: string | null
          source: TaskSource
          source_ref: string | null
          amount: number | null
          currency: string
          created_at: string
          completed_at: string | null
          snoozed_until: string | null
        }
        Insert: {
          id?: string
          household_id: string
          domain?: TaskDomain | null
          title: string
          notes?: string | null
          status?: TaskStatus
          priority?: TaskPriority
          due_date?: string | null
          recurrence?: Json | null
          assigned_to?: string | null
          source?: TaskSource
          source_ref?: string | null
          amount?: number | null
          currency?: string
          created_at?: string
          completed_at?: string | null
          snoozed_until?: string | null
        }
        Update: {
          id?: string
          household_id?: string
          domain?: TaskDomain | null
          title?: string
          notes?: string | null
          status?: TaskStatus
          priority?: TaskPriority
          due_date?: string | null
          recurrence?: Json | null
          assigned_to?: string | null
          source?: TaskSource
          source_ref?: string | null
          amount?: number | null
          currency?: string
          created_at?: string
          completed_at?: string | null
          snoozed_until?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'tasks_household_id_fkey'
            columns: ['household_id']
            isOneToOne: false
            referencedRelation: 'households'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'tasks_assigned_to_fkey'
            columns: ['assigned_to']
            isOneToOne: false
            referencedRelation: 'household_members'
            referencedColumns: ['id']
          },
        ]
      }

      gmail_sync_log: {
        Row: {
          id: string
          household_id: string
          thread_id: string | null
          subject: string | null
          sender: string | null
          received_at: string | null
          classified_domain: string | null
          classified_action: string | null
          confidence: number | null
          task_id: string | null
          raw_snippet: string | null
          synced_at: string
        }
        Insert: {
          id?: string
          household_id: string
          thread_id?: string | null
          subject?: string | null
          sender?: string | null
          received_at?: string | null
          classified_domain?: string | null
          classified_action?: string | null
          confidence?: number | null
          task_id?: string | null
          raw_snippet?: string | null
          synced_at?: string
        }
        Update: {
          id?: string
          household_id?: string
          thread_id?: string | null
          subject?: string | null
          sender?: string | null
          received_at?: string | null
          classified_domain?: string | null
          classified_action?: string | null
          confidence?: number | null
          task_id?: string | null
          raw_snippet?: string | null
          synced_at?: string
        }
        Relationships: [
          {
            foreignKeyName: 'gmail_sync_log_household_id_fkey'
            columns: ['household_id']
            isOneToOne: false
            referencedRelation: 'households'
            referencedColumns: ['id']
          },
          {
            foreignKeyName: 'gmail_sync_log_task_id_fkey'
            columns: ['task_id']
            isOneToOne: false
            referencedRelation: 'tasks'
            referencedColumns: ['id']
          },
        ]
      }

      providers: {
        Row: {
          id: string
          household_id: string
          name: string
          domain: string | null
          email_patterns: string[] | null
          category: string | null
          account_ref: string | null
          typical_amount: number | null
          billing_cycle: string | null
        }
        Insert: {
          id?: string
          household_id: string
          name: string
          domain?: string | null
          email_patterns?: string[] | null
          category?: string | null
          account_ref?: string | null
          typical_amount?: number | null
          billing_cycle?: string | null
        }
        Update: {
          id?: string
          household_id?: string
          name?: string
          domain?: string | null
          email_patterns?: string[] | null
          category?: string | null
          account_ref?: string | null
          typical_amount?: number | null
          billing_cycle?: string | null
        }
        Relationships: [
          {
            foreignKeyName: 'providers_household_id_fkey'
            columns: ['household_id']
            isOneToOne: false
            referencedRelation: 'households'
            referencedColumns: ['id']
          },
        ]
      }
    }

    Views: Record<string, never>

    Functions: {
      get_my_household_ids: {
        Args: Record<string, never>
        Returns: string[]
      }
    }

    Enums: Record<string, never>
  }
}

// ---------------------------------------------------------------------------
// Convenience row types
// ---------------------------------------------------------------------------

export type Household = Database['public']['Tables']['households']['Row']
export type HouseholdMember = Database['public']['Tables']['household_members']['Row']
export type Task = Database['public']['Tables']['tasks']['Row']
export type GmailSyncLog = Database['public']['Tables']['gmail_sync_log']['Row']
export type Provider = Database['public']['Tables']['providers']['Row']
