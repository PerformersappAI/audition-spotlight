export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[]

export type Database = {
  // Allows to automatically instantiate createClient with right options
  // instead of createClient<Database, { PostgrestVersion: 'XX' }>(URL, KEY)
  __InternalSupabase: {
    PostgrestVersion: "13.0.5"
  }
  public: {
    Tables: {
      academy_courses: {
        Row: {
          category: string | null
          created_at: string | null
          description: string | null
          duration_hours: number | null
          id: string
          instructor: string | null
          is_featured: boolean | null
          level: string | null
          materials_url: string | null
          order_index: number | null
          price_credits: number | null
          related_tool: string | null
          thumbnail_url: string | null
          title: string
          updated_at: string | null
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          duration_hours?: number | null
          id?: string
          instructor?: string | null
          is_featured?: boolean | null
          level?: string | null
          materials_url?: string | null
          order_index?: number | null
          price_credits?: number | null
          related_tool?: string | null
          thumbnail_url?: string | null
          title: string
          updated_at?: string | null
          video_url?: string | null
        }
        Update: {
          category?: string | null
          created_at?: string | null
          description?: string | null
          duration_hours?: number | null
          id?: string
          instructor?: string | null
          is_featured?: boolean | null
          level?: string | null
          materials_url?: string | null
          order_index?: number | null
          price_credits?: number | null
          related_tool?: string | null
          thumbnail_url?: string | null
          title?: string
          updated_at?: string | null
          video_url?: string | null
        }
        Relationships: []
      }
      api_usage_logs: {
        Row: {
          created_at: string
          estimated_cost_usd: number | null
          function_name: string
          id: string
          latency_ms: number | null
          metadata: NonNullable<Json>
          operation: string | null
          provider: string | null
          status: string | null
          tokens_input: number | null
          tokens_output: number | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          estimated_cost_usd?: number | null
          function_name: string
          id?: string
          latency_ms?: number | null
          metadata?: NonNullable<Json>
          operation?: string | null
          provider?: string | null
          status?: string | null
          tokens_input?: number | null
          tokens_output?: number | null
          user_id?: string | null
        }
        Update: {
          created_at?: string
          estimated_cost_usd?: number | null
          function_name?: string
          id?: string
          latency_ms?: number | null
          metadata?: NonNullable<Json>
          operation?: string | null
          provider?: string | null
          status?: string | null
          tokens_input?: number | null
          tokens_output?: number | null
          user_id?: string | null
        }
        Relationships: []
      }
      applications: {
        Row: {
          applicant_user_id: string
          applied_at: string
          film_festival_id: string | null
          id: string
          notes: string | null
          project_id: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          applicant_user_id: string
          applied_at?: string
          film_festival_id?: string | null
          id?: string
          notes?: string | null
          project_id?: string | null
          status?: string
        }
        Update: {
          applicant_user_id?: string
          applied_at?: string
          film_festival_id?: string | null
          id?: string
          notes?: string | null
          project_id?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "applications_film_festival_id_fkey"
            columns: ["film_festival_id"]
            isOneToOne: false
            referencedRelation: "film_festivals"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_film_festival_id_fkey"
            columns: ["film_festival_id"]
            isOneToOne: false
            referencedRelation: "film_festivals_public"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "applications_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "projects_public"
            referencedColumns: ["id"]
          },
        ]
      }
      audition_notices: {
        Row: {
          additional_credits: string | null
          additional_materials: string | null
          age_range: string | null
          agent_fee_included: boolean | null
          allow_online_demo: boolean | null
          audition_date: string | null
          audition_window: string | null
          callback_dates: string | null
          casting_director: string | null
          character_background: string | null
          compensation_rate: string | null
          compensation_type: string | null
          conflicts: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          director: string | null
          director_cd: string | null
          ethnicity_requirement: string | null
          first_ad: string | null
          gender_preference: string | null
          genre: string | null
          has_intimacy: boolean | null
          has_minors: boolean | null
          has_nudity: boolean | null
          has_violence: boolean | null
          headshot_url: string | null
          id: string
          line_producer: string | null
          location: string
          location_type: string | null
          logline: string | null
          materials_required: string[] | null
          posting_targets: string[] | null
          producer: string | null
          production_company: string | null
          project_name: string
          project_type: string
          rate_of_pay: string
          reel_link: string | null
          resume_url: string | null
          role_description: string
          role_name: string
          safety_details: string | null
          self_tape_deadline: string | null
          shoot_city: string | null
          shoot_country: string | null
          shoot_end_date: string | null
          shoot_start_date: string | null
          slate_link: string | null
          special_instructions: string | null
          status: string
          storyline: string
          submission_deadline: string
          synopsis: string | null
          travel_details: string | null
          travel_lodging: string | null
          union_status: string | null
          updated_at: string
          usage_terms: string | null
          user_id: string
          visibility: string | null
          website: string | null
          work_dates: string | null
          work_location: string | null
          work_type: string
        }
        ComputedFields: never
        Insert: {
          additional_credits?: string | null
          additional_materials?: string | null
          age_range?: string | null
          agent_fee_included?: boolean | null
          allow_online_demo?: boolean | null
          audition_date?: string | null
          audition_window?: string | null
          callback_dates?: string | null
          casting_director?: string | null
          character_background?: string | null
          compensation_rate?: string | null
          compensation_type?: string | null
          conflicts?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          director?: string | null
          director_cd?: string | null
          ethnicity_requirement?: string | null
          first_ad?: string | null
          gender_preference?: string | null
          genre?: string | null
          has_intimacy?: boolean | null
          has_minors?: boolean | null
          has_nudity?: boolean | null
          has_violence?: boolean | null
          headshot_url?: string | null
          id?: string
          line_producer?: string | null
          location: string
          location_type?: string | null
          logline?: string | null
          materials_required?: string[] | null
          posting_targets?: string[] | null
          producer?: string | null
          production_company?: string | null
          project_name: string
          project_type: string
          rate_of_pay: string
          reel_link?: string | null
          resume_url?: string | null
          role_description: string
          role_name: string
          safety_details?: string | null
          self_tape_deadline?: string | null
          shoot_city?: string | null
          shoot_country?: string | null
          shoot_end_date?: string | null
          shoot_start_date?: string | null
          slate_link?: string | null
          special_instructions?: string | null
          status?: string
          storyline: string
          submission_deadline: string
          synopsis?: string | null
          travel_details?: string | null
          travel_lodging?: string | null
          union_status?: string | null
          updated_at?: string
          usage_terms?: string | null
          user_id: string
          visibility?: string | null
          website?: string | null
          work_dates?: string | null
          work_location?: string | null
          work_type: string
        }
        Update: {
          additional_credits?: string | null
          additional_materials?: string | null
          age_range?: string | null
          agent_fee_included?: boolean | null
          allow_online_demo?: boolean | null
          audition_date?: string | null
          audition_window?: string | null
          callback_dates?: string | null
          casting_director?: string | null
          character_background?: string | null
          compensation_rate?: string | null
          compensation_type?: string | null
          conflicts?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          director?: string | null
          director_cd?: string | null
          ethnicity_requirement?: string | null
          first_ad?: string | null
          gender_preference?: string | null
          genre?: string | null
          has_intimacy?: boolean | null
          has_minors?: boolean | null
          has_nudity?: boolean | null
          has_violence?: boolean | null
          headshot_url?: string | null
          id?: string
          line_producer?: string | null
          location?: string
          location_type?: string | null
          logline?: string | null
          materials_required?: string[] | null
          posting_targets?: string[] | null
          producer?: string | null
          production_company?: string | null
          project_name?: string
          project_type?: string
          rate_of_pay?: string
          reel_link?: string | null
          resume_url?: string | null
          role_description?: string
          role_name?: string
          safety_details?: string | null
          self_tape_deadline?: string | null
          shoot_city?: string | null
          shoot_country?: string | null
          shoot_end_date?: string | null
          shoot_start_date?: string | null
          slate_link?: string | null
          special_instructions?: string | null
          status?: string
          storyline?: string
          submission_deadline?: string
          synopsis?: string | null
          travel_details?: string | null
          travel_lodging?: string | null
          union_status?: string | null
          updated_at?: string
          usage_terms?: string | null
          user_id?: string
          visibility?: string | null
          website?: string | null
          work_dates?: string | null
          work_location?: string | null
          work_type?: string
        }
        Relationships: [
          {
            foreignKeyName: "audition_notices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "audition_notices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["user_id"]
          },
        ]
      }
      audition_roles: {
        Row: {
          age_range: string | null
          audition_id: string
          created_at: string
          description: string
          gender_presentation: string | null
          id: string
          open_ethnicity: boolean | null
          rate: string | null
          role_name: string
          role_type: string | null
          sides_link: string | null
          skills: string | null
          updated_at: string
          work_dates: string | null
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          audition_id: string
          created_at?: string
          description: string
          gender_presentation?: string | null
          id?: string
          open_ethnicity?: boolean | null
          rate?: string | null
          role_name: string
          role_type?: string | null
          sides_link?: string | null
          skills?: string | null
          updated_at?: string
          work_dates?: string | null
        }
        Update: {
          age_range?: string | null
          audition_id?: string
          created_at?: string
          description?: string
          gender_presentation?: string | null
          id?: string
          open_ethnicity?: boolean | null
          rate?: string | null
          role_name?: string
          role_type?: string | null
          sides_link?: string | null
          skills?: string | null
          updated_at?: string
          work_dates?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audition_roles_audition_id_fkey"
            columns: ["audition_id"]
            isOneToOne: false
            referencedRelation: "audition_notices"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audition_roles_audition_id_fkey"
            columns: ["audition_id"]
            isOneToOne: false
            referencedRelation: "audition_notices_public"
            referencedColumns: ["id"]
          },
        ]
      }
      blog_posts: {
        Row: {
          author_name: string | null
          body: string
          cover_image: string | null
          created_at: string
          excerpt: string | null
          id: string
          published: boolean
          published_at: string | null
          scheduled_for: string | null
          slug: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          author_name?: string | null
          body: string
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          scheduled_for?: string | null
          slug: string
          title: string
          updated_at?: string
        }
        Update: {
          author_name?: string | null
          body?: string
          cover_image?: string | null
          created_at?: string
          excerpt?: string | null
          id?: string
          published?: boolean
          published_at?: string | null
          scheduled_for?: string | null
          slug?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      breakdown_crew: {
        Row: {
          created_at: string
          crew_secret_hash: string | null
          department: string | null
          id: string
          last_seen_at: string | null
          name: string
          preferred_language: string | null
          project_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          crew_secret_hash?: string | null
          department?: string | null
          id?: string
          last_seen_at?: string | null
          name: string
          preferred_language?: string | null
          project_id: string
        }
        Update: {
          created_at?: string
          crew_secret_hash?: string | null
          department?: string | null
          id?: string
          last_seen_at?: string | null
          name?: string
          preferred_language?: string | null
          project_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "breakdown_crew_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      breakdown_items: {
        Row: {
          added_by_crew_id: string | null
          added_by_name: string | null
          checked: boolean
          checked_at: string | null
          checked_by_name: string | null
          created_at: string
          department: string
          flagged: boolean
          id: string
          original_text: string | null
          project_id: string
          scene_id: string
          sort_order: number
          source: string
          text: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          added_by_crew_id?: string | null
          added_by_name?: string | null
          checked?: boolean
          checked_at?: string | null
          checked_by_name?: string | null
          created_at?: string
          department: string
          flagged?: boolean
          id?: string
          original_text?: string | null
          project_id: string
          scene_id: string
          sort_order?: number
          source?: string
          text: string
          updated_at?: string
        }
        Update: {
          added_by_crew_id?: string | null
          added_by_name?: string | null
          checked?: boolean
          checked_at?: string | null
          checked_by_name?: string | null
          created_at?: string
          department?: string
          flagged?: boolean
          id?: string
          original_text?: string | null
          project_id?: string
          scene_id?: string
          sort_order?: number
          source?: string
          text?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "breakdown_items_added_by_crew_id_fkey"
            columns: ["added_by_crew_id"]
            isOneToOne: false
            referencedRelation: "breakdown_crew"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakdown_items_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakdown_items_scene_id_fkey"
            columns: ["scene_id"]
            isOneToOne: false
            referencedRelation: "breakdown_scenes"
            referencedColumns: ["id"]
          },
        ]
      }
      breakdown_photos: {
        Row: {
          created_at: string
          decided_at: string | null
          decided_by_name: string | null
          external_url: string | null
          feedback: string | null
          id: string
          is_reference: boolean
          item_id: string
          project_id: string
          status: string
          storage_path: string | null
          updated_at: string
          uploaded_by_crew_id: string | null
          uploaded_by_name: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          decided_at?: string | null
          decided_by_name?: string | null
          external_url?: string | null
          feedback?: string | null
          id?: string
          is_reference?: boolean
          item_id: string
          project_id: string
          status?: string
          storage_path?: string | null
          updated_at?: string
          uploaded_by_crew_id?: string | null
          uploaded_by_name?: string | null
        }
        Update: {
          created_at?: string
          decided_at?: string | null
          decided_by_name?: string | null
          external_url?: string | null
          feedback?: string | null
          id?: string
          is_reference?: boolean
          item_id?: string
          project_id?: string
          status?: string
          storage_path?: string | null
          updated_at?: string
          uploaded_by_crew_id?: string | null
          uploaded_by_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "breakdown_photos_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "breakdown_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakdown_photos_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakdown_photos_uploaded_by_crew_id_fkey"
            columns: ["uploaded_by_crew_id"]
            isOneToOne: false
            referencedRelation: "breakdown_crew"
            referencedColumns: ["id"]
          },
        ]
      }
      breakdown_projects: {
        Row: {
          company: string | null
          created_at: string
          default_currency: string
          id: string
          languages: string[]
          notify_expenses: boolean
          owner_id: string
          share_token: string
          sharing_enabled: boolean
          shoot_location: string | null
          start_date: string | null
          status: string
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          company?: string | null
          created_at?: string
          default_currency?: string
          id?: string
          languages?: string[]
          notify_expenses?: boolean
          owner_id: string
          share_token?: string
          sharing_enabled?: boolean
          shoot_location?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Update: {
          company?: string | null
          created_at?: string
          default_currency?: string
          id?: string
          languages?: string[]
          notify_expenses?: boolean
          owner_id?: string
          share_token?: string
          sharing_enabled?: boolean
          shoot_location?: string | null
          start_date?: string | null
          status?: string
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      breakdown_scenes: {
        Row: {
          analyzed_at: string | null
          created_at: string
          id: string
          label: string | null
          project_id: string
          scene_number: string | null
          script_text: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          analyzed_at?: string | null
          created_at?: string
          id?: string
          label?: string | null
          project_id: string
          scene_number?: string | null
          script_text?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          analyzed_at?: string | null
          created_at?: string
          id?: string
          label?: string | null
          project_id?: string
          scene_number?: string | null
          script_text?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "breakdown_scenes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      breakdown_signoffs: {
        Row: {
          by_department: string | null
          by_name: string | null
          created_at: string
          department: string
          id: string
          note: string | null
          project_id: string
          scene_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          by_department?: string | null
          by_name?: string | null
          created_at?: string
          department: string
          id?: string
          note?: string | null
          project_id: string
          scene_id: string
          status: string
          updated_at?: string
        }
        Update: {
          by_department?: string | null
          by_name?: string | null
          created_at?: string
          department?: string
          id?: string
          note?: string | null
          project_id?: string
          scene_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "breakdown_signoffs_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "breakdown_signoffs_scene_id_fkey"
            columns: ["scene_id"]
            isOneToOne: false
            referencedRelation: "breakdown_scenes"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_background: {
        Row: {
          call_sheet_id: string
          call_time: string | null
          description: string
          id: string
          notes: string | null
          quantity: number | null
        }
        ComputedFields: never
        Insert: {
          call_sheet_id: string
          call_time?: string | null
          description: string
          id?: string
          notes?: string | null
          quantity?: number | null
        }
        Update: {
          call_sheet_id?: string
          call_time?: string | null
          description?: string
          id?: string
          notes?: string | null
          quantity?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_background_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_breaks: {
        Row: {
          after_scene_index: number
          break_type: string
          call_sheet_id: string
          created_at: string
          id: string
        }
        ComputedFields: never
        Insert: {
          after_scene_index: number
          break_type: string
          call_sheet_id: string
          created_at?: string
          id?: string
        }
        Update: {
          after_scene_index?: number
          break_type?: string
          call_sheet_id?: string
          created_at?: string
          id?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_breaks_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_cast: {
        Row: {
          actor_name: string
          call_sheet_id: string
          call_time: string | null
          cast_id: string | null
          character_name: string
          costume_time: string | null
          id: string
          makeup_time: string | null
          on_set_time: string | null
          order_index: number | null
          pickup_time: string | null
          set_ready_time: string | null
          special_instructions: string | null
          status: string | null
          swf: string | null
          travel_time: string | null
        }
        ComputedFields: never
        Insert: {
          actor_name: string
          call_sheet_id: string
          call_time?: string | null
          cast_id?: string | null
          character_name: string
          costume_time?: string | null
          id?: string
          makeup_time?: string | null
          on_set_time?: string | null
          order_index?: number | null
          pickup_time?: string | null
          set_ready_time?: string | null
          special_instructions?: string | null
          status?: string | null
          swf?: string | null
          travel_time?: string | null
        }
        Update: {
          actor_name?: string
          call_sheet_id?: string
          call_time?: string | null
          cast_id?: string | null
          character_name?: string
          costume_time?: string | null
          id?: string
          makeup_time?: string | null
          on_set_time?: string | null
          order_index?: number | null
          pickup_time?: string | null
          set_ready_time?: string | null
          special_instructions?: string | null
          status?: string | null
          swf?: string | null
          travel_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_cast_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_crew: {
        Row: {
          call_sheet_id: string
          call_time: string | null
          department: string
          id: string
          name: string
          order_index: number | null
          title: string
        }
        ComputedFields: never
        Insert: {
          call_sheet_id: string
          call_time?: string | null
          department: string
          id?: string
          name: string
          order_index?: number | null
          title: string
        }
        Update: {
          call_sheet_id?: string
          call_time?: string | null
          department?: string
          id?: string
          name?: string
          order_index?: number | null
          title?: string
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_crew_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_requirements: {
        Row: {
          call_sheet_id: string
          created_at: string
          department: string
          id: string
          notes: string | null
          order_index: number | null
        }
        ComputedFields: never
        Insert: {
          call_sheet_id: string
          created_at?: string
          department: string
          id?: string
          notes?: string | null
          order_index?: number | null
        }
        Update: {
          call_sheet_id?: string
          created_at?: string
          department?: string
          id?: string
          notes?: string | null
          order_index?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_requirements_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheet_scenes: {
        Row: {
          call_sheet_id: string
          cast_ids: string[] | null
          day_night: string | null
          id: string
          int_ext: string | null
          location: string | null
          notes: string | null
          order_index: number | null
          pages: string | null
          scene_number: string
          set_description: string
          start_time: string | null
        }
        ComputedFields: never
        Insert: {
          call_sheet_id: string
          cast_ids?: string[] | null
          day_night?: string | null
          id?: string
          int_ext?: string | null
          location?: string | null
          notes?: string | null
          order_index?: number | null
          pages?: string | null
          scene_number: string
          set_description: string
          start_time?: string | null
        }
        Update: {
          call_sheet_id?: string
          cast_ids?: string[] | null
          day_night?: string | null
          id?: string
          int_ext?: string | null
          location?: string | null
          notes?: string | null
          order_index?: number | null
          pages?: string | null
          scene_number?: string
          set_description?: string
          start_time?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "call_sheet_scenes_call_sheet_id_fkey"
            columns: ["call_sheet_id"]
            isOneToOne: false
            referencedRelation: "call_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      call_sheets: {
        Row: {
          associate_director: string | null
          basecamp: string | null
          courtesy_breakfast_time: string | null
          created_at: string
          crew_parking: string | null
          current_schedule: string | null
          current_script: string | null
          dawn_time: string | null
          day_number: string | null
          director: string | null
          executive_producers: string[] | null
          general_crew_call: string | null
          high_temp: string | null
          hospital_address: string | null
          id: string
          line_producer: string | null
          location_address: string | null
          low_temp: string | null
          lunch_time: string | null
          lx_precall_time: string | null
          nearest_hospital: string | null
          producers: string[] | null
          production_company: string
          production_office_address: string | null
          project_name: string
          schedule_color: string | null
          script_color: string | null
          shoot_date: string
          shooting_call: string | null
          shooting_location: string | null
          sunrise_time: string | null
          sunset_time: string | null
          twilight_time: string | null
          unit_base: string | null
          unit_base_address: string | null
          unit_call_time: string | null
          updated_at: string
          upm: string | null
          user_id: string
          weather_description: string | null
          wrap_time: string | null
        }
        ComputedFields: never
        Insert: {
          associate_director?: string | null
          basecamp?: string | null
          courtesy_breakfast_time?: string | null
          created_at?: string
          crew_parking?: string | null
          current_schedule?: string | null
          current_script?: string | null
          dawn_time?: string | null
          day_number?: string | null
          director?: string | null
          executive_producers?: string[] | null
          general_crew_call?: string | null
          high_temp?: string | null
          hospital_address?: string | null
          id?: string
          line_producer?: string | null
          location_address?: string | null
          low_temp?: string | null
          lunch_time?: string | null
          lx_precall_time?: string | null
          nearest_hospital?: string | null
          producers?: string[] | null
          production_company: string
          production_office_address?: string | null
          project_name: string
          schedule_color?: string | null
          script_color?: string | null
          shoot_date: string
          shooting_call?: string | null
          shooting_location?: string | null
          sunrise_time?: string | null
          sunset_time?: string | null
          twilight_time?: string | null
          unit_base?: string | null
          unit_base_address?: string | null
          unit_call_time?: string | null
          updated_at?: string
          upm?: string | null
          user_id: string
          weather_description?: string | null
          wrap_time?: string | null
        }
        Update: {
          associate_director?: string | null
          basecamp?: string | null
          courtesy_breakfast_time?: string | null
          created_at?: string
          crew_parking?: string | null
          current_schedule?: string | null
          current_script?: string | null
          dawn_time?: string | null
          day_number?: string | null
          director?: string | null
          executive_producers?: string[] | null
          general_crew_call?: string | null
          high_temp?: string | null
          hospital_address?: string | null
          id?: string
          line_producer?: string | null
          location_address?: string | null
          low_temp?: string | null
          lunch_time?: string | null
          lx_precall_time?: string | null
          nearest_hospital?: string | null
          producers?: string[] | null
          production_company?: string
          production_office_address?: string | null
          project_name?: string
          schedule_color?: string | null
          script_color?: string | null
          shoot_date?: string
          shooting_call?: string | null
          shooting_location?: string | null
          sunrise_time?: string | null
          sunset_time?: string | null
          twilight_time?: string | null
          unit_base?: string | null
          unit_base_address?: string | null
          unit_call_time?: string | null
          updated_at?: string
          upm?: string | null
          user_id?: string
          weather_description?: string | null
          wrap_time?: string | null
        }
        Relationships: []
      }
      cancellation_feedback: {
        Row: {
          additional_feedback: string | null
          created_at: string
          credits_remaining: number | null
          id: string
          plan_name: string | null
          reason_code: string
          subscription_id: string | null
          user_email: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          additional_feedback?: string | null
          created_at?: string
          credits_remaining?: number | null
          id?: string
          plan_name?: string | null
          reason_code: string
          subscription_id?: string | null
          user_email?: string | null
          user_id: string
        }
        Update: {
          additional_feedback?: string | null
          created_at?: string
          credits_remaining?: number | null
          id?: string
          plan_name?: string | null
          reason_code?: string
          subscription_id?: string | null
          user_email?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "cancellation_feedback_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "user_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      cast_crew_contacts: {
        Row: {
          actor_type: string | null
          character_name: string | null
          confirmation_sent_at: string | null
          created_at: string
          email: string | null
          first_name: string | null
          form_id: string
          id: string
          instagram_handle: string | null
          job_position: string | null
          last_name: string | null
          notes: string | null
          notes_internal: string | null
          other_role: string | null
          owner_user_id: string
          phone: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          actor_type?: string | null
          character_name?: string | null
          confirmation_sent_at?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          form_id: string
          id?: string
          instagram_handle?: string | null
          job_position?: string | null
          last_name?: string | null
          notes?: string | null
          notes_internal?: string | null
          other_role?: string | null
          owner_user_id: string
          phone?: string | null
          updated_at?: string
        }
        Update: {
          actor_type?: string | null
          character_name?: string | null
          confirmation_sent_at?: string | null
          created_at?: string
          email?: string | null
          first_name?: string | null
          form_id?: string
          id?: string
          instagram_handle?: string | null
          job_position?: string | null
          last_name?: string | null
          notes?: string | null
          notes_internal?: string | null
          other_role?: string | null
          owner_user_id?: string
          phone?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cast_crew_contacts_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "cast_crew_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      cast_crew_forms: {
        Row: {
          auto_confirm: boolean
          created_at: string
          id: string
          notify_email: string
          owner_user_id: string
          production_name: string | null
          project_id: string | null
          slug: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auto_confirm?: boolean
          created_at?: string
          id?: string
          notify_email: string
          owner_user_id: string
          production_name?: string | null
          project_id?: string | null
          slug: string
          updated_at?: string
        }
        Update: {
          auto_confirm?: boolean
          created_at?: string
          id?: string
          notify_email?: string
          owner_user_id?: string
          production_name?: string | null
          project_id?: string | null
          slug?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "cast_crew_forms_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      cast_crew_reminders: {
        Row: {
          email: string
          form_id: string
          id: string
          name: string | null
          sent_at: string
          sent_by_user_id: string | null
        }
        ComputedFields: never
        Insert: {
          email: string
          form_id: string
          id?: string
          name?: string | null
          sent_at?: string
          sent_by_user_id?: string | null
        }
        Update: {
          email?: string
          form_id?: string
          id?: string
          name?: string | null
          sent_at?: string
          sent_by_user_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "cast_crew_reminders_form_id_fkey"
            columns: ["form_id"]
            isOneToOne: false
            referencedRelation: "cast_crew_forms"
            referencedColumns: ["id"]
          },
        ]
      }
      course_discussions: {
        Row: {
          content: string
          course_id: string
          created_at: string | null
          id: string
          is_locked: boolean | null
          is_pinned: boolean | null
          title: string
          updated_at: string | null
          user_id: string
          view_count: number | null
        }
        ComputedFields: never
        Insert: {
          content: string
          course_id: string
          created_at?: string | null
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          title: string
          updated_at?: string | null
          user_id: string
          view_count?: number | null
        }
        Update: {
          content?: string
          course_id?: string
          created_at?: string | null
          id?: string
          is_locked?: boolean | null
          is_pinned?: boolean | null
          title?: string
          updated_at?: string | null
          user_id?: string
          view_count?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "course_discussions_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "course_discussions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "course_discussions_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["user_id"]
          },
        ]
      }
      course_quizzes: {
        Row: {
          course_id: string
          created_at: string | null
          description: string | null
          id: string
          is_required_for_certification: boolean | null
          max_attempts: number | null
          order_index: number | null
          passing_score: number
          time_limit_minutes: number | null
          title: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          course_id: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_required_for_certification?: boolean | null
          max_attempts?: number | null
          order_index?: number | null
          passing_score?: number
          time_limit_minutes?: number | null
          title: string
          updated_at?: string | null
        }
        Update: {
          course_id?: string
          created_at?: string | null
          description?: string | null
          id?: string
          is_required_for_certification?: boolean | null
          max_attempts?: number | null
          order_index?: number | null
          passing_score?: number
          time_limit_minutes?: number | null
          title?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "course_quizzes_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      credit_transactions: {
        Row: {
          amount: number
          created_at: string | null
          description: string | null
          id: string
          stripe_payment_id: string | null
          transaction_type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          created_at?: string | null
          description?: string | null
          id?: string
          stripe_payment_id?: string | null
          transaction_type: string
          user_id: string
        }
        Update: {
          amount?: number
          created_at?: string | null
          description?: string | null
          id?: string
          stripe_payment_id?: string | null
          transaction_type?: string
          user_id?: string
        }
        Relationships: []
      }
      discussion_replies: {
        Row: {
          content: string
          created_at: string | null
          discussion_id: string
          id: string
          is_solution: boolean | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          content: string
          created_at?: string | null
          discussion_id: string
          id?: string
          is_solution?: boolean | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          content?: string
          created_at?: string | null
          discussion_id?: string
          id?: string
          is_solution?: boolean | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "discussion_replies_discussion_id_fkey"
            columns: ["discussion_id"]
            isOneToOne: false
            referencedRelation: "course_discussions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "discussion_replies_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "discussion_replies_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["user_id"]
          },
        ]
      }
      film_festivals: {
        Row: {
          acceptance_rate: number | null
          awards: string[] | null
          categories: string[] | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          description: string
          early_deadline: string | null
          end_date: string | null
          entry_fees_range: string | null
          featured: boolean
          festival_tier: string | null
          filmfreeway_url: string | null
          genres: string[] | null
          id: string
          late_deadline: string | null
          location: string
          name: string
          notification_date: string | null
          requirements: string | null
          start_date: string
          status: string
          submission_deadline: string | null
          submission_fee: string | null
          submission_url: string | null
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_rate?: number | null
          awards?: string[] | null
          categories?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          description: string
          early_deadline?: string | null
          end_date?: string | null
          entry_fees_range?: string | null
          featured?: boolean
          festival_tier?: string | null
          filmfreeway_url?: string | null
          genres?: string[] | null
          id?: string
          late_deadline?: string | null
          location: string
          name: string
          notification_date?: string | null
          requirements?: string | null
          start_date: string
          status?: string
          submission_deadline?: string | null
          submission_fee?: string | null
          submission_url?: string | null
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          acceptance_rate?: number | null
          awards?: string[] | null
          categories?: string[] | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          description?: string
          early_deadline?: string | null
          end_date?: string | null
          entry_fees_range?: string | null
          featured?: boolean
          festival_tier?: string | null
          filmfreeway_url?: string | null
          genres?: string[] | null
          id?: string
          late_deadline?: string | null
          location?: string
          name?: string
          notification_date?: string | null
          requirements?: string | null
          start_date?: string
          status?: string
          submission_deadline?: string | null
          submission_fee?: string | null
          submission_url?: string | null
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      homepage_settings: {
        Row: {
          created_at: string | null
          id: string
          setting_key: string
          setting_value: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          setting_key: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Update: {
          created_at?: string | null
          id?: string
          setting_key?: string
          setting_value?: string | null
          updated_at?: string | null
        }
        Relationships: []
      }
      processed_webhook_events: {
        Row: {
          event_id: string
          event_type: string | null
          id: string
          processed_at: string
        }
        ComputedFields: never
        Insert: {
          event_id: string
          event_type?: string | null
          id?: string
          processed_at?: string
        }
        Update: {
          event_id?: string
          event_type?: string | null
          id?: string
          processed_at?: string
        }
        Relationships: []
      }
      production_expenses: {
        Row: {
          amount: number
          bill_to: string | null
          created_at: string
          currency: string
          decided_at: string | null
          decided_by_name: string | null
          department: string
          description: string | null
          expense_date: string
          id: string
          invoice_number: string | null
          item_photo_path: string | null
          kind: string
          line_items: NonNullable<Json>
          linked_item_id: string | null
          notes: string | null
          ocr_raw: string | null
          payment_method: string
          project_id: string
          receipt_path: string | null
          status: string
          status_note: string | null
          submitted_by_crew_id: string | null
          submitted_by_email: string | null
          submitted_by_name: string
          submitted_by_user_id: string | null
          updated_at: string
          vendor: string | null
        }
        ComputedFields: never
        Insert: {
          amount?: number
          bill_to?: string | null
          created_at?: string
          currency?: string
          decided_at?: string | null
          decided_by_name?: string | null
          department: string
          description?: string | null
          expense_date?: string
          id?: string
          invoice_number?: string | null
          item_photo_path?: string | null
          kind: string
          line_items?: NonNullable<Json>
          linked_item_id?: string | null
          notes?: string | null
          ocr_raw?: string | null
          payment_method: string
          project_id: string
          receipt_path?: string | null
          status?: string
          status_note?: string | null
          submitted_by_crew_id?: string | null
          submitted_by_email?: string | null
          submitted_by_name: string
          submitted_by_user_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Update: {
          amount?: number
          bill_to?: string | null
          created_at?: string
          currency?: string
          decided_at?: string | null
          decided_by_name?: string | null
          department?: string
          description?: string | null
          expense_date?: string
          id?: string
          invoice_number?: string | null
          item_photo_path?: string | null
          kind?: string
          line_items?: NonNullable<Json>
          linked_item_id?: string | null
          notes?: string | null
          ocr_raw?: string | null
          payment_method?: string
          project_id?: string
          receipt_path?: string | null
          status?: string
          status_note?: string | null
          submitted_by_crew_id?: string | null
          submitted_by_email?: string | null
          submitted_by_name?: string
          submitted_by_user_id?: string | null
          updated_at?: string
          vendor?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_expenses_linked_item_id_fkey"
            columns: ["linked_item_id"]
            isOneToOne: false
            referencedRelation: "breakdown_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_expenses_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_expenses_submitted_by_crew_id_fkey"
            columns: ["submitted_by_crew_id"]
            isOneToOne: false
            referencedRelation: "breakdown_crew"
            referencedColumns: ["id"]
          },
        ]
      }
      production_messages: {
        Row: {
          created_at: string
          created_by_crew_id: string | null
          created_by_name: string
          created_by_user_id: string | null
          id: string
          project_id: string
          sent_at: string | null
          sent_to: NonNullable<Json>
          source_kind: string
          source_language: string
          source_text: string
          subject: string | null
          translations: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by_crew_id?: string | null
          created_by_name: string
          created_by_user_id?: string | null
          id?: string
          project_id: string
          sent_at?: string | null
          sent_to?: NonNullable<Json>
          source_kind?: string
          source_language: string
          source_text: string
          subject?: string | null
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by_crew_id?: string | null
          created_by_name?: string
          created_by_user_id?: string | null
          id?: string
          project_id?: string
          sent_at?: string | null
          sent_to?: NonNullable<Json>
          source_kind?: string
          source_language?: string
          source_text?: string
          subject?: string | null
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_messages_created_by_crew_id_fkey"
            columns: ["created_by_crew_id"]
            isOneToOne: false
            referencedRelation: "breakdown_crew"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_messages_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
        ]
      }
      production_notes: {
        Row: {
          body: string
          created_at: string
          created_by_crew_id: string | null
          created_by_department: string | null
          created_by_name: string
          created_by_user_id: string | null
          id: string
          pinned: boolean
          priority: string
          project_id: string
          resolved: boolean
          resolved_at: string | null
          resolved_by_name: string | null
          scene_id: string | null
          shoot_day: string | null
          source_language: string | null
          tag: string
          translations: NonNullable<Json>
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          body: string
          created_at?: string
          created_by_crew_id?: string | null
          created_by_department?: string | null
          created_by_name: string
          created_by_user_id?: string | null
          id?: string
          pinned?: boolean
          priority?: string
          project_id: string
          resolved?: boolean
          resolved_at?: string | null
          resolved_by_name?: string | null
          scene_id?: string | null
          shoot_day?: string | null
          source_language?: string | null
          tag: string
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Update: {
          body?: string
          created_at?: string
          created_by_crew_id?: string | null
          created_by_department?: string | null
          created_by_name?: string
          created_by_user_id?: string | null
          id?: string
          pinned?: boolean
          priority?: string
          project_id?: string
          resolved?: boolean
          resolved_at?: string | null
          resolved_by_name?: string | null
          scene_id?: string | null
          shoot_day?: string | null
          source_language?: string | null
          tag?: string
          translations?: NonNullable<Json>
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_notes_created_by_crew_id_fkey"
            columns: ["created_by_crew_id"]
            isOneToOne: false
            referencedRelation: "breakdown_crew"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_notes_project_id_fkey"
            columns: ["project_id"]
            isOneToOne: false
            referencedRelation: "breakdown_projects"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_notes_scene_id_fkey"
            columns: ["scene_id"]
            isOneToOne: false
            referencedRelation: "breakdown_scenes"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          bio: string | null
          company_name: string | null
          created_at: string
          email: string
          first_name: string | null
          id: string
          is_internal: boolean
          last_name: string | null
          location: string | null
          phone: string | null
          role: Database["public"]["Enums"]["user_role"]
          updated_at: string
          user_id: string
          website: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email: string
          first_name?: string | null
          id?: string
          is_internal?: boolean
          last_name?: string | null
          location?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id: string
          website?: string | null
        }
        Update: {
          bio?: string | null
          company_name?: string | null
          created_at?: string
          email?: string
          first_name?: string | null
          id?: string
          is_internal?: boolean
          last_name?: string | null
          location?: string | null
          phone?: string | null
          role?: Database["public"]["Enums"]["user_role"]
          updated_at?: string
          user_id?: string
          website?: string | null
        }
        Relationships: []
      }
      projects: {
        Row: {
          age_range: string | null
          audition_date: string | null
          casting_director: string | null
          compensation: string | null
          contact_email: string | null
          contact_phone: string | null
          created_at: string
          deadline_date: string | null
          description: string
          featured: boolean
          gender_preference: string | null
          id: string
          location: string | null
          production_company: string | null
          project_name: string
          project_type: string
          requirements: string | null
          status: string
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          audition_date?: string | null
          casting_director?: string | null
          compensation?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          deadline_date?: string | null
          description: string
          featured?: boolean
          gender_preference?: string | null
          id?: string
          location?: string | null
          production_company?: string | null
          project_name?: string
          project_type?: string
          requirements?: string | null
          status?: string
          title: string
          updated_at?: string
          user_id: string
        }
        Update: {
          age_range?: string | null
          audition_date?: string | null
          casting_director?: string | null
          compensation?: string | null
          contact_email?: string | null
          contact_phone?: string | null
          created_at?: string
          deadline_date?: string | null
          description?: string
          featured?: boolean
          gender_preference?: string | null
          id?: string
          location?: string | null
          production_company?: string | null
          project_name?: string
          project_type?: string
          requirements?: string | null
          status?: string
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      quiz_questions: {
        Row: {
          correct_answer: string
          created_at: string | null
          explanation: string | null
          id: string
          options: NonNullable<Json>
          order_index: number | null
          points: number | null
          question_text: string
          question_type: string
          quiz_id: string
        }
        ComputedFields: never
        Insert: {
          correct_answer: string
          created_at?: string | null
          explanation?: string | null
          id?: string
          options: NonNullable<Json>
          order_index?: number | null
          points?: number | null
          question_text: string
          question_type?: string
          quiz_id: string
        }
        Update: {
          correct_answer?: string
          created_at?: string | null
          explanation?: string | null
          id?: string
          options?: NonNullable<Json>
          order_index?: number | null
          points?: number | null
          question_text?: string
          question_type?: string
          quiz_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "quiz_questions_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "course_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      script_analyses: {
        Row: {
          analysis_result: Json | null
          character_count: number | null
          confidence_score: number | null
          created_at: string
          genre: string | null
          id: string
          is_validated: boolean | null
          script_text: string
          selected_directors: string[] | null
          tone: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          analysis_result?: Json | null
          character_count?: number | null
          confidence_score?: number | null
          created_at?: string
          genre?: string | null
          id?: string
          is_validated?: boolean | null
          script_text: string
          selected_directors?: string[] | null
          tone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          analysis_result?: Json | null
          character_count?: number | null
          confidence_score?: number | null
          created_at?: string
          genre?: string | null
          id?: string
          is_validated?: boolean | null
          script_text?: string
          selected_directors?: string[] | null
          tone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      storyboard_projects: {
        Row: {
          animatic_url: string | null
          art_style: string | null
          aspect_ratio: string | null
          cast_data: Json | null
          character_count: number | null
          character_definitions: Json | null
          created_at: string
          frame_count: number | null
          genre: string | null
          id: string
          is_complete: boolean | null
          project_title: string | null
          scene_count: number | null
          script_text: string
          shots: Json | null
          storyboard_frames: Json | null
          style_reference_prompt: string | null
          thumbnail_url: string | null
          tone: string | null
          updated_at: string
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          animatic_url?: string | null
          art_style?: string | null
          aspect_ratio?: string | null
          cast_data?: Json | null
          character_count?: number | null
          character_definitions?: Json | null
          created_at?: string
          frame_count?: number | null
          genre?: string | null
          id?: string
          is_complete?: boolean | null
          project_title?: string | null
          scene_count?: number | null
          script_text: string
          shots?: Json | null
          storyboard_frames?: Json | null
          style_reference_prompt?: string | null
          thumbnail_url?: string | null
          tone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Update: {
          animatic_url?: string | null
          art_style?: string | null
          aspect_ratio?: string | null
          cast_data?: Json | null
          character_count?: number | null
          character_definitions?: Json | null
          created_at?: string
          frame_count?: number | null
          genre?: string | null
          id?: string
          is_complete?: boolean | null
          project_title?: string | null
          scene_count?: number | null
          script_text?: string
          shots?: Json | null
          storyboard_frames?: Json | null
          style_reference_prompt?: string | null
          thumbnail_url?: string | null
          tone?: string | null
          updated_at?: string
          user_id?: string | null
        }
        Relationships: []
      }
      subscription_plans: {
        Row: {
          created_at: string
          currency: string
          description: string | null
          features: Json | null
          id: string
          limits: NonNullable<Json>
          name: string
          paypal_plan_id: string | null
          price: number
          stripe_price_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          limits?: NonNullable<Json>
          name: string
          paypal_plan_id?: string | null
          price?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Update: {
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          limits?: NonNullable<Json>
          name?: string
          paypal_plan_id?: string | null
          price?: number
          stripe_price_id?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      table_reads: {
        Row: {
          audio_url: string | null
          character_count: number
          created_at: string
          id: string
          is_public: boolean
          line_count: number
          title: string
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          audio_url?: string | null
          character_count?: number
          created_at?: string
          id?: string
          is_public?: boolean
          line_count?: number
          title?: string
          updated_at?: string
          user_id: string
        }
        Update: {
          audio_url?: string | null
          character_count?: number
          created_at?: string
          id?: string
          is_public?: boolean
          line_count?: number
          title?: string
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      user_certifications: {
        Row: {
          certificate_number: string | null
          certificate_url: string | null
          course_id: string | null
          created_at: string | null
          id: string
          issued_at: string | null
          skills_earned: string[] | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          certificate_number?: string | null
          certificate_url?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string
          issued_at?: string | null
          skills_earned?: string[] | null
          user_id: string
        }
        Update: {
          certificate_number?: string | null
          certificate_url?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string
          issued_at?: string | null
          skills_earned?: string[] | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_certifications_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_course_progress: {
        Row: {
          completed_at: string | null
          course_id: string | null
          created_at: string | null
          id: string
          last_accessed_at: string | null
          notes: string | null
          progress_percentage: number | null
          started_at: string | null
          status: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          completed_at?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          notes?: string | null
          progress_percentage?: number | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          completed_at?: string | null
          course_id?: string | null
          created_at?: string | null
          id?: string
          last_accessed_at?: string | null
          notes?: string | null
          progress_percentage?: number | null
          started_at?: string | null
          status?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_course_progress_course_id_fkey"
            columns: ["course_id"]
            isOneToOne: false
            referencedRelation: "academy_courses"
            referencedColumns: ["id"]
          },
        ]
      }
      user_credits: {
        Row: {
          available_credits: number | null
          created_at: string | null
          id: string
          total_credits: number | null
          updated_at: string | null
          used_credits: number | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          available_credits?: never
          created_at?: string | null
          id?: string
          total_credits?: number | null
          updated_at?: string | null
          used_credits?: number | null
          user_id: string
        }
        Update: {
          available_credits?: never
          created_at?: string | null
          id?: string
          total_credits?: number | null
          updated_at?: string | null
          used_credits?: number | null
          user_id?: string
        }
        Relationships: []
      }
      user_quiz_attempts: {
        Row: {
          answers: NonNullable<Json>
          attempt_number: number
          completed_at: string | null
          created_at: string | null
          id: string
          passed: boolean
          quiz_id: string
          score: number
          time_taken_seconds: number | null
          total_questions: number
          user_id: string
        }
        ComputedFields: never
        Insert: {
          answers: NonNullable<Json>
          attempt_number?: number
          completed_at?: string | null
          created_at?: string | null
          id?: string
          passed: boolean
          quiz_id: string
          score: number
          time_taken_seconds?: number | null
          total_questions: number
          user_id: string
        }
        Update: {
          answers?: NonNullable<Json>
          attempt_number?: number
          completed_at?: string | null
          created_at?: string | null
          id?: string
          passed?: boolean
          quiz_id?: string
          score?: number
          time_taken_seconds?: number | null
          total_questions?: number
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_quiz_attempts_quiz_id_fkey"
            columns: ["quiz_id"]
            isOneToOne: false
            referencedRelation: "course_quizzes"
            referencedColumns: ["id"]
          },
        ]
      }
      user_roles: {
        Row: {
          id: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          id?: string
          role: Database["public"]["Enums"]["app_role"]
          user_id: string
        }
        Update: {
          id?: string
          role?: Database["public"]["Enums"]["app_role"]
          user_id?: string
        }
        Relationships: []
      }
      user_subscriptions: {
        Row: {
          cancel_at_period_end: boolean | null
          created_at: string | null
          current_period_end: string | null
          current_period_start: string | null
          id: string
          is_trial: boolean | null
          next_billing_date: string | null
          plan_id: string | null
          plan_type: string
          purchased_at: string | null
          signup_source: string | null
          status: string
          stripe_customer_id: string | null
          stripe_subscription_id: string | null
          subscription_started_at: string | null
          trial_ends_at: string | null
          trial_started_at: string | null
          updated_at: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          is_trial?: boolean | null
          next_billing_date?: string | null
          plan_id?: string | null
          plan_type: string
          purchased_at?: string | null
          signup_source?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_started_at?: string | null
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string | null
          user_id: string
        }
        Update: {
          cancel_at_period_end?: boolean | null
          created_at?: string | null
          current_period_end?: string | null
          current_period_start?: string | null
          id?: string
          is_trial?: boolean | null
          next_billing_date?: string | null
          plan_id?: string | null
          plan_type?: string
          purchased_at?: string | null
          signup_source?: string | null
          status?: string
          stripe_customer_id?: string | null
          stripe_subscription_id?: string | null
          subscription_started_at?: string | null
          trial_ends_at?: string | null
          trial_started_at?: string | null
          updated_at?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "user_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      user_usage: {
        Row: {
          ai_messages_used: number
          created_at: string
          credit_calculation_version: number | null
          credits_remaining: number
          credits_total: number
          detailed_usage_log: Json | null
          id: string
          script_analyses_used: number
          subscription_id: string
          updated_at: string
          user_id: string
          video_verifications_used: number
        }
        ComputedFields: never
        Insert: {
          ai_messages_used?: number
          created_at?: string
          credit_calculation_version?: number | null
          credits_remaining?: number
          credits_total?: number
          detailed_usage_log?: Json | null
          id?: string
          script_analyses_used?: number
          subscription_id: string
          updated_at?: string
          user_id: string
          video_verifications_used?: number
        }
        Update: {
          ai_messages_used?: number
          created_at?: string
          credit_calculation_version?: number | null
          credits_remaining?: number
          credits_total?: number
          detailed_usage_log?: Json | null
          id?: string
          script_analyses_used?: number
          subscription_id?: string
          updated_at?: string
          user_id?: string
          video_verifications_used?: number
        }
        Relationships: [
          {
            foreignKeyName: "user_usage_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "user_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      audition_notices_public: {
        Row: {
          additional_credits: string | null
          additional_materials: string | null
          age_range: string | null
          agent_fee_included: boolean | null
          allow_online_demo: boolean | null
          audition_date: string | null
          audition_window: string | null
          callback_dates: string | null
          casting_director: string | null
          character_background: string | null
          compensation_rate: string | null
          compensation_type: string | null
          conflicts: string | null
          created_at: string | null
          director: string | null
          director_cd: string | null
          ethnicity_requirement: string | null
          first_ad: string | null
          gender_preference: string | null
          genre: string | null
          has_intimacy: boolean | null
          has_minors: boolean | null
          has_nudity: boolean | null
          has_violence: boolean | null
          headshot_url: string | null
          id: string | null
          line_producer: string | null
          location: string | null
          location_type: string | null
          logline: string | null
          materials_required: string[] | null
          posting_targets: string[] | null
          producer: string | null
          production_company: string | null
          project_name: string | null
          project_type: string | null
          rate_of_pay: string | null
          reel_link: string | null
          resume_url: string | null
          role_description: string | null
          role_name: string | null
          safety_details: string | null
          self_tape_deadline: string | null
          shoot_city: string | null
          shoot_country: string | null
          shoot_end_date: string | null
          shoot_start_date: string | null
          slate_link: string | null
          special_instructions: string | null
          status: string | null
          storyline: string | null
          submission_deadline: string | null
          synopsis: string | null
          travel_details: string | null
          travel_lodging: string | null
          union_status: string | null
          updated_at: string | null
          usage_terms: string | null
          user_id: string | null
          visibility: string | null
          website: string | null
          work_dates: string | null
          work_location: string | null
          work_type: string | null
        }
        ComputedFields: never
        Insert: {
          additional_credits?: string | null
          additional_materials?: string | null
          age_range?: string | null
          agent_fee_included?: boolean | null
          allow_online_demo?: boolean | null
          audition_date?: string | null
          audition_window?: string | null
          callback_dates?: string | null
          casting_director?: string | null
          character_background?: string | null
          compensation_rate?: string | null
          compensation_type?: string | null
          conflicts?: string | null
          created_at?: string | null
          director?: string | null
          director_cd?: string | null
          ethnicity_requirement?: string | null
          first_ad?: string | null
          gender_preference?: string | null
          genre?: string | null
          has_intimacy?: boolean | null
          has_minors?: boolean | null
          has_nudity?: boolean | null
          has_violence?: boolean | null
          headshot_url?: string | null
          id?: string | null
          line_producer?: string | null
          location?: string | null
          location_type?: string | null
          logline?: string | null
          materials_required?: string[] | null
          posting_targets?: string[] | null
          producer?: string | null
          production_company?: string | null
          project_name?: string | null
          project_type?: string | null
          rate_of_pay?: string | null
          reel_link?: string | null
          resume_url?: string | null
          role_description?: string | null
          role_name?: string | null
          safety_details?: string | null
          self_tape_deadline?: string | null
          shoot_city?: string | null
          shoot_country?: string | null
          shoot_end_date?: string | null
          shoot_start_date?: string | null
          slate_link?: string | null
          special_instructions?: string | null
          status?: string | null
          storyline?: string | null
          submission_deadline?: string | null
          synopsis?: string | null
          travel_details?: string | null
          travel_lodging?: string | null
          union_status?: string | null
          updated_at?: string | null
          usage_terms?: string | null
          user_id?: string | null
          visibility?: string | null
          website?: string | null
          work_dates?: string | null
          work_location?: string | null
          work_type?: string | null
        }
        Update: {
          additional_credits?: string | null
          additional_materials?: string | null
          age_range?: string | null
          agent_fee_included?: boolean | null
          allow_online_demo?: boolean | null
          audition_date?: string | null
          audition_window?: string | null
          callback_dates?: string | null
          casting_director?: string | null
          character_background?: string | null
          compensation_rate?: string | null
          compensation_type?: string | null
          conflicts?: string | null
          created_at?: string | null
          director?: string | null
          director_cd?: string | null
          ethnicity_requirement?: string | null
          first_ad?: string | null
          gender_preference?: string | null
          genre?: string | null
          has_intimacy?: boolean | null
          has_minors?: boolean | null
          has_nudity?: boolean | null
          has_violence?: boolean | null
          headshot_url?: string | null
          id?: string | null
          line_producer?: string | null
          location?: string | null
          location_type?: string | null
          logline?: string | null
          materials_required?: string[] | null
          posting_targets?: string[] | null
          producer?: string | null
          production_company?: string | null
          project_name?: string | null
          project_type?: string | null
          rate_of_pay?: string | null
          reel_link?: string | null
          resume_url?: string | null
          role_description?: string | null
          role_name?: string | null
          safety_details?: string | null
          self_tape_deadline?: string | null
          shoot_city?: string | null
          shoot_country?: string | null
          shoot_end_date?: string | null
          shoot_start_date?: string | null
          slate_link?: string | null
          special_instructions?: string | null
          status?: string | null
          storyline?: string | null
          submission_deadline?: string | null
          synopsis?: string | null
          travel_details?: string | null
          travel_lodging?: string | null
          union_status?: string | null
          updated_at?: string | null
          usage_terms?: string | null
          user_id?: string | null
          visibility?: string | null
          website?: string | null
          work_dates?: string | null
          work_location?: string | null
          work_type?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "audition_notices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["user_id"]
          },
          {
            foreignKeyName: "audition_notices_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles_public"
            referencedColumns: ["user_id"]
          },
        ]
      }
      film_festivals_public: {
        Row: {
          acceptance_rate: number | null
          awards: string[] | null
          categories: string[] | null
          created_at: string | null
          description: string | null
          early_deadline: string | null
          end_date: string | null
          entry_fees_range: string | null
          featured: boolean | null
          festival_tier: string | null
          filmfreeway_url: string | null
          genres: string[] | null
          id: string | null
          late_deadline: string | null
          location: string | null
          name: string | null
          notification_date: string | null
          requirements: string | null
          start_date: string | null
          status: string | null
          submission_deadline: string | null
          submission_fee: string | null
          submission_url: string | null
          updated_at: string | null
          user_id: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          acceptance_rate?: number | null
          awards?: string[] | null
          categories?: string[] | null
          created_at?: string | null
          description?: string | null
          early_deadline?: string | null
          end_date?: string | null
          entry_fees_range?: string | null
          featured?: boolean | null
          festival_tier?: string | null
          filmfreeway_url?: string | null
          genres?: string[] | null
          id?: string | null
          late_deadline?: string | null
          location?: string | null
          name?: string | null
          notification_date?: string | null
          requirements?: string | null
          start_date?: string | null
          status?: string | null
          submission_deadline?: string | null
          submission_fee?: string | null
          submission_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          website?: string | null
        }
        Update: {
          acceptance_rate?: number | null
          awards?: string[] | null
          categories?: string[] | null
          created_at?: string | null
          description?: string | null
          early_deadline?: string | null
          end_date?: string | null
          entry_fees_range?: string | null
          featured?: boolean | null
          festival_tier?: string | null
          filmfreeway_url?: string | null
          genres?: string[] | null
          id?: string | null
          late_deadline?: string | null
          location?: string | null
          name?: string | null
          notification_date?: string | null
          requirements?: string | null
          start_date?: string | null
          status?: string | null
          submission_deadline?: string | null
          submission_fee?: string | null
          submission_url?: string | null
          updated_at?: string | null
          user_id?: string | null
          website?: string | null
        }
        Relationships: []
      }
      profiles_public: {
        Row: {
          bio: string | null
          created_at: string | null
          first_name: string | null
          id: string | null
          last_name: string | null
          location: string | null
          user_id: string | null
          website: string | null
        }
        ComputedFields: never
        Insert: {
          bio?: string | null
          created_at?: string | null
          first_name?: string | null
          id?: string | null
          last_name?: string | null
          location?: string | null
          user_id?: string | null
          website?: string | null
        }
        Update: {
          bio?: string | null
          created_at?: string | null
          first_name?: string | null
          id?: string | null
          last_name?: string | null
          location?: string | null
          user_id?: string | null
          website?: string | null
        }
        Relationships: []
      }
      projects_public: {
        Row: {
          age_range: string | null
          audition_date: string | null
          casting_director: string | null
          compensation: string | null
          created_at: string | null
          deadline_date: string | null
          description: string | null
          featured: boolean | null
          gender_preference: string | null
          id: string | null
          location: string | null
          production_company: string | null
          project_name: string | null
          project_type: string | null
          requirements: string | null
          status: string | null
          title: string | null
          updated_at: string | null
          user_id: string | null
        }
        ComputedFields: never
        Insert: {
          age_range?: string | null
          audition_date?: string | null
          casting_director?: string | null
          compensation?: string | null
          created_at?: string | null
          deadline_date?: string | null
          description?: string | null
          featured?: boolean | null
          gender_preference?: string | null
          id?: string | null
          location?: string | null
          production_company?: string | null
          project_name?: string | null
          project_type?: string | null
          requirements?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Update: {
          age_range?: string | null
          audition_date?: string | null
          casting_director?: string | null
          compensation?: string | null
          created_at?: string | null
          deadline_date?: string | null
          description?: string | null
          featured?: boolean | null
          gender_preference?: string | null
          id?: string | null
          location?: string | null
          production_company?: string | null
          project_name?: string | null
          project_type?: string | null
          requirements?: string | null
          status?: string | null
          title?: string | null
          updated_at?: string | null
          user_id?: string | null
        }
        Relationships: []
      }
    }
    Functions: {
      get_available_credits: { Args: { _user_id: string }; Returns: number }
      get_quiz_questions: {
        Args: { _quiz_id: string }
        Returns: {
          id: string
          options: Json
          order_index: number
          points: number
          question_text: string
          question_type: string
          quiz_id: string
        }[]
      }
      get_user_subscription_status: {
        Args: { _user_id: string }
        Returns: {
          credits: number
          current_period_end: string
          has_active_subscription: boolean
          user_id: string
        }[]
      }
      grant_credits: {
        Args: {
          _amount: number
          _metadata?: Json
          _reason: string
          _user_id: string
        }
        Returns: undefined
      }
      has_role: {
        Args: {
          _role: Database["public"]["Enums"]["app_role"]
          _user_id: string
        }
        Returns: boolean
      }
      increment_discussion_views: {
        Args: { discussion_id: string }
        Returns: undefined
      }
      log_credit_usage: {
        Args: {
          p_credit_cost: number
          p_feature_type: string
          p_metadata?: Json
          p_subscription_id: string
          p_user_id: string
        }
        Returns: undefined
      }
      owns_breakdown_project: {
        Args: { _project_id: string }
        Returns: boolean
      }
      publish_due_blog_posts: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      refresh_plan_credits: {
        Args: { _amount: number; _reason: string; _user_id: string }
        Returns: undefined
      }
      spend_credits: {
        Args: {
          _cost: number
          _feature: string
          _metadata?: Json
          _user_id: string
        }
        Returns: {
          available_credits: number
          success: boolean
        }[]
      }
      submit_quiz_attempt: {
        Args: { _answers: Json; _quiz_id: string; _time_taken_seconds: number }
        Returns: Json
      }
    }
    Enums: {
      app_role: "admin" | "moderator" | "user"
      user_role: "filmmaker" | "film_festival" | "admin"
    }
    CompositeTypes: {
      [_ in never]: never
    }
  }
}

type DatabaseWithoutInternals = Omit<Database, "__InternalSupabase">

type DefaultSchema = DatabaseWithoutInternals[Extract<keyof Database, "public">]

export type Tables<
  DefaultSchemaTableNameOrOptions extends
    | keyof (DefaultSchema["Tables"] & DefaultSchema["Views"])
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
        DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? (DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"] &
      DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Views"])[TableName] extends {
      Row: infer R
    }
    ? R
    : never
  : DefaultSchemaTableNameOrOptions extends keyof (DefaultSchema["Tables"] &
        DefaultSchema["Views"])
    ? (DefaultSchema["Tables"] &
        DefaultSchema["Views"])[DefaultSchemaTableNameOrOptions] extends {
        Row: infer R
      }
      ? R
      : never
    : never

export type TablesInsert<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Insert: infer I
    }
    ? I
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Insert: infer I
      }
      ? I
      : never
    : never

export type TablesUpdate<
  DefaultSchemaTableNameOrOptions extends
    | keyof DefaultSchema["Tables"]
    | { schema: keyof DatabaseWithoutInternals },
  TableName extends (DefaultSchemaTableNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"]
    : never) = never,
> = DefaultSchemaTableNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaTableNameOrOptions["schema"]]["Tables"][TableName] extends {
      Update: infer U
    }
    ? U
    : never
  : DefaultSchemaTableNameOrOptions extends keyof DefaultSchema["Tables"]
    ? DefaultSchema["Tables"][DefaultSchemaTableNameOrOptions] extends {
        Update: infer U
      }
      ? U
      : never
    : never

export type Enums<
  DefaultSchemaEnumNameOrOptions extends
    | keyof DefaultSchema["Enums"]
    | { schema: keyof DatabaseWithoutInternals },
  EnumName extends (DefaultSchemaEnumNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"]
    : never) = never,
> = DefaultSchemaEnumNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[DefaultSchemaEnumNameOrOptions["schema"]]["Enums"][EnumName]
  : DefaultSchemaEnumNameOrOptions extends keyof DefaultSchema["Enums"]
    ? DefaultSchema["Enums"][DefaultSchemaEnumNameOrOptions]
    : never

export type CompositeTypes<
  PublicCompositeTypeNameOrOptions extends
    | keyof DefaultSchema["CompositeTypes"]
    | { schema: keyof DatabaseWithoutInternals },
  CompositeTypeName extends (PublicCompositeTypeNameOrOptions extends {
    schema: keyof DatabaseWithoutInternals
  }
    ? keyof DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"]
    : never) = never,
> = PublicCompositeTypeNameOrOptions extends {
  schema: keyof DatabaseWithoutInternals
}
  ? DatabaseWithoutInternals[PublicCompositeTypeNameOrOptions["schema"]]["CompositeTypes"][CompositeTypeName]
  : PublicCompositeTypeNameOrOptions extends keyof DefaultSchema["CompositeTypes"]
    ? DefaultSchema["CompositeTypes"][PublicCompositeTypeNameOrOptions]
    : never

export const Constants = {
  public: {
    Enums: {
      app_role: ["admin", "moderator", "user"],
      user_role: ["filmmaker", "film_festival", "admin"],
    },
  },
} as const
