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
    PostgrestVersion: "14.1"
  }
  public: {
    Tables: {
      ad_campaigns: {
        Row: {
          client_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          framework_id: string
          id: string
          name: string
          status: string
          target_date: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          framework_id: string
          id?: string
          name: string
          status?: string
          target_date?: string | null
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          framework_id?: string
          id?: string
          name?: string
          status?: string
          target_date?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_campaigns_framework_id_fkey"
            columns: ["framework_id"]
            isOneToOne: false
            referencedRelation: "ad_frameworks"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_framework_dimensions: {
        Row: {
          color: string | null
          created_at: string
          description: string | null
          dimension_type: string
          framework_id: string
          id: string
          label: string
          metadata: NonNullable<Json>
          position: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          color?: string | null
          created_at?: string
          description?: string | null
          dimension_type: string
          framework_id: string
          id?: string
          label: string
          metadata?: NonNullable<Json>
          position?: number
          updated_at?: string
        }
        Update: {
          color?: string | null
          created_at?: string
          description?: string | null
          dimension_type?: string
          framework_id?: string
          id?: string
          label?: string
          metadata?: NonNullable<Json>
          position?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_framework_dimensions_framework_id_fkey"
            columns: ["framework_id"]
            isOneToOne: false
            referencedRelation: "ad_frameworks"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_framework_references: {
        Row: {
          created_at: string
          created_by: string | null
          embed_url: string | null
          framework_id: string | null
          id: string
          notes: string | null
          platform: string | null
          position: number
          thumbnail_url: string | null
          title: string | null
          updated_at: string
          url: string
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          embed_url?: string | null
          framework_id?: string | null
          id?: string
          notes?: string | null
          platform?: string | null
          position?: number
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url: string
          variant_id?: string | null
        }
        Update: {
          created_at?: string
          created_by?: string | null
          embed_url?: string | null
          framework_id?: string | null
          id?: string
          notes?: string | null
          platform?: string | null
          position?: number
          thumbnail_url?: string | null
          title?: string | null
          updated_at?: string
          url?: string
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "ad_framework_references_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "ad_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_frameworks: {
        Row: {
          client_id: string | null
          created_at: string
          created_by: string | null
          description: string | null
          id: string
          name: string
          template_kind: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name: string
          template_kind?: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          created_by?: string | null
          description?: string | null
          id?: string
          name?: string
          template_kind?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_frameworks_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      ad_variants: {
        Row: {
          angle_id: string | null
          assets: NonNullable<Json>
          assigned_to: string | null
          awareness_level_id: string | null
          campaign_id: string
          copy: string | null
          core_message_id: string | null
          created_at: string
          creative_type: string | null
          cta: string | null
          due_date: string | null
          format_id: string | null
          hook_id: string | null
          hook_text: string | null
          id: string
          notes: string | null
          phase_id: string | null
          position: number
          script: string | null
          slides: NonNullable<Json>
          status: string
          title: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          angle_id?: string | null
          assets?: NonNullable<Json>
          assigned_to?: string | null
          awareness_level_id?: string | null
          campaign_id: string
          copy?: string | null
          core_message_id?: string | null
          created_at?: string
          creative_type?: string | null
          cta?: string | null
          due_date?: string | null
          format_id?: string | null
          hook_id?: string | null
          hook_text?: string | null
          id?: string
          notes?: string | null
          phase_id?: string | null
          position?: number
          script?: string | null
          slides?: NonNullable<Json>
          status?: string
          title?: string | null
          updated_at?: string
        }
        Update: {
          angle_id?: string | null
          assets?: NonNullable<Json>
          assigned_to?: string | null
          awareness_level_id?: string | null
          campaign_id?: string
          copy?: string | null
          core_message_id?: string | null
          created_at?: string
          creative_type?: string | null
          cta?: string | null
          due_date?: string | null
          format_id?: string | null
          hook_id?: string | null
          hook_text?: string | null
          id?: string
          notes?: string | null
          phase_id?: string | null
          position?: number
          script?: string | null
          slides?: NonNullable<Json>
          status?: string
          title?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "ad_variants_angle_id_fkey"
            columns: ["angle_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_awareness_level_id_fkey"
            columns: ["awareness_level_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_core_message_id_fkey"
            columns: ["core_message_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_format_id_fkey"
            columns: ["format_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_hook_id_fkey"
            columns: ["hook_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "ad_variants_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_billing_accounts: {
        Row: {
          contact_email: string | null
          created_at: string
          id: string
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_email?: string | null
          created_at?: string
          id?: string
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          contact_email?: string | null
          created_at?: string
          id?: string
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      agency_billing_profiles: {
        Row: {
          billing_address: string | null
          billing_email: string | null
          billing_name: string | null
          billing_phone: string | null
          billing_tax_id: string | null
          created_at: string
          id: string
          is_default: boolean
          label: string
          payment_client_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_address?: string | null
          billing_email?: string | null
          billing_name?: string | null
          billing_phone?: string | null
          billing_tax_id?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          payment_client_id: string
          updated_at?: string
        }
        Update: {
          billing_address?: string | null
          billing_email?: string | null
          billing_name?: string | null
          billing_phone?: string | null
          billing_tax_id?: string | null
          created_at?: string
          id?: string
          is_default?: boolean
          label?: string
          payment_client_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_billing_profiles_payment_client_id_fkey"
            columns: ["payment_client_id"]
            isOneToOne: false
            referencedRelation: "agency_payment_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_collections: {
        Row: {
          amount: number
          client_id: string | null
          collection_type: string
          commission_amount: number | null
          commission_paid_amount: number | null
          commission_paid_at: string | null
          commission_paid_notes: string | null
          commission_rate: number | null
          contract_id: string | null
          created_at: string
          created_by: string | null
          currency: string
          customer_name: string
          due_date: string
          id: string
          notes: string | null
          paid_amount: number | null
          paid_at: string | null
          seller_name: string | null
          service_month: number | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_id?: string | null
          collection_type?: string
          commission_amount?: number | null
          commission_paid_amount?: number | null
          commission_paid_at?: string | null
          commission_paid_notes?: string | null
          commission_rate?: number | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_name: string
          due_date: string
          id?: string
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          seller_name?: string | null
          service_month?: number | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string | null
          collection_type?: string
          commission_amount?: number | null
          commission_paid_amount?: number | null
          commission_paid_at?: string | null
          commission_paid_notes?: string | null
          commission_rate?: number | null
          contract_id?: string | null
          created_at?: string
          created_by?: string | null
          currency?: string
          customer_name?: string
          due_date?: string
          id?: string
          notes?: string | null
          paid_amount?: number | null
          paid_at?: string | null
          seller_name?: string | null
          service_month?: number | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_collections_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_collections_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "agency_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_commission_payouts: {
        Row: {
          created_at: string
          created_by: string | null
          currency: string
          id: string
          notes: string | null
          paid_at: string
          period_end: string
          period_start: string
          seller_name: string
          total_commission: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          notes?: string | null
          paid_at?: string
          period_end: string
          period_start: string
          seller_name: string
          total_commission: number
          updated_at?: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          currency?: string
          id?: string
          notes?: string | null
          paid_at?: string
          period_end?: string
          period_start?: string
          seller_name?: string
          total_commission?: number
          updated_at?: string
        }
        Relationships: []
      }
      agency_contracts: {
        Row: {
          billing_account_id: string | null
          billing_frequency: string
          churn_reason: string | null
          client_id: string | null
          commission_initial_months: number | null
          commission_rate_initial: number | null
          commission_rate_perpetual: number | null
          created_at: string
          crm_lead_id: string | null
          currency: string
          customer_name: string | null
          discontinued_at: string | null
          discontinued_reason: string | null
          end_date: string | null
          id: string
          lead_source: string | null
          lead_source_detail: string | null
          monthly_amount: number
          notes: string | null
          posts_per_month: number
          seller_name: string | null
          services: NonNullable<Json>
          start_date: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_account_id?: string | null
          billing_frequency?: string
          churn_reason?: string | null
          client_id?: string | null
          commission_initial_months?: number | null
          commission_rate_initial?: number | null
          commission_rate_perpetual?: number | null
          created_at?: string
          crm_lead_id?: string | null
          currency?: string
          customer_name?: string | null
          discontinued_at?: string | null
          discontinued_reason?: string | null
          end_date?: string | null
          id?: string
          lead_source?: string | null
          lead_source_detail?: string | null
          monthly_amount?: number
          notes?: string | null
          posts_per_month?: number
          seller_name?: string | null
          services?: NonNullable<Json>
          start_date?: string
          status?: string
          updated_at?: string
        }
        Update: {
          billing_account_id?: string | null
          billing_frequency?: string
          churn_reason?: string | null
          client_id?: string | null
          commission_initial_months?: number | null
          commission_rate_initial?: number | null
          commission_rate_perpetual?: number | null
          created_at?: string
          crm_lead_id?: string | null
          currency?: string
          customer_name?: string | null
          discontinued_at?: string | null
          discontinued_reason?: string | null
          end_date?: string | null
          id?: string
          lead_source?: string | null
          lead_source_detail?: string | null
          monthly_amount?: number
          notes?: string | null
          posts_per_month?: number
          seller_name?: string | null
          services?: NonNullable<Json>
          start_date?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_contracts_billing_account_id_fkey"
            columns: ["billing_account_id"]
            isOneToOne: false
            referencedRelation: "agency_billing_accounts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_contracts_crm_lead_id_fkey"
            columns: ["crm_lead_id"]
            isOneToOne: false
            referencedRelation: "agency_crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_crm_leads: {
        Row: {
          assigned_to: string | null
          created_at: string
          created_by: string | null
          email: string | null
          id: string
          intake: NonNullable<Json>
          lost_at: string | null
          lost_objection: string | null
          lost_reason: string | null
          msg_contact_id: string | null
          name: string
          notes: string | null
          phone: string | null
          sale_amount: number | null
          sale_closed_at: string | null
          sale_currency: string | null
          sale_includes: string | null
          sale_package: string | null
          sale_payment_date: string | null
          sale_payment_method: string | null
          sale_payment_receipts: NonNullable<Json>
          sale_payment_scheme: string | null
          status: Database["public"]["Enums"]["agency_crm_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          intake?: NonNullable<Json>
          lost_at?: string | null
          lost_objection?: string | null
          lost_reason?: string | null
          msg_contact_id?: string | null
          name: string
          notes?: string | null
          phone?: string | null
          sale_amount?: number | null
          sale_closed_at?: string | null
          sale_currency?: string | null
          sale_includes?: string | null
          sale_package?: string | null
          sale_payment_date?: string | null
          sale_payment_method?: string | null
          sale_payment_receipts?: NonNullable<Json>
          sale_payment_scheme?: string | null
          status?: Database["public"]["Enums"]["agency_crm_status"]
          updated_at?: string
        }
        Update: {
          assigned_to?: string | null
          created_at?: string
          created_by?: string | null
          email?: string | null
          id?: string
          intake?: NonNullable<Json>
          lost_at?: string | null
          lost_objection?: string | null
          lost_reason?: string | null
          msg_contact_id?: string | null
          name?: string
          notes?: string | null
          phone?: string | null
          sale_amount?: number | null
          sale_closed_at?: string | null
          sale_currency?: string | null
          sale_includes?: string | null
          sale_package?: string | null
          sale_payment_date?: string | null
          sale_payment_method?: string | null
          sale_payment_receipts?: NonNullable<Json>
          sale_payment_scheme?: string | null
          status?: Database["public"]["Enums"]["agency_crm_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_crm_leads_assigned_to_fkey"
            columns: ["assigned_to"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_crm_leads_msg_contact_id_fkey"
            columns: ["msg_contact_id"]
            isOneToOne: false
            referencedRelation: "msg_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_invoices: {
        Row: {
          client_id: string | null
          created_at: string
          currency: string
          customer_name: string
          id: string
          invoice_date: string
          invoice_external_id: string | null
          invoice_number: string | null
          source: string
          status: string | null
          total: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          created_at?: string
          currency?: string
          customer_name: string
          id?: string
          invoice_date: string
          invoice_external_id?: string | null
          invoice_number?: string | null
          source?: string
          status?: string | null
          total?: number
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          created_at?: string
          currency?: string
          customer_name?: string
          id?: string
          invoice_date?: string
          invoice_external_id?: string | null
          invoice_number?: string | null
          source?: string
          status?: string | null
          total?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_invoices_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_meta_accounts: {
        Row: {
          account_name: string
          client_id: string | null
          created_at: string
          currency: string | null
          id: string
          meta_ad_account_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_name: string
          client_id?: string | null
          created_at?: string
          currency?: string | null
          id?: string
          meta_ad_account_id: string
          updated_at?: string
        }
        Update: {
          account_name?: string
          client_id?: string | null
          created_at?: string
          currency?: string | null
          id?: string
          meta_ad_account_id?: string
          updated_at?: string
        }
        Relationships: []
      }
      agency_meta_connection: {
        Row: {
          access_token: string
          ad_account_id: string | null
          ad_account_name: string | null
          business_id: string | null
          connected_by: string | null
          created_at: string
          id: string
          token_expires_at: string | null
          updated_at: string
          user_meta_id: string | null
          user_name: string | null
        }
        ComputedFields: never
        Insert: {
          access_token: string
          ad_account_id?: string | null
          ad_account_name?: string | null
          business_id?: string | null
          connected_by?: string | null
          created_at?: string
          id?: string
          token_expires_at?: string | null
          updated_at?: string
          user_meta_id?: string | null
          user_name?: string | null
        }
        Update: {
          access_token?: string
          ad_account_id?: string | null
          ad_account_name?: string | null
          business_id?: string | null
          connected_by?: string | null
          created_at?: string
          id?: string
          token_expires_at?: string | null
          updated_at?: string
          user_meta_id?: string | null
          user_name?: string | null
        }
        Relationships: []
      }
      agency_nav_access: {
        Row: {
          hidden_sections: string[]
          updated_at: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          hidden_sections?: string[]
          updated_at?: string
          user_id: string
        }
        Update: {
          hidden_sections?: string[]
          updated_at?: string
          user_id?: string
        }
        Relationships: []
      }
      agency_payment_clients: {
        Row: {
          active: boolean
          anchor_month: string | null
          billing_address: string | null
          billing_email: string | null
          billing_frequency: string
          billing_name: string | null
          billing_phone: string | null
          billing_tax_id: string | null
          client_id: string | null
          created_at: string
          currency: string
          id: string
          invoice_day: number | null
          iva_rate: number
          logo_url: string | null
          monthly_amount: number
          name: string
          notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          anchor_month?: string | null
          billing_address?: string | null
          billing_email?: string | null
          billing_frequency?: string
          billing_name?: string | null
          billing_phone?: string | null
          billing_tax_id?: string | null
          client_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          invoice_day?: number | null
          iva_rate?: number
          logo_url?: string | null
          monthly_amount?: number
          name: string
          notes?: string | null
          updated_at?: string
        }
        Update: {
          active?: boolean
          anchor_month?: string | null
          billing_address?: string | null
          billing_email?: string | null
          billing_frequency?: string
          billing_name?: string | null
          billing_phone?: string | null
          billing_tax_id?: string | null
          client_id?: string | null
          created_at?: string
          currency?: string
          id?: string
          invoice_day?: number | null
          iva_rate?: number
          logo_url?: string | null
          monthly_amount?: number
          name?: string
          notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_payment_clients_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_payment_dates: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          day_of_month: number
          id: string
          label: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_id: string
          created_at?: string
          day_of_month: number
          id?: string
          label?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          day_of_month?: number
          id?: string
          label?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_payment_dates_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "agency_payment_clients"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_payment_records: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          currency: string
          due_date: string
          id: string
          notes: string | null
          paid: boolean
          paid_at: string | null
          payment_method: string | null
          period: string
          schedule_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_id: string
          created_at?: string
          currency?: string
          due_date: string
          id?: string
          notes?: string | null
          paid?: boolean
          paid_at?: string | null
          payment_method?: string | null
          period: string
          schedule_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          currency?: string
          due_date?: string
          id?: string
          notes?: string | null
          paid?: boolean
          paid_at?: string | null
          payment_method?: string | null
          period?: string
          schedule_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_payment_records_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "agency_payment_clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_payment_records_schedule_id_fkey"
            columns: ["schedule_id"]
            isOneToOne: false
            referencedRelation: "agency_payment_dates"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_payment_schedules: {
        Row: {
          amount_per_payment: number
          contract_id: string
          created_at: string
          currency: string
          id: string
          payment_days: number[]
          payments_per_month: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount_per_payment: number
          contract_id: string
          created_at?: string
          currency?: string
          id?: string
          payment_days?: number[]
          payments_per_month?: number
          updated_at?: string
        }
        Update: {
          amount_per_payment?: number
          contract_id?: string
          created_at?: string
          currency?: string
          id?: string
          payment_days?: number[]
          payments_per_month?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "agency_payment_schedules_contract_id_fkey"
            columns: ["contract_id"]
            isOneToOne: false
            referencedRelation: "agency_contracts"
            referencedColumns: ["id"]
          },
        ]
      }
      agency_proposals: {
        Row: {
          amount: number | null
          client_id: string | null
          client_name: string | null
          contact_point: string | null
          created_at: string
          created_by: string | null
          crm_lead_id: string | null
          currency: string | null
          html_content: string
          id: string
          is_published: boolean
          kind: string
          last_viewed_at: string | null
          package_type: string | null
          slug: string
          title: string
          updated_at: string
          view_count: number
        }
        ComputedFields: never
        Insert: {
          amount?: number | null
          client_id?: string | null
          client_name?: string | null
          contact_point?: string | null
          created_at?: string
          created_by?: string | null
          crm_lead_id?: string | null
          currency?: string | null
          html_content?: string
          id?: string
          is_published?: boolean
          kind?: string
          last_viewed_at?: string | null
          package_type?: string | null
          slug: string
          title: string
          updated_at?: string
          view_count?: number
        }
        Update: {
          amount?: number | null
          client_id?: string | null
          client_name?: string | null
          contact_point?: string | null
          created_at?: string
          created_by?: string | null
          crm_lead_id?: string | null
          currency?: string | null
          html_content?: string
          id?: string
          is_published?: boolean
          kind?: string
          last_viewed_at?: string | null
          package_type?: string | null
          slug?: string
          title?: string
          updated_at?: string
          view_count?: number
        }
        Relationships: [
          {
            foreignKeyName: "agency_proposals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "agency_proposals_crm_lead_id_fkey"
            columns: ["crm_lead_id"]
            isOneToOne: false
            referencedRelation: "agency_crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      ai_switches: {
        Row: {
          description: string | null
          enabled: boolean
          feature: string
          label: string
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          description?: string | null
          enabled?: boolean
          feature: string
          label: string
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          description?: string | null
          enabled?: boolean
          feature?: string
          label?: string
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      archived_stories: {
        Row: {
          captured_at: string
          client_id: string
          created_at: string | null
          exits: number | null
          id: string
          impressions: number | null
          media_type: string | null
          media_url: string | null
          permalink: string | null
          persistent_thumbnail_url: string | null
          reach: number | null
          replies: number | null
          scanned_data: Json | null
          story_id: string
          taps_back: number | null
          taps_forward: number | null
          thumbnail_url: string | null
          timestamp: string
        }
        ComputedFields: never
        Insert: {
          captured_at?: string
          client_id: string
          created_at?: string | null
          exits?: number | null
          id?: string
          impressions?: number | null
          media_type?: string | null
          media_url?: string | null
          permalink?: string | null
          persistent_thumbnail_url?: string | null
          reach?: number | null
          replies?: number | null
          scanned_data?: Json | null
          story_id: string
          taps_back?: number | null
          taps_forward?: number | null
          thumbnail_url?: string | null
          timestamp: string
        }
        Update: {
          captured_at?: string
          client_id?: string
          created_at?: string | null
          exits?: number | null
          id?: string
          impressions?: number | null
          media_type?: string | null
          media_url?: string | null
          permalink?: string | null
          persistent_thumbnail_url?: string | null
          reach?: number | null
          replies?: number | null
          scanned_data?: Json | null
          story_id?: string
          taps_back?: number | null
          taps_forward?: number | null
          thumbnail_url?: string | null
          timestamp?: string
        }
        Relationships: [
          {
            foreignKeyName: "archived_stories_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      attendance_records: {
        Row: {
          check_in: string | null
          check_out: string | null
          class_date: string
          client_id: string
          created_at: string
          group_id: string | null
          id: string
          marked_by: string | null
          notes: string | null
          status: string
          student_contact_id: string
        }
        ComputedFields: never
        Insert: {
          check_in?: string | null
          check_out?: string | null
          class_date: string
          client_id: string
          created_at?: string
          group_id?: string | null
          id?: string
          marked_by?: string | null
          notes?: string | null
          status?: string
          student_contact_id: string
        }
        Update: {
          check_in?: string | null
          check_out?: string | null
          class_date?: string
          client_id?: string
          created_at?: string
          group_id?: string | null
          id?: string
          marked_by?: string | null
          notes?: string | null
          status?: string
          student_contact_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "attendance_records_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "class_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "attendance_records_student_contact_id_fkey"
            columns: ["student_contact_id"]
            isOneToOne: false
            referencedRelation: "student_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      audit_logs: {
        Row: {
          action: string
          client_id: string | null
          created_at: string
          details: Json | null
          entity_id: string | null
          entity_name: string | null
          entity_type: string
          id: string
          ip_address: string | null
          user_agent: string | null
          user_id: string
        }
        ComputedFields: never
        Insert: {
          action: string
          client_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_id: string
        }
        Update: {
          action?: string
          client_id?: string | null
          created_at?: string
          details?: Json | null
          entity_id?: string | null
          entity_name?: string | null
          entity_type?: string
          id?: string
          ip_address?: string | null
          user_agent?: string | null
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "audit_logs_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "audit_logs_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      campaign_goals: {
        Row: {
          action_type: string | null
          campaign_id: string
          client_id: string
          created_at: string | null
          goal_type: string
          id: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          action_type?: string | null
          campaign_id: string
          client_id: string
          created_at?: string | null
          goal_type: string
          id?: string
          updated_at?: string | null
        }
        Update: {
          action_type?: string | null
          campaign_id?: string
          client_id?: string
          created_at?: string | null
          goal_type?: string
          id?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "campaign_goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      capi_client_setups: {
        Row: {
          booking_event: string | null
          booking_value: number | null
          calendly_token: string | null
          client_id: string
          close_rate: number | null
          currency: string | null
          default_sale_value: number | null
          meta_token: string | null
          pixel_id: string | null
          qualify_economic_capacity: boolean
          sale_event: string | null
          test_event_code: string | null
          ticket_value: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          booking_event?: string | null
          booking_value?: number | null
          calendly_token?: string | null
          client_id: string
          close_rate?: number | null
          currency?: string | null
          default_sale_value?: number | null
          meta_token?: string | null
          pixel_id?: string | null
          qualify_economic_capacity?: boolean
          sale_event?: string | null
          test_event_code?: string | null
          ticket_value?: number | null
          updated_at?: string
        }
        Update: {
          booking_event?: string | null
          booking_value?: number | null
          calendly_token?: string | null
          client_id?: string
          close_rate?: number | null
          currency?: string | null
          default_sale_value?: number | null
          meta_token?: string | null
          pixel_id?: string | null
          qualify_economic_capacity?: boolean
          sale_event?: string | null
          test_event_code?: string | null
          ticket_value?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "capi_client_setups_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      capi_events: {
        Row: {
          canceled: boolean
          client_id: string
          created_at: string
          currency: string
          error: string | null
          event_id: string
          event_name: string
          event_type_name: string | null
          flow_id: string
          form_answers: Json | null
          id: string
          invitee_email: string | null
          invitee_name: string | null
          invitee_phone: string | null
          kind: string
          meta_response: Json | null
          qualification_answer: string | null
          qualification_status: string | null
          scheduled_at: string | null
          sent_at: string | null
          sold: boolean
          source_uri: string | null
          status: string
          test: boolean
          value: number
        }
        ComputedFields: never
        Insert: {
          canceled?: boolean
          client_id: string
          created_at?: string
          currency?: string
          error?: string | null
          event_id: string
          event_name: string
          event_type_name?: string | null
          flow_id: string
          form_answers?: Json | null
          id?: string
          invitee_email?: string | null
          invitee_name?: string | null
          invitee_phone?: string | null
          kind?: string
          meta_response?: Json | null
          qualification_answer?: string | null
          qualification_status?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sold?: boolean
          source_uri?: string | null
          status?: string
          test?: boolean
          value?: number
        }
        Update: {
          canceled?: boolean
          client_id?: string
          created_at?: string
          currency?: string
          error?: string | null
          event_id?: string
          event_name?: string
          event_type_name?: string | null
          flow_id?: string
          form_answers?: Json | null
          id?: string
          invitee_email?: string | null
          invitee_name?: string | null
          invitee_phone?: string | null
          kind?: string
          meta_response?: Json | null
          qualification_answer?: string | null
          qualification_status?: string | null
          scheduled_at?: string | null
          sent_at?: string | null
          sold?: boolean
          source_uri?: string | null
          status?: string
          test?: boolean
          value?: number
        }
        Relationships: [
          {
            foreignKeyName: "capi_events_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "capi_events_flow_id_fkey"
            columns: ["flow_id"]
            isOneToOne: false
            referencedRelation: "capi_flows"
            referencedColumns: ["id"]
          },
        ]
      }
      capi_flows: {
        Row: {
          active: boolean
          booking_event: string
          booking_value: number
          calendly_account_name: string | null
          calendly_connected: boolean
          calendly_event_types: string[]
          client_id: string
          close_rate: number
          created_at: string
          currency: string
          default_sale_value: number
          id: string
          meta_token_custom: boolean
          name: string
          pixel_id: string | null
          qualify_economic_capacity: boolean
          sale_event: string
          source: string
          test_event_code: string | null
          test_mode: boolean
          ticket_value: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          active?: boolean
          booking_event?: string
          booking_value?: number
          calendly_account_name?: string | null
          calendly_connected?: boolean
          calendly_event_types?: string[]
          client_id: string
          close_rate?: number
          created_at?: string
          currency?: string
          default_sale_value?: number
          id?: string
          meta_token_custom?: boolean
          name?: string
          pixel_id?: string | null
          qualify_economic_capacity?: boolean
          sale_event?: string
          source?: string
          test_event_code?: string | null
          test_mode?: boolean
          ticket_value?: number
          updated_at?: string
        }
        Update: {
          active?: boolean
          booking_event?: string
          booking_value?: number
          calendly_account_name?: string | null
          calendly_connected?: boolean
          calendly_event_types?: string[]
          client_id?: string
          close_rate?: number
          created_at?: string
          currency?: string
          default_sale_value?: number
          id?: string
          meta_token_custom?: boolean
          name?: string
          pixel_id?: string | null
          qualify_economic_capacity?: boolean
          sale_event?: string
          source?: string
          test_event_code?: string | null
          test_mode?: boolean
          ticket_value?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "capi_flows_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      capi_secrets: {
        Row: {
          calendly_signing_key: string | null
          calendly_subscription_uri: string | null
          calendly_token: string | null
          flow_id: string
          meta_token: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          calendly_signing_key?: string | null
          calendly_subscription_uri?: string | null
          calendly_token?: string | null
          flow_id: string
          meta_token?: string | null
          updated_at?: string
        }
        Update: {
          calendly_signing_key?: string | null
          calendly_subscription_uri?: string | null
          calendly_token?: string | null
          flow_id?: string
          meta_token?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "capi_secrets_flow_id_fkey"
            columns: ["flow_id"]
            isOneToOne: true
            referencedRelation: "capi_flows"
            referencedColumns: ["id"]
          },
        ]
      }
      channel_connections: {
        Row: {
          account_label: string | null
          channel: Database["public"]["Enums"]["msg_channel"]
          created_at: string
          diagnostics: NonNullable<Json>
          external_account_id: string | null
          id: string
          last_error: string | null
          last_event_at: string | null
          secret_ref: string | null
          status: Database["public"]["Enums"]["msg_conn_status"]
          token_expires_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          account_label?: string | null
          channel: Database["public"]["Enums"]["msg_channel"]
          created_at?: string
          diagnostics?: NonNullable<Json>
          external_account_id?: string | null
          id?: string
          last_error?: string | null
          last_event_at?: string | null
          secret_ref?: string | null
          status?: Database["public"]["Enums"]["msg_conn_status"]
          token_expires_at?: string | null
          updated_at?: string
        }
        Update: {
          account_label?: string | null
          channel?: Database["public"]["Enums"]["msg_channel"]
          created_at?: string
          diagnostics?: NonNullable<Json>
          external_account_id?: string | null
          id?: string
          last_error?: string | null
          last_event_at?: string | null
          secret_ref?: string | null
          status?: Database["public"]["Enums"]["msg_conn_status"]
          token_expires_at?: string | null
          updated_at?: string
        }
        Relationships: []
      }
      channel_secrets: {
        Row: {
          access_token: string
          channel: Database["public"]["Enums"]["msg_channel"]
          created_at: string
          expires_at: string | null
          external_account_id: string | null
          id: string
          token_type: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          access_token: string
          channel: Database["public"]["Enums"]["msg_channel"]
          created_at?: string
          expires_at?: string | null
          external_account_id?: string | null
          id?: string
          token_type?: string
          updated_at?: string
        }
        Update: {
          access_token?: string
          channel?: Database["public"]["Enums"]["msg_channel"]
          created_at?: string
          expires_at?: string | null
          external_account_id?: string | null
          id?: string
          token_type?: string
          updated_at?: string
        }
        Relationships: []
      }
      class_group_members: {
        Row: {
          enrolled_at: string
          group_id: string
          id: string
          sale_id: string | null
          status: string
          student_contact_id: string
        }
        ComputedFields: never
        Insert: {
          enrolled_at?: string
          group_id: string
          id?: string
          sale_id?: string | null
          status?: string
          student_contact_id: string
        }
        Update: {
          enrolled_at?: string
          group_id?: string
          id?: string
          sale_id?: string | null
          status?: string
          student_contact_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_group_members_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "class_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_group_members_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "message_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_group_members_student_contact_id_fkey"
            columns: ["student_contact_id"]
            isOneToOne: false
            referencedRelation: "student_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      class_groups: {
        Row: {
          age_range_max: number | null
          age_range_min: number | null
          capacity: number
          classroom: string | null
          client_id: string
          created_at: string
          english_level: string | null
          id: string
          name: string
          product_id: string
          schedules: NonNullable<Json>
          status: string
          teacher_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age_range_max?: number | null
          age_range_min?: number | null
          capacity?: number
          classroom?: string | null
          client_id: string
          created_at?: string
          english_level?: string | null
          id?: string
          name: string
          product_id: string
          schedules?: NonNullable<Json>
          status?: string
          teacher_id?: string | null
          updated_at?: string
        }
        Update: {
          age_range_max?: number | null
          age_range_min?: number | null
          capacity?: number
          classroom?: string | null
          client_id?: string
          created_at?: string
          english_level?: string | null
          id?: string
          name?: string
          product_id?: string
          schedules?: NonNullable<Json>
          status?: string
          teacher_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "class_groups_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_groups_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "class_groups_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "client_teachers"
            referencedColumns: ["id"]
          },
        ]
      }
      client_campaign_goals: {
        Row: {
          client_id: string
          created_at: string
          id: string
          max_cost: number | null
          min_roas: number | null
          month: string
          result_type: string
          target: number | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          max_cost?: number | null
          min_roas?: number | null
          month: string
          result_type: string
          target?: number | null
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          max_cost?: number | null
          min_roas?: number | null
          month?: string
          result_type?: string
          target?: number | null
        }
        Relationships: [
          {
            foreignKeyName: "client_campaign_goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_clickup_config: {
        Row: {
          client_id: string
          default_assignee_emails: string[]
          list_id: string | null
          list_name: string | null
          space_id: string | null
          space_name: string | null
          updated_at: string
          workspace_id: string | null
          workspace_name: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          default_assignee_emails?: string[]
          list_id?: string | null
          list_name?: string | null
          space_id?: string | null
          space_name?: string | null
          updated_at?: string
          workspace_id?: string | null
          workspace_name?: string | null
        }
        Update: {
          client_id?: string
          default_assignee_emails?: string[]
          list_id?: string | null
          list_name?: string | null
          space_id?: string | null
          space_name?: string | null
          updated_at?: string
          workspace_id?: string | null
          workspace_name?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "client_clickup_config_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_closers: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_closers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_competitors: {
        Row: {
          client_id: string
          created_at: string | null
          created_by: string | null
          display_name: string | null
          id: string
          notes: string | null
          platform: string
          profile_url: string | null
          updated_at: string | null
          username: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          created_by?: string | null
          display_name?: string | null
          id?: string
          notes?: string | null
          platform: string
          profile_url?: string | null
          updated_at?: string | null
          username: string
        }
        Update: {
          client_id?: string
          created_at?: string | null
          created_by?: string | null
          display_name?: string | null
          id?: string
          notes?: string | null
          platform?: string
          profile_url?: string | null
          updated_at?: string | null
          username?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_competitors_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_dashboard_settings: {
        Row: {
          ad_account_ids: string[]
          business_id: string | null
          client_id: string
          currency: string
          result_overrides: NonNullable<Json>
          show_accounts: boolean
          show_campaigns: boolean
          show_lead_names: boolean
          show_leads: boolean
          updated_at: string
          visible_campaign_ids: string[] | null
        }
        ComputedFields: never
        Insert: {
          ad_account_ids?: string[]
          business_id?: string | null
          client_id: string
          currency?: string
          result_overrides?: NonNullable<Json>
          show_accounts?: boolean
          show_campaigns?: boolean
          show_lead_names?: boolean
          show_leads?: boolean
          updated_at?: string
          visible_campaign_ids?: string[] | null
        }
        Update: {
          ad_account_ids?: string[]
          business_id?: string | null
          client_id?: string
          currency?: string
          result_overrides?: NonNullable<Json>
          show_accounts?: boolean
          show_campaigns?: boolean
          show_lead_names?: boolean
          show_leads?: boolean
          updated_at?: string
          visible_campaign_ids?: string[] | null
        }
        Relationships: [
          {
            foreignKeyName: "client_dashboard_settings_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_dashboard_snapshots: {
        Row: {
          cache_key: string
          client_id: string
          fetched_at: string
          payload: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          cache_key: string
          client_id: string
          fetched_at?: string
          payload: NonNullable<Json>
        }
        Update: {
          cache_key?: string
          client_id?: string
          fetched_at?: string
          payload?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "client_dashboard_snapshots_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_delivery_targets: {
        Row: {
          client_id: string
          content_type: string
          id: string
          monthly_target: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content_type: string
          id?: string
          monthly_target?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          content_type?: string
          id?: string
          monthly_target?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_delivery_targets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_feature_flags: {
        Row: {
          ad_sales_ranking: boolean
          ai_insights: boolean
          ai_report_generator: boolean
          asistencia_section: boolean
          business_setup_section: boolean
          campaigns: boolean
          checklist_items: NonNullable<Json>
          client_id: string
          closure_rate: boolean
          collections: boolean
          competitors: boolean
          contenido_section: boolean
          content_calendar: boolean
          content_grid: boolean
          created_at: string | null
          dashboard: boolean
          email_marketing_section: boolean
          funnel: boolean
          generador_pauta: boolean
          giveaway: boolean
          id: string
          instagram_posts: boolean
          instant_form_leads: boolean
          launch_report: boolean
          lead_source: boolean
          monthly_sales_report: boolean
          pipeline_summary: boolean
          publication_goals: boolean
          reach_chart: boolean
          reportes_section: boolean
          reservations_widget: boolean
          sales_by_brand: boolean
          sales_by_product: boolean
          sales_goal: boolean
          sales_tracking: boolean
          setter_checklist: boolean
          setter_daily: boolean
          setter_tracker: boolean
          social_followers: boolean
          social_performance: boolean
          social_performance_report: boolean
          stories_section: boolean
          story_revenue_tracker: boolean
          story_store: boolean
          updated_at: string | null
          ventas_section: boolean
          video_ideas: boolean
          whatsapp_conversations: boolean
          youtube_videos: boolean
        }
        ComputedFields: never
        Insert: {
          ad_sales_ranking?: boolean
          ai_insights?: boolean
          ai_report_generator?: boolean
          asistencia_section?: boolean
          business_setup_section?: boolean
          campaigns?: boolean
          checklist_items?: NonNullable<Json>
          client_id: string
          closure_rate?: boolean
          collections?: boolean
          competitors?: boolean
          contenido_section?: boolean
          content_calendar?: boolean
          content_grid?: boolean
          created_at?: string | null
          dashboard?: boolean
          email_marketing_section?: boolean
          funnel?: boolean
          generador_pauta?: boolean
          giveaway?: boolean
          id?: string
          instagram_posts?: boolean
          instant_form_leads?: boolean
          launch_report?: boolean
          lead_source?: boolean
          monthly_sales_report?: boolean
          pipeline_summary?: boolean
          publication_goals?: boolean
          reach_chart?: boolean
          reportes_section?: boolean
          reservations_widget?: boolean
          sales_by_brand?: boolean
          sales_by_product?: boolean
          sales_goal?: boolean
          sales_tracking?: boolean
          setter_checklist?: boolean
          setter_daily?: boolean
          setter_tracker?: boolean
          social_followers?: boolean
          social_performance?: boolean
          social_performance_report?: boolean
          stories_section?: boolean
          story_revenue_tracker?: boolean
          story_store?: boolean
          updated_at?: string | null
          ventas_section?: boolean
          video_ideas?: boolean
          whatsapp_conversations?: boolean
          youtube_videos?: boolean
        }
        Update: {
          ad_sales_ranking?: boolean
          ai_insights?: boolean
          ai_report_generator?: boolean
          asistencia_section?: boolean
          business_setup_section?: boolean
          campaigns?: boolean
          checklist_items?: NonNullable<Json>
          client_id?: string
          closure_rate?: boolean
          collections?: boolean
          competitors?: boolean
          contenido_section?: boolean
          content_calendar?: boolean
          content_grid?: boolean
          created_at?: string | null
          dashboard?: boolean
          email_marketing_section?: boolean
          funnel?: boolean
          generador_pauta?: boolean
          giveaway?: boolean
          id?: string
          instagram_posts?: boolean
          instant_form_leads?: boolean
          launch_report?: boolean
          lead_source?: boolean
          monthly_sales_report?: boolean
          pipeline_summary?: boolean
          publication_goals?: boolean
          reach_chart?: boolean
          reportes_section?: boolean
          reservations_widget?: boolean
          sales_by_brand?: boolean
          sales_by_product?: boolean
          sales_goal?: boolean
          sales_tracking?: boolean
          setter_checklist?: boolean
          setter_daily?: boolean
          setter_tracker?: boolean
          social_followers?: boolean
          social_performance?: boolean
          social_performance_report?: boolean
          stories_section?: boolean
          story_revenue_tracker?: boolean
          story_store?: boolean
          updated_at?: string | null
          ventas_section?: boolean
          video_ideas?: boolean
          whatsapp_conversations?: boolean
          youtube_videos?: boolean
        }
        Relationships: [
          {
            foreignKeyName: "client_feature_flags_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_invitations: {
        Row: {
          accepted_at: string | null
          client_id: string
          created_at: string
          email: string
          expires_at: string
          id: string
          invited_by: string
          invitee_name: string | null
          role: Database["public"]["Enums"]["client_role"]
          token: string
        }
        ComputedFields: never
        Insert: {
          accepted_at?: string | null
          client_id: string
          created_at?: string
          email: string
          expires_at?: string
          id?: string
          invited_by: string
          invitee_name?: string | null
          role?: Database["public"]["Enums"]["client_role"]
          token?: string
        }
        Update: {
          accepted_at?: string | null
          client_id?: string
          created_at?: string
          email?: string
          expires_at?: string
          id?: string
          invited_by?: string
          invitee_name?: string | null
          role?: Database["public"]["Enums"]["client_role"]
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_invitations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_product_categories: {
        Row: {
          client_id: string
          color: string
          created_at: string
          id: string
          name: string
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          color?: string
          created_at?: string
          id?: string
          name: string
          sort_order?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          color?: string
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_product_categories_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_product_tags: {
        Row: {
          client_id: string
          color: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          color?: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          color?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_product_tags_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_products: {
        Row: {
          audience: string | null
          available_schedules: Json | null
          brand: string | null
          category: string | null
          class_frequency: Json | null
          client_id: string
          cost: number | null
          created_at: string
          currency: string
          description: string | null
          estimated_duration_min: number | null
          id: string
          is_recurring: boolean | null
          low_stock_threshold: number
          name: string
          photo_url: string | null
          price: number | null
          product_type: string
          stock_quantity: number
          stock_unit: string | null
          tax_applicable: boolean | null
          tax_rate: number | null
          track_stock: boolean
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience?: string | null
          available_schedules?: Json | null
          brand?: string | null
          category?: string | null
          class_frequency?: Json | null
          client_id: string
          cost?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          estimated_duration_min?: number | null
          id?: string
          is_recurring?: boolean | null
          low_stock_threshold?: number
          name: string
          photo_url?: string | null
          price?: number | null
          product_type?: string
          stock_quantity?: number
          stock_unit?: string | null
          tax_applicable?: boolean | null
          tax_rate?: number | null
          track_stock?: boolean
          updated_at?: string
        }
        Update: {
          audience?: string | null
          available_schedules?: Json | null
          brand?: string | null
          category?: string | null
          class_frequency?: Json | null
          client_id?: string
          cost?: number | null
          created_at?: string
          currency?: string
          description?: string | null
          estimated_duration_min?: number | null
          id?: string
          is_recurring?: boolean | null
          low_stock_threshold?: number
          name?: string
          photo_url?: string | null
          price?: number | null
          product_type?: string
          stock_quantity?: number
          stock_unit?: string | null
          tax_applicable?: boolean | null
          tax_rate?: number | null
          track_stock?: boolean
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_products_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_setters: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_setters_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_subscriptions: {
        Row: {
          cancelled_at: string | null
          client_id: string
          created_at: string
          current_period_end: string
          current_period_start: string
          id: string
          payment_provider:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          plan_id: string
          provider_subscription_id: string | null
          status: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancelled_at?: string | null
          client_id: string
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          payment_provider?:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          plan_id: string
          provider_subscription_id?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at?: string | null
          updated_at?: string
        }
        Update: {
          cancelled_at?: string | null
          client_id?: string
          created_at?: string
          current_period_end?: string
          current_period_start?: string
          id?: string
          payment_provider?:
            | Database["public"]["Enums"]["payment_provider"]
            | null
          plan_id?: string
          provider_subscription_id?: string | null
          status?: Database["public"]["Enums"]["subscription_status"]
          trial_ends_at?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_subscriptions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_subscriptions_plan_id_fkey"
            columns: ["plan_id"]
            isOneToOne: false
            referencedRelation: "subscription_plans"
            referencedColumns: ["id"]
          },
        ]
      }
      client_teachers: {
        Row: {
          audience_types: string[] | null
          available_schedules: Json | null
          client_id: string
          created_at: string
          email: string | null
          id: string
          name: string
          phone: string | null
          product_ids: string[] | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          audience_types?: string[] | null
          available_schedules?: Json | null
          client_id: string
          created_at?: string
          email?: string | null
          id?: string
          name: string
          phone?: string | null
          product_ids?: string[] | null
          status?: string
          updated_at?: string
        }
        Update: {
          audience_types?: string[] | null
          available_schedules?: Json | null
          client_id?: string
          created_at?: string
          email?: string | null
          id?: string
          name?: string
          phone?: string | null
          product_ids?: string[] | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_teachers_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      client_team_members: {
        Row: {
          client_id: string
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["client_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["client_role"]
          user_id: string
        }
        Update: {
          client_id?: string
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["client_role"]
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "client_team_members_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "client_team_members_user_id_fkey"
            columns: ["user_id"]
            isOneToOne: false
            referencedRelation: "profiles"
            referencedColumns: ["id"]
          },
        ]
      }
      clients: {
        Row: {
          accent_color: string | null
          ai_context: string | null
          banner_url: string | null
          calendar_history_imported_at: string | null
          created_at: string | null
          default_campaign_goal: string | null
          default_instant_form_seller_id: string | null
          id: string
          industry: string | null
          logo_url: string | null
          name: string
          preferred_region: string | null
          primary_color: string | null
          producciones_hidden: boolean
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          accent_color?: string | null
          ai_context?: string | null
          banner_url?: string | null
          calendar_history_imported_at?: string | null
          created_at?: string | null
          default_campaign_goal?: string | null
          default_instant_form_seller_id?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name: string
          preferred_region?: string | null
          primary_color?: string | null
          producciones_hidden?: boolean
          updated_at?: string | null
        }
        Update: {
          accent_color?: string | null
          ai_context?: string | null
          banner_url?: string | null
          calendar_history_imported_at?: string | null
          created_at?: string | null
          default_campaign_goal?: string | null
          default_instant_form_seller_id?: string | null
          id?: string
          industry?: string | null
          logo_url?: string | null
          name?: string
          preferred_region?: string | null
          primary_color?: string | null
          producciones_hidden?: boolean
          updated_at?: string | null
        }
        Relationships: []
      }
      closer_commissions: {
        Row: {
          base_rate: number
          client_id: string
          closer_manual_id: string | null
          closer_name: string
          closer_user_id: string | null
          created_at: string
          currency: string
          earned_amount: number
          effective_rate: number
          full_payment_bonus: boolean
          id: string
          method_adjustment: number
          notes: string | null
          paid_amount: number
          payment_method: string | null
          sale_id: string
          sale_total: number
          status: string
          total_commission: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          base_rate?: number
          client_id: string
          closer_manual_id?: string | null
          closer_name: string
          closer_user_id?: string | null
          created_at?: string
          currency?: string
          earned_amount?: number
          effective_rate: number
          full_payment_bonus?: boolean
          id?: string
          method_adjustment?: number
          notes?: string | null
          paid_amount?: number
          payment_method?: string | null
          sale_id: string
          sale_total: number
          status?: string
          total_commission: number
          updated_at?: string
        }
        Update: {
          base_rate?: number
          client_id?: string
          closer_manual_id?: string | null
          closer_name?: string
          closer_user_id?: string | null
          created_at?: string
          currency?: string
          earned_amount?: number
          effective_rate?: number
          full_payment_bonus?: boolean
          id?: string
          method_adjustment?: number
          notes?: string | null
          paid_amount?: number
          payment_method?: string | null
          sale_id?: string
          sale_total?: number
          status?: string
          total_commission?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "closer_commissions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "closer_commissions_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "message_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_payout_items: {
        Row: {
          amount_applied: number
          commission_id: string
          created_at: string
          id: string
          payout_id: string
        }
        ComputedFields: never
        Insert: {
          amount_applied: number
          commission_id: string
          created_at?: string
          id?: string
          payout_id: string
        }
        Update: {
          amount_applied?: number
          commission_id?: string
          created_at?: string
          id?: string
          payout_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_payout_items_commission_id_fkey"
            columns: ["commission_id"]
            isOneToOne: false
            referencedRelation: "closer_commissions"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "commission_payout_items_payout_id_fkey"
            columns: ["payout_id"]
            isOneToOne: false
            referencedRelation: "commission_payouts"
            referencedColumns: ["id"]
          },
        ]
      }
      commission_payouts: {
        Row: {
          amount: number
          client_id: string
          closer_manual_id: string | null
          closer_name: string
          closer_user_id: string | null
          created_at: string
          created_by: string
          currency: string
          id: string
          notes: string | null
          paid_at: string
          payment_method: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_id: string
          closer_manual_id?: string | null
          closer_name: string
          closer_user_id?: string | null
          created_at?: string
          created_by: string
          currency?: string
          id?: string
          notes?: string | null
          paid_at?: string
          payment_method?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          closer_manual_id?: string | null
          closer_name?: string
          closer_user_id?: string | null
          created_at?: string
          created_by?: string
          currency?: string
          id?: string
          notes?: string | null
          paid_at?: string
          payment_method?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "commission_payouts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      content_calendar_comments: {
        Row: {
          author_name: string
          author_type: string
          body: string
          created_at: string
          id: string
          item_id: string
          kind: string
          scope: string
        }
        ComputedFields: never
        Insert: {
          author_name: string
          author_type?: string
          body?: string
          created_at?: string
          id?: string
          item_id: string
          kind?: string
          scope?: string
        }
        Update: {
          author_name?: string
          author_type?: string
          body?: string
          created_at?: string
          id?: string
          item_id?: string
          kind?: string
          scope?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_calendar_comments_item_id_fkey"
            columns: ["item_id"]
            isOneToOne: false
            referencedRelation: "content_calendar_items"
            referencedColumns: ["id"]
          },
        ]
      }
      content_calendar_goals: {
        Row: {
          client_id: string
          id: string
          month: string
          target: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          id?: string
          month: string
          target: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          id?: string
          month?: string
          target?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_calendar_goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      content_calendar_items: {
        Row: {
          carousel_urls: string[]
          clickup_approved: boolean
          clickup_list_id: string | null
          clickup_space_id: string | null
          clickup_status: string | null
          clickup_status_color: string | null
          clickup_sync_error: string | null
          clickup_sync_state: string
          clickup_task_id: string | null
          clickup_url: string | null
          client_id: string
          content_type: string | null
          copy: string | null
          cover_status: string
          created_at: string
          explanation: string | null
          id: string
          platform: string | null
          publish_date: string | null
          sheet_id: string | null
          shot_id: string | null
          sort: number
          status: string
          thumbnail_url: string | null
          title: string
          updated_at: string
          video_url: string | null
        }
        ComputedFields: never
        Insert: {
          carousel_urls?: string[]
          clickup_approved?: boolean
          clickup_list_id?: string | null
          clickup_space_id?: string | null
          clickup_status?: string | null
          clickup_status_color?: string | null
          clickup_sync_error?: string | null
          clickup_sync_state?: string
          clickup_task_id?: string | null
          clickup_url?: string | null
          client_id: string
          content_type?: string | null
          copy?: string | null
          cover_status?: string
          created_at?: string
          explanation?: string | null
          id?: string
          platform?: string | null
          publish_date?: string | null
          sheet_id?: string | null
          shot_id?: string | null
          sort?: number
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Update: {
          carousel_urls?: string[]
          clickup_approved?: boolean
          clickup_list_id?: string | null
          clickup_space_id?: string | null
          clickup_status?: string | null
          clickup_status_color?: string | null
          clickup_sync_error?: string | null
          clickup_sync_state?: string
          clickup_task_id?: string | null
          clickup_url?: string | null
          client_id?: string
          content_type?: string | null
          copy?: string | null
          cover_status?: string
          created_at?: string
          explanation?: string | null
          id?: string
          platform?: string | null
          publish_date?: string | null
          sheet_id?: string | null
          shot_id?: string | null
          sort?: number
          status?: string
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
          video_url?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_calendar_items_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_calendar_items_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "production_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_calendar_items_shot_id_fkey"
            columns: ["shot_id"]
            isOneToOne: true
            referencedRelation: "production_sheet_shots"
            referencedColumns: ["id"]
          },
        ]
      }
      content_calendar_shares: {
        Row: {
          client_id: string
          created_at: string
          id: string
          token: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          token?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          token?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_calendar_shares_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: true
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      content_metadata: {
        Row: {
          client_id: string
          created_at: string | null
          first_48h_captured_at: string | null
          first_48h_comments: number | null
          first_48h_likes: number | null
          first_48h_saves: number | null
          first_48h_shares: number | null
          first_48h_views: number | null
          id: string
          model_id: string | null
          post_id: string
          tag_id: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          first_48h_captured_at?: string | null
          first_48h_comments?: number | null
          first_48h_likes?: number | null
          first_48h_saves?: number | null
          first_48h_shares?: number | null
          first_48h_views?: number | null
          id?: string
          model_id?: string | null
          post_id: string
          tag_id?: string | null
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          first_48h_captured_at?: string | null
          first_48h_comments?: number | null
          first_48h_likes?: number | null
          first_48h_saves?: number | null
          first_48h_shares?: number | null
          first_48h_views?: number | null
          id?: string
          model_id?: string | null
          post_id?: string
          tag_id?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_metadata_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_metadata_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "content_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_metadata_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "content_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      content_metadata_models: {
        Row: {
          created_at: string
          id: string
          metadata_id: string
          model_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata_id: string
          model_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata_id?: string
          model_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_metadata_models_metadata_id_fkey"
            columns: ["metadata_id"]
            isOneToOne: false
            referencedRelation: "content_metadata"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_metadata_models_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "content_models"
            referencedColumns: ["id"]
          },
        ]
      }
      content_metadata_tags: {
        Row: {
          created_at: string
          id: string
          metadata_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          metadata_id: string
          tag_id: string
        }
        Update: {
          created_at?: string
          id?: string
          metadata_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_metadata_tags_metadata_id_fkey"
            columns: ["metadata_id"]
            isOneToOne: false
            referencedRelation: "content_metadata"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "content_metadata_tags_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "content_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      content_models: {
        Row: {
          client_id: string
          created_at: string | null
          id: string
          name: string
          notes: string | null
          photo_url: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          id?: string
          name: string
          notes?: string | null
          photo_url?: string | null
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          id?: string
          name?: string
          notes?: string | null
          photo_url?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "content_models_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      content_tags: {
        Row: {
          client_id: string
          color: string | null
          created_at: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          color?: string | null
          created_at?: string | null
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          color?: string | null
          created_at?: string | null
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "content_tags_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      crosspost_links: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          linked_post_id: string
          primary_post_id: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          linked_post_id: string
          primary_post_id: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          linked_post_id?: string
          primary_post_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "crosspost_links_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      customer_contacts: {
        Row: {
          addresses: NonNullable<Json>
          billing_info: Json | null
          client_id: string
          created_at: string
          email: string | null
          full_name: string
          garment_sizes: string[] | null
          id: string
          id_number: string | null
          last_name: string | null
          last_purchase_at: string | null
          notes: string | null
          phone: string | null
          preferred_brands: string[] | null
          total_purchases: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          addresses?: NonNullable<Json>
          billing_info?: Json | null
          client_id: string
          created_at?: string
          email?: string | null
          full_name: string
          garment_sizes?: string[] | null
          id?: string
          id_number?: string | null
          last_name?: string | null
          last_purchase_at?: string | null
          notes?: string | null
          phone?: string | null
          preferred_brands?: string[] | null
          total_purchases?: number | null
          updated_at?: string
        }
        Update: {
          addresses?: NonNullable<Json>
          billing_info?: Json | null
          client_id?: string
          created_at?: string
          email?: string | null
          full_name?: string
          garment_sizes?: string[] | null
          id?: string
          id_number?: string | null
          last_name?: string | null
          last_purchase_at?: string | null
          notes?: string | null
          phone?: string | null
          preferred_brands?: string[] | null
          total_purchases?: number | null
          updated_at?: string
        }
        Relationships: []
      }
      daily_story_tracker: {
        Row: {
          client_id: string
          created_at: string | null
          created_by: string
          currency: string
          daily_revenue: number
          id: string
          notes: string | null
          stories_count: number
          track_date: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          created_by: string
          currency?: string
          daily_revenue?: number
          id?: string
          notes?: string | null
          stories_count?: number
          track_date: string
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          created_by?: string
          currency?: string
          daily_revenue?: number
          id?: string
          notes?: string | null
          stories_count?: number
          track_date?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "daily_story_tracker_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      document_form_responses: {
        Row: {
          answers: NonNullable<Json>
          created_at: string
          html_snapshot: string | null
          id: string
          proposal_id: string
          respondent_email: string | null
          respondent_name: string | null
          slug: string
          updated_at: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: NonNullable<Json>
          created_at?: string
          html_snapshot?: string | null
          id?: string
          proposal_id: string
          respondent_email?: string | null
          respondent_name?: string | null
          slug: string
          updated_at?: string
          user_agent?: string | null
        }
        Update: {
          answers?: NonNullable<Json>
          created_at?: string
          html_snapshot?: string | null
          id?: string
          proposal_id?: string
          respondent_email?: string | null
          respondent_name?: string | null
          slug?: string
          updated_at?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_form_responses_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "agency_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      document_views: {
        Row: {
          browser: string | null
          city: string | null
          country: string | null
          created_at: string
          device: string | null
          duration_seconds: number
          id: string
          ip_hash: string | null
          last_ping_at: string
          proposal_id: string
          referrer: string | null
          session_token: string
          slug: string
          user_agent: string | null
        }
        ComputedFields: never
        Insert: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          duration_seconds?: number
          id?: string
          ip_hash?: string | null
          last_ping_at?: string
          proposal_id: string
          referrer?: string | null
          session_token: string
          slug: string
          user_agent?: string | null
        }
        Update: {
          browser?: string | null
          city?: string | null
          country?: string | null
          created_at?: string
          device?: string | null
          duration_seconds?: number
          id?: string
          ip_hash?: string | null
          last_ping_at?: string
          proposal_id?: string
          referrer?: string | null
          session_token?: string
          slug?: string
          user_agent?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "document_views_proposal_id_fkey"
            columns: ["proposal_id"]
            isOneToOne: false
            referencedRelation: "agency_proposals"
            referencedColumns: ["id"]
          },
        ]
      }
      email_campaigns: {
        Row: {
          client_id: string
          created_at: string | null
          created_by: string | null
          failed_count: number | null
          from_email: string
          from_name: string
          html_content: string
          id: string
          name: string
          opened_count: number
          preview_text: string | null
          recipients_snapshot: Json | null
          scheduled_at: string | null
          scheduled_for: string | null
          sent_at: string | null
          sent_count: number | null
          status: string
          subject: string
          target_tags: string[] | null
          total_recipients: number | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          created_by?: string | null
          failed_count?: number | null
          from_email?: string
          from_name?: string
          html_content?: string
          id?: string
          name: string
          opened_count?: number
          preview_text?: string | null
          recipients_snapshot?: Json | null
          scheduled_at?: string | null
          scheduled_for?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          subject: string
          target_tags?: string[] | null
          total_recipients?: number | null
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          created_by?: string | null
          failed_count?: number | null
          from_email?: string
          from_name?: string
          html_content?: string
          id?: string
          name?: string
          opened_count?: number
          preview_text?: string | null
          recipients_snapshot?: Json | null
          scheduled_at?: string | null
          scheduled_for?: string | null
          sent_at?: string | null
          sent_count?: number | null
          status?: string
          subject?: string
          target_tags?: string[] | null
          total_recipients?: number | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_campaigns_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      email_contacts: {
        Row: {
          client_id: string
          created_at: string | null
          created_by: string | null
          email: string
          full_name: string | null
          id: string
          status: string
          subscribed_at: string | null
          tags: string[] | null
          unsubscribe_reason: string | null
          unsubscribed_at: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string | null
          created_by?: string | null
          email: string
          full_name?: string | null
          id?: string
          status?: string
          subscribed_at?: string | null
          tags?: string[] | null
          unsubscribe_reason?: string | null
          unsubscribed_at?: string | null
          updated_at?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string | null
          created_by?: string | null
          email?: string
          full_name?: string | null
          id?: string
          status?: string
          subscribed_at?: string | null
          tags?: string[] | null
          unsubscribe_reason?: string | null
          unsubscribed_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "email_contacts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_log: {
        Row: {
          created_at: string
          error_message: string | null
          id: string
          message_id: string | null
          metadata: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email: string
          status: string
          template_name: string
        }
        Update: {
          created_at?: string
          error_message?: string | null
          id?: string
          message_id?: string | null
          metadata?: Json | null
          recipient_email?: string
          status?: string
          template_name?: string
        }
        Relationships: []
      }
      email_send_logs: {
        Row: {
          campaign_id: string
          contact_id: string
          created_at: string | null
          error_message: string | null
          id: string
          resend_id: string | null
          sent_at: string | null
          status: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          contact_id: string
          created_at?: string | null
          error_message?: string | null
          id?: string
          resend_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Update: {
          campaign_id?: string
          contact_id?: string
          created_at?: string | null
          error_message?: string | null
          id?: string
          resend_id?: string | null
          sent_at?: string | null
          status?: string
        }
        Relationships: [
          {
            foreignKeyName: "email_send_logs_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "email_send_logs_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "email_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      email_send_state: {
        Row: {
          auth_email_ttl_minutes: number
          batch_size: number
          id: number
          retry_after_until: string | null
          send_delay_ms: number
          transactional_email_ttl_minutes: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Update: {
          auth_email_ttl_minutes?: number
          batch_size?: number
          id?: number
          retry_after_until?: string | null
          send_delay_ms?: number
          transactional_email_ttl_minutes?: number
          updated_at?: string
        }
        Relationships: []
      }
      email_templates: {
        Row: {
          category: string
          created_at: string
          description: string | null
          html_content: string
          id: string
          name: string
          preview_text: string | null
          slug: string
          status: string
          subject: string
          updated_at: string
          variables: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          category?: string
          created_at?: string
          description?: string | null
          html_content?: string
          id?: string
          name: string
          preview_text?: string | null
          slug: string
          status?: string
          subject?: string
          updated_at?: string
          variables?: NonNullable<Json>
        }
        Update: {
          category?: string
          created_at?: string
          description?: string | null
          html_content?: string
          id?: string
          name?: string
          preview_text?: string | null
          slug?: string
          status?: string
          subject?: string
          updated_at?: string
          variables?: NonNullable<Json>
        }
        Relationships: []
      }
      email_unsubscribe_tokens: {
        Row: {
          created_at: string
          email: string
          id: string
          reason: string | null
          token: string
          used_at: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          reason?: string | null
          token: string
          used_at?: string | null
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          reason?: string | null
          token?: string
          used_at?: string | null
        }
        Relationships: []
      }
      external_bot_bridge: {
        Row: {
          enabled: boolean
          id: string
          send_token_sha256: string | null
          signing_secret: string | null
          updated_at: string
          webhook_bearer: string | null
          webhook_url: string | null
        }
        ComputedFields: never
        Insert: {
          enabled?: boolean
          id: string
          send_token_sha256?: string | null
          signing_secret?: string | null
          updated_at?: string
          webhook_bearer?: string | null
          webhook_url?: string | null
        }
        Update: {
          enabled?: boolean
          id?: string
          send_token_sha256?: string | null
          signing_secret?: string | null
          updated_at?: string
          webhook_bearer?: string | null
          webhook_url?: string | null
        }
        Relationships: []
      }
      funnel_leads: {
        Row: {
          answers: Json | null
          business_level: number
          calendly_clicked: boolean
          challenge: string | null
          created_at: string
          email: string
          funnel_id: string | null
          id: string
          industry: string | null
          name: string
          phone: string | null
          revenue_range: string | null
          team_size: string | null
        }
        ComputedFields: never
        Insert: {
          answers?: Json | null
          business_level: number
          calendly_clicked?: boolean
          challenge?: string | null
          created_at?: string
          email: string
          funnel_id?: string | null
          id?: string
          industry?: string | null
          name: string
          phone?: string | null
          revenue_range?: string | null
          team_size?: string | null
        }
        Update: {
          answers?: Json | null
          business_level?: number
          calendly_clicked?: boolean
          challenge?: string | null
          created_at?: string
          email?: string
          funnel_id?: string | null
          id?: string
          industry?: string | null
          name?: string
          phone?: string | null
          revenue_range?: string | null
          team_size?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "funnel_leads_funnel_id_fkey"
            columns: ["funnel_id"]
            isOneToOne: false
            referencedRelation: "funnels"
            referencedColumns: ["id"]
          },
        ]
      }
      funnels: {
        Row: {
          created_at: string
          description: string | null
          id: string
          meta_ad_account_id: string | null
          meta_campaign_id: string | null
          meta_campaign_name: string | null
          name: string
          public_path: string | null
          slug: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          description?: string | null
          id?: string
          meta_ad_account_id?: string | null
          meta_campaign_id?: string | null
          meta_campaign_name?: string | null
          name: string
          public_path?: string | null
          slug: string
          status?: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          description?: string | null
          id?: string
          meta_ad_account_id?: string | null
          meta_campaign_id?: string | null
          meta_campaign_name?: string | null
          name?: string
          public_path?: string | null
          slug?: string
          status?: string
          updated_at?: string
        }
        Relationships: []
      }
      instant_form_lead_sources: {
        Row: {
          client_id: string
          created_at: string
          header_row: number
          id: string
          label: string | null
          last_error: string | null
          last_row_count: number | null
          last_synced_at: string | null
          sheet_name: string
          spreadsheet_id: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          header_row?: number
          id?: string
          label?: string | null
          last_error?: string | null
          last_row_count?: number | null
          last_synced_at?: string | null
          sheet_name?: string
          spreadsheet_id: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          header_row?: number
          id?: string
          label?: string | null
          last_error?: string | null
          last_row_count?: number | null
          last_synced_at?: string | null
          sheet_name?: string
          spreadsheet_id?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instant_form_lead_sources_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      instant_form_lead_status_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          client_id: string
          from_status: string | null
          id: string
          lead_id: string
          to_status: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          client_id: string
          from_status?: string | null
          id?: string
          lead_id: string
          to_status?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          client_id?: string
          from_status?: string | null
          id?: string
          lead_id?: string
          to_status?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "instant_form_lead_status_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instant_form_lead_status_history_lead_id_fkey"
            columns: ["lead_id"]
            isOneToOne: false
            referencedRelation: "instant_form_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      instant_form_leads: {
        Row: {
          ad_id: string | null
          ad_name: string | null
          adset_id: string | null
          adset_name: string | null
          ai_message: string | null
          ai_message_generated_at: string | null
          ai_message_regen_count: number
          assigned_at: string | null
          assigned_seller_id: string | null
          campaign_id: string | null
          campaign_name: string | null
          client_id: string
          created_at: string
          created_time: string | null
          custom_answers: NonNullable<Json>
          customer_contact_id: string | null
          external_id: string
          form_id: string | null
          form_name: string | null
          full_name: string | null
          id: string
          is_organic: boolean | null
          lead_status: string | null
          message_sale_id: string | null
          phone: string | null
          platform: string | null
          raw: NonNullable<Json>
          store_visit_at: string | null
          store_visit_notes: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          ai_message?: string | null
          ai_message_generated_at?: string | null
          ai_message_regen_count?: number
          assigned_at?: string | null
          assigned_seller_id?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          client_id: string
          created_at?: string
          created_time?: string | null
          custom_answers?: NonNullable<Json>
          customer_contact_id?: string | null
          external_id: string
          form_id?: string | null
          form_name?: string | null
          full_name?: string | null
          id?: string
          is_organic?: boolean | null
          lead_status?: string | null
          message_sale_id?: string | null
          phone?: string | null
          platform?: string | null
          raw?: NonNullable<Json>
          store_visit_at?: string | null
          store_visit_notes?: string | null
          updated_at?: string
        }
        Update: {
          ad_id?: string | null
          ad_name?: string | null
          adset_id?: string | null
          adset_name?: string | null
          ai_message?: string | null
          ai_message_generated_at?: string | null
          ai_message_regen_count?: number
          assigned_at?: string | null
          assigned_seller_id?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          client_id?: string
          created_at?: string
          created_time?: string | null
          custom_answers?: NonNullable<Json>
          customer_contact_id?: string | null
          external_id?: string
          form_id?: string | null
          form_name?: string | null
          full_name?: string | null
          id?: string
          is_organic?: boolean | null
          lead_status?: string | null
          message_sale_id?: string | null
          phone?: string | null
          platform?: string | null
          raw?: NonNullable<Json>
          store_visit_at?: string | null
          store_visit_notes?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "instant_form_leads_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instant_form_leads_customer_contact_id_fkey"
            columns: ["customer_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "instant_form_leads_message_sale_id_fkey"
            columns: ["message_sale_id"]
            isOneToOne: false
            referencedRelation: "message_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      launch_daily_reports: {
        Row: {
          campaign_id: string | null
          campaign_name: string | null
          client_id: string
          conversations_snapshot: number | null
          created_at: string
          created_by: string | null
          currency: string | null
          group_signups: number | null
          id: string
          launch_id: string
          manychat_ctr: number | null
          notes: string | null
          report_date: string
          spend_snapshot: number | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id?: string | null
          campaign_name?: string | null
          client_id: string
          conversations_snapshot?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          group_signups?: number | null
          id?: string
          launch_id: string
          manychat_ctr?: number | null
          notes?: string | null
          report_date: string
          spend_snapshot?: number | null
          updated_at?: string
        }
        Update: {
          campaign_id?: string | null
          campaign_name?: string | null
          client_id?: string
          conversations_snapshot?: number | null
          created_at?: string
          created_by?: string | null
          currency?: string | null
          group_signups?: number | null
          id?: string
          launch_id?: string
          manychat_ctr?: number | null
          notes?: string | null
          report_date?: string
          spend_snapshot?: number | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "launch_daily_reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launch_daily_reports_launch_id_fkey"
            columns: ["launch_id"]
            isOneToOne: false
            referencedRelation: "launches"
            referencedColumns: ["id"]
          },
        ]
      }
      launch_phase_tasks: {
        Row: {
          campaign_id: string
          created_at: string
          created_by: string | null
          description: string | null
          done: boolean
          due_date: string | null
          id: string
          phase_id: string
          position: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          campaign_id: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          done?: boolean
          due_date?: string | null
          id?: string
          phase_id: string
          position?: number
          title: string
          updated_at?: string
        }
        Update: {
          campaign_id?: string
          created_at?: string
          created_by?: string | null
          description?: string | null
          done?: boolean
          due_date?: string | null
          id?: string
          phase_id?: string
          position?: number
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "launch_phase_tasks_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "ad_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "launch_phase_tasks_phase_id_fkey"
            columns: ["phase_id"]
            isOneToOne: false
            referencedRelation: "ad_framework_dimensions"
            referencedColumns: ["id"]
          },
        ]
      }
      launches: {
        Row: {
          archived_at: string | null
          campaign_id: string | null
          campaign_name: string | null
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          started_at: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          archived_at?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Update: {
          archived_at?: string | null
          campaign_id?: string | null
          campaign_name?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          started_at?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "launches_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      lead_reservations: {
        Row: {
          client_id: string
          created_at: string
          created_by: string
          currency: string
          customer_email: string | null
          customer_name: string
          customer_phone: string | null
          deposit_amount: number
          expires_at: string
          id: string
          lead_id: string | null
          notes: string | null
          product_id: string | null
          product_name: string | null
          reserved_at: string
          sale_id: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by: string
          currency?: string
          customer_email?: string | null
          customer_name: string
          customer_phone?: string | null
          deposit_amount?: number
          expires_at: string
          id?: string
          lead_id?: string | null
          notes?: string | null
          product_id?: string | null
          product_name?: string | null
          reserved_at?: string
          sale_id?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string
          currency?: string
          customer_email?: string | null
          customer_name?: string
          customer_phone?: string | null
          deposit_amount?: number
          expires_at?: string
          id?: string
          lead_id?: string | null
          notes?: string | null
          product_id?: string | null
          product_name?: string | null
          reserved_at?: string
          sale_id?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "lead_reservations_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      message_sales: {
        Row: {
          ad_campaign_id: string | null
          ad_campaign_name: string | null
          ad_id: string | null
          ad_name: string | null
          amount: number
          assigned_schedule: Json | null
          brand: string | null
          client_id: string
          closer_name: string | null
          created_at: string | null
          created_by: string
          currency: string
          customer_name: string | null
          customer_phone: string | null
          deposit_amount: number | null
          discount_amount: number | null
          discount_reason: string | null
          garment_size: string | null
          group_id: string | null
          id: string
          ig_account: string | null
          installment_amount: number | null
          installments_paid: number | null
          message_platform: string | null
          notes: string | null
          num_installments: number | null
          order_id: string | null
          order_item_id: string | null
          payment_day: number | null
          payment_method: string | null
          payment_schedule_pending: boolean
          payment_scheme_id: string | null
          product: string | null
          reservation_expires_at: string | null
          sale_date: string
          source: string
          status: string
          story_id: string | null
          student_contact_id: string | null
          subtotal: number | null
          tax_amount: number | null
          teacher_id: string | null
          total_sale_amount: number | null
          updated_at: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          ad_campaign_id?: string | null
          ad_campaign_name?: string | null
          ad_id?: string | null
          ad_name?: string | null
          amount: number
          assigned_schedule?: Json | null
          brand?: string | null
          client_id: string
          closer_name?: string | null
          created_at?: string | null
          created_by: string
          currency?: string
          customer_name?: string | null
          customer_phone?: string | null
          deposit_amount?: number | null
          discount_amount?: number | null
          discount_reason?: string | null
          garment_size?: string | null
          group_id?: string | null
          id?: string
          ig_account?: string | null
          installment_amount?: number | null
          installments_paid?: number | null
          message_platform?: string | null
          notes?: string | null
          num_installments?: number | null
          order_id?: string | null
          order_item_id?: string | null
          payment_day?: number | null
          payment_method?: string | null
          payment_schedule_pending?: boolean
          payment_scheme_id?: string | null
          product?: string | null
          reservation_expires_at?: string | null
          sale_date?: string
          source: string
          status?: string
          story_id?: string | null
          student_contact_id?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          teacher_id?: string | null
          total_sale_amount?: number | null
          updated_at?: string | null
          variant_id?: string | null
        }
        Update: {
          ad_campaign_id?: string | null
          ad_campaign_name?: string | null
          ad_id?: string | null
          ad_name?: string | null
          amount?: number
          assigned_schedule?: Json | null
          brand?: string | null
          client_id?: string
          closer_name?: string | null
          created_at?: string | null
          created_by?: string
          currency?: string
          customer_name?: string | null
          customer_phone?: string | null
          deposit_amount?: number | null
          discount_amount?: number | null
          discount_reason?: string | null
          garment_size?: string | null
          group_id?: string | null
          id?: string
          ig_account?: string | null
          installment_amount?: number | null
          installments_paid?: number | null
          message_platform?: string | null
          notes?: string | null
          num_installments?: number | null
          order_id?: string | null
          order_item_id?: string | null
          payment_day?: number | null
          payment_method?: string | null
          payment_schedule_pending?: boolean
          payment_scheme_id?: string | null
          product?: string | null
          reservation_expires_at?: string | null
          sale_date?: string
          source?: string
          status?: string
          story_id?: string | null
          student_contact_id?: string | null
          subtotal?: number | null
          tax_amount?: number | null
          teacher_id?: string | null
          total_sale_amount?: number | null
          updated_at?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "message_sales_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_group_id_fkey"
            columns: ["group_id"]
            isOneToOne: false
            referencedRelation: "class_groups"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_order_item_id_fkey"
            columns: ["order_item_id"]
            isOneToOne: false
            referencedRelation: "order_items"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_payment_scheme_id_fkey"
            columns: ["payment_scheme_id"]
            isOneToOne: false
            referencedRelation: "product_payment_schemes"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_student_contact_id_fkey"
            columns: ["student_contact_id"]
            isOneToOne: false
            referencedRelation: "student_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_teacher_id_fkey"
            columns: ["teacher_id"]
            isOneToOne: false
            referencedRelation: "client_teachers"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "message_sales_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_agent_runs: {
        Row: {
          conversation_id: string | null
          created_at: string
          id: string
          is_simulation: boolean
          knowledge_version: number | null
          latency_ms: number | null
          model: string | null
          outcome: string | null
          proposal: Json | null
          usage: Json | null
          validations: Json | null
        }
        ComputedFields: never
        Insert: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          is_simulation?: boolean
          knowledge_version?: number | null
          latency_ms?: number | null
          model?: string | null
          outcome?: string | null
          proposal?: Json | null
          usage?: Json | null
          validations?: Json | null
        }
        Update: {
          conversation_id?: string | null
          created_at?: string
          id?: string
          is_simulation?: boolean
          knowledge_version?: number | null
          latency_ms?: number | null
          model?: string | null
          outcome?: string | null
          proposal?: Json | null
          usage?: Json | null
          validations?: Json | null
        }
        Relationships: [
          {
            foreignKeyName: "msg_agent_runs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_appointments: {
        Row: {
          contact_id: string | null
          conversation_id: string | null
          created_at: string
          event_name: string | null
          external_uri: string
          host_email: string | null
          host_name: string | null
          id: string
          invitee_email: string | null
          invitee_name: string | null
          match_confidence: string | null
          match_confirmed_at: string | null
          match_confirmed_by: string | null
          match_reason: string | null
          match_source: string | null
          raw_payload: Json | null
          rescheduled_from: string | null
          routing_answers: NonNullable<Json>
          routing_form_uri: string | null
          starts_at: string | null
          status: Database["public"]["Enums"]["msg_appt_status"]
          timezone: string
          tracking: Json | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          event_name?: string | null
          external_uri: string
          host_email?: string | null
          host_name?: string | null
          id?: string
          invitee_email?: string | null
          invitee_name?: string | null
          match_confidence?: string | null
          match_confirmed_at?: string | null
          match_confirmed_by?: string | null
          match_reason?: string | null
          match_source?: string | null
          raw_payload?: Json | null
          rescheduled_from?: string | null
          routing_answers?: NonNullable<Json>
          routing_form_uri?: string | null
          starts_at?: string | null
          status?: Database["public"]["Enums"]["msg_appt_status"]
          timezone?: string
          tracking?: Json | null
          updated_at?: string
        }
        Update: {
          contact_id?: string | null
          conversation_id?: string | null
          created_at?: string
          event_name?: string | null
          external_uri?: string
          host_email?: string | null
          host_name?: string | null
          id?: string
          invitee_email?: string | null
          invitee_name?: string | null
          match_confidence?: string | null
          match_confirmed_at?: string | null
          match_confirmed_by?: string | null
          match_reason?: string | null
          match_source?: string | null
          raw_payload?: Json | null
          rescheduled_from?: string | null
          routing_answers?: NonNullable<Json>
          routing_form_uri?: string | null
          starts_at?: string | null
          status?: Database["public"]["Enums"]["msg_appt_status"]
          timezone?: string
          tracking?: Json | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_appointments_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "msg_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_appointments_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_appointments_rescheduled_from_fkey"
            columns: ["rescheduled_from"]
            isOneToOne: false
            referencedRelation: "msg_appointments"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_contact_identities: {
        Row: {
          channel: Database["public"]["Enums"]["msg_channel"]
          contact_id: string
          created_at: string
          external_id: string
          id: string
          receiving_account_id: string
          username: string | null
        }
        ComputedFields: never
        Insert: {
          channel: Database["public"]["Enums"]["msg_channel"]
          contact_id: string
          created_at?: string
          external_id: string
          id?: string
          receiving_account_id: string
          username?: string | null
        }
        Update: {
          channel?: Database["public"]["Enums"]["msg_channel"]
          contact_id?: string
          created_at?: string
          external_id?: string
          id?: string
          receiving_account_id?: string
          username?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "msg_contact_identities_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "msg_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_contacts: {
        Row: {
          avatar_url: string | null
          business_name: string | null
          consent_evidence: Json | null
          created_at: string
          crm_lead_id: string | null
          display_name: string | null
          do_not_contact: boolean
          email: string | null
          id: string
          intake: NonNullable<Json>
          is_demo: boolean
          notes: string | null
          phone: string | null
          profile_url: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          business_name?: string | null
          consent_evidence?: Json | null
          created_at?: string
          crm_lead_id?: string | null
          display_name?: string | null
          do_not_contact?: boolean
          email?: string | null
          id?: string
          intake?: NonNullable<Json>
          is_demo?: boolean
          notes?: string | null
          phone?: string | null
          profile_url?: string | null
          updated_at?: string
        }
        Update: {
          avatar_url?: string | null
          business_name?: string | null
          consent_evidence?: Json | null
          created_at?: string
          crm_lead_id?: string | null
          display_name?: string | null
          do_not_contact?: boolean
          email?: string | null
          id?: string
          intake?: NonNullable<Json>
          is_demo?: boolean
          notes?: string | null
          phone?: string | null
          profile_url?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_contacts_crm_lead_id_fkey"
            columns: ["crm_lead_id"]
            isOneToOne: false
            referencedRelation: "agency_crm_leads"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_conversations: {
        Row: {
          assignee_id: string | null
          bot_mode: Database["public"]["Enums"]["msg_bot_mode"]
          channel: Database["public"]["Enums"]["msg_channel"]
          contact_id: string
          context_summary: string | null
          context_summary_at: string | null
          created_at: string
          fit: Database["public"]["Enums"]["msg_fit"]
          human_takeover_at: string | null
          id: string
          identity_id: string
          intent: Database["public"]["Enums"]["msg_intent"]
          is_demo: boolean
          last_inbound_at: string | null
          last_outbound_at: string | null
          paused_reason: string | null
          stage: Database["public"]["Enums"]["msg_stage"]
          unread_count: number
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          assignee_id?: string | null
          bot_mode?: Database["public"]["Enums"]["msg_bot_mode"]
          channel: Database["public"]["Enums"]["msg_channel"]
          contact_id: string
          context_summary?: string | null
          context_summary_at?: string | null
          created_at?: string
          fit?: Database["public"]["Enums"]["msg_fit"]
          human_takeover_at?: string | null
          id?: string
          identity_id: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          is_demo?: boolean
          last_inbound_at?: string | null
          last_outbound_at?: string | null
          paused_reason?: string | null
          stage?: Database["public"]["Enums"]["msg_stage"]
          unread_count?: number
          updated_at?: string
          version?: number
        }
        Update: {
          assignee_id?: string | null
          bot_mode?: Database["public"]["Enums"]["msg_bot_mode"]
          channel?: Database["public"]["Enums"]["msg_channel"]
          contact_id?: string
          context_summary?: string | null
          context_summary_at?: string | null
          created_at?: string
          fit?: Database["public"]["Enums"]["msg_fit"]
          human_takeover_at?: string | null
          id?: string
          identity_id?: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          is_demo?: boolean
          last_inbound_at?: string | null
          last_outbound_at?: string | null
          paused_reason?: string | null
          stage?: Database["public"]["Enums"]["msg_stage"]
          unread_count?: number
          updated_at?: string
          version?: number
        }
        Relationships: [
          {
            foreignKeyName: "msg_conversations_contact_id_fkey"
            columns: ["contact_id"]
            isOneToOne: false
            referencedRelation: "msg_contacts"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_conversations_identity_id_fkey"
            columns: ["identity_id"]
            isOneToOne: true
            referencedRelation: "msg_contact_identities"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_drafts: {
        Row: {
          agent_run_id: string | null
          conversation_id: string | null
          conversation_version: number | null
          created_at: string
          created_by: string | null
          edited_reply: string | null
          facts: NonNullable<Json>
          fit_signals: NonNullable<Json>
          human_takeover_at: string | null
          id: string
          intent: Database["public"]["Enums"]["msg_intent"]
          is_simulation: boolean
          knowledge_is_draft: boolean
          knowledge_version: number | null
          latency_ms: number | null
          model: string | null
          needs_human: boolean
          needs_human_reason: string | null
          offers_fingerprint: string | null
          proposed_reply: string
          stale_reason: string | null
          status: string
          suggested_action: string
          updated_at: string
          usage: Json | null
          validations: NonNullable<Json>
        }
        ComputedFields: never
        Insert: {
          agent_run_id?: string | null
          conversation_id?: string | null
          conversation_version?: number | null
          created_at?: string
          created_by?: string | null
          edited_reply?: string | null
          facts?: NonNullable<Json>
          fit_signals?: NonNullable<Json>
          human_takeover_at?: string | null
          id?: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          is_simulation?: boolean
          knowledge_is_draft?: boolean
          knowledge_version?: number | null
          latency_ms?: number | null
          model?: string | null
          needs_human?: boolean
          needs_human_reason?: string | null
          offers_fingerprint?: string | null
          proposed_reply?: string
          stale_reason?: string | null
          status?: string
          suggested_action?: string
          updated_at?: string
          usage?: Json | null
          validations?: NonNullable<Json>
        }
        Update: {
          agent_run_id?: string | null
          conversation_id?: string | null
          conversation_version?: number | null
          created_at?: string
          created_by?: string | null
          edited_reply?: string | null
          facts?: NonNullable<Json>
          fit_signals?: NonNullable<Json>
          human_takeover_at?: string | null
          id?: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          is_simulation?: boolean
          knowledge_is_draft?: boolean
          knowledge_version?: number | null
          latency_ms?: number | null
          model?: string | null
          needs_human?: boolean
          needs_human_reason?: string | null
          offers_fingerprint?: string | null
          proposed_reply?: string
          stale_reason?: string | null
          status?: string
          suggested_action?: string
          updated_at?: string
          usage?: Json | null
          validations?: NonNullable<Json>
        }
        Relationships: [
          {
            foreignKeyName: "msg_drafts_agent_run_id_fkey"
            columns: ["agent_run_id"]
            isOneToOne: false
            referencedRelation: "msg_agent_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_drafts_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_followup_jobs: {
        Row: {
          cancel_reason: string | null
          conversation_id: string
          conversation_version: number
          created_at: string
          due_at: string
          id: string
          rule_key: string
          rule_version: number
          status: Database["public"]["Enums"]["msg_job_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          cancel_reason?: string | null
          conversation_id: string
          conversation_version: number
          created_at?: string
          due_at: string
          id?: string
          rule_key: string
          rule_version?: number
          status?: Database["public"]["Enums"]["msg_job_status"]
          updated_at?: string
        }
        Update: {
          cancel_reason?: string | null
          conversation_id?: string
          conversation_version?: number
          created_at?: string
          due_at?: string
          id?: string
          rule_key?: string
          rule_version?: number
          status?: Database["public"]["Enums"]["msg_job_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_followup_jobs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_knowledge_versions: {
        Row: {
          author_id: string | null
          created_at: string
          examples: NonNullable<Json>
          id: string
          is_published: boolean
          manual: string
          rules: NonNullable<Json>
          tone_notes: string | null
          updated_at: string
          version: number
        }
        ComputedFields: never
        Insert: {
          author_id?: string | null
          created_at?: string
          examples?: NonNullable<Json>
          id?: string
          is_published?: boolean
          manual: string
          rules?: NonNullable<Json>
          tone_notes?: string | null
          updated_at?: string
          version: number
        }
        Update: {
          author_id?: string | null
          created_at?: string
          examples?: NonNullable<Json>
          id?: string
          is_published?: boolean
          manual?: string
          rules?: NonNullable<Json>
          tone_notes?: string | null
          updated_at?: string
          version?: number
        }
        Relationships: []
      }
      msg_link_offers: {
        Row: {
          conversation_id: string
          created_at: string
          id: string
          matched_appointment_id: string | null
          message_id: string | null
          offered_at: string
          offered_by: Database["public"]["Enums"]["msg_author"]
          url: string
        }
        ComputedFields: never
        Insert: {
          conversation_id: string
          created_at?: string
          id?: string
          matched_appointment_id?: string | null
          message_id?: string | null
          offered_at?: string
          offered_by?: Database["public"]["Enums"]["msg_author"]
          url: string
        }
        Update: {
          conversation_id?: string
          created_at?: string
          id?: string
          matched_appointment_id?: string | null
          message_id?: string | null
          offered_at?: string
          offered_by?: Database["public"]["Enums"]["msg_author"]
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_link_offers_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_link_offers_matched_appointment_id_fkey"
            columns: ["matched_appointment_id"]
            isOneToOne: false
            referencedRelation: "msg_appointments"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_link_offers_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "msg_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_messages: {
        Row: {
          attachments: NonNullable<Json>
          author: Database["public"]["Enums"]["msg_author"]
          body: string | null
          conversation_id: string
          created_at: string
          delivery_status: string | null
          direction: Database["public"]["Enums"]["msg_direction"]
          external_message_id: string | null
          id: string
          is_draft: boolean
          occurred_at: string
          receiving_account_id: string | null
          sent_by: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attachments?: NonNullable<Json>
          author: Database["public"]["Enums"]["msg_author"]
          body?: string | null
          conversation_id: string
          created_at?: string
          delivery_status?: string | null
          direction: Database["public"]["Enums"]["msg_direction"]
          external_message_id?: string | null
          id?: string
          is_draft?: boolean
          occurred_at?: string
          receiving_account_id?: string | null
          sent_by?: string | null
          updated_at?: string
        }
        Update: {
          attachments?: NonNullable<Json>
          author?: Database["public"]["Enums"]["msg_author"]
          body?: string | null
          conversation_id?: string
          created_at?: string
          delivery_status?: string | null
          direction?: Database["public"]["Enums"]["msg_direction"]
          external_message_id?: string | null
          id?: string
          is_draft?: boolean
          occurred_at?: string
          receiving_account_id?: string | null
          sent_by?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_messages_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_offers: {
        Row: {
          created_at: string
          currency: string
          detail: string | null
          id: string
          intent: Database["public"]["Enums"]["msg_intent"]
          label: string
          price: number | null
          published_by: string | null
          scope_note: string | null
          sort_order: number
          status: Database["public"]["Enums"]["msg_offer_status"]
          tax_note: string | null
          updated_at: string
          valid_from: string | null
          valid_to: string | null
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          currency?: string
          detail?: string | null
          id?: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          label: string
          price?: number | null
          published_by?: string | null
          scope_note?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["msg_offer_status"]
          tax_note?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Update: {
          created_at?: string
          currency?: string
          detail?: string | null
          id?: string
          intent?: Database["public"]["Enums"]["msg_intent"]
          label?: string
          price?: number | null
          published_by?: string | null
          scope_note?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["msg_offer_status"]
          tax_note?: string | null
          updated_at?: string
          valid_from?: string | null
          valid_to?: string | null
        }
        Relationships: []
      }
      msg_outbox_jobs: {
        Row: {
          attempts: number
          cause: string
          conversation_id: string
          conversation_version: number
          created_at: string
          id: string
          idempotency_key: string
          last_error: string | null
          message_id: string | null
          provider_result: Json | null
          status: Database["public"]["Enums"]["msg_job_status"]
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          cause: string
          conversation_id: string
          conversation_version: number
          created_at?: string
          id?: string
          idempotency_key: string
          last_error?: string | null
          message_id?: string | null
          provider_result?: Json | null
          status?: Database["public"]["Enums"]["msg_job_status"]
          updated_at?: string
        }
        Update: {
          attempts?: number
          cause?: string
          conversation_id?: string
          conversation_version?: number
          created_at?: string
          id?: string
          idempotency_key?: string
          last_error?: string | null
          message_id?: string | null
          provider_result?: Json | null
          status?: Database["public"]["Enums"]["msg_job_status"]
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_outbox_jobs_conversation_id_fkey"
            columns: ["conversation_id"]
            isOneToOne: false
            referencedRelation: "msg_conversations"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_outbox_jobs_message_id_fkey"
            columns: ["message_id"]
            isOneToOne: false
            referencedRelation: "msg_messages"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_settings: {
        Row: {
          auto_send_enabled: boolean
          booking_url: string
          bot_mode: Database["public"]["Enums"]["msg_bot_mode"]
          followup_delay_hours: number
          followups_enabled: boolean
          id: boolean
          model: string | null
          provider: string | null
          timezone: string
          tone_notes: string | null
          updated_at: string
          updated_by: string | null
        }
        ComputedFields: never
        Insert: {
          auto_send_enabled?: boolean
          booking_url?: string
          bot_mode?: Database["public"]["Enums"]["msg_bot_mode"]
          followup_delay_hours?: number
          followups_enabled?: boolean
          id?: boolean
          model?: string | null
          provider?: string | null
          timezone?: string
          tone_notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Update: {
          auto_send_enabled?: boolean
          booking_url?: string
          bot_mode?: Database["public"]["Enums"]["msg_bot_mode"]
          followup_delay_hours?: number
          followups_enabled?: boolean
          id?: boolean
          model?: string | null
          provider?: string | null
          timezone?: string
          tone_notes?: string | null
          updated_at?: string
          updated_by?: string | null
        }
        Relationships: []
      }
      msg_test_cases: {
        Row: {
          created_at: string
          expectation: string
          id: string
          inputs: NonNullable<Json>
          is_critical: boolean
          sort_order: number
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          expectation: string
          id?: string
          inputs?: NonNullable<Json>
          is_critical?: boolean
          sort_order?: number
          title: string
          updated_at?: string
        }
        Update: {
          created_at?: string
          expectation?: string
          id?: string
          inputs?: NonNullable<Json>
          is_critical?: boolean
          sort_order?: number
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      msg_test_runs: {
        Row: {
          agent_run_id: string | null
          auto_result: string | null
          created_at: string
          human_verdict: string | null
          id: string
          knowledge_version: number | null
          notes: string | null
          reply: string | null
          run_by: string | null
          test_case_id: string
        }
        ComputedFields: never
        Insert: {
          agent_run_id?: string | null
          auto_result?: string | null
          created_at?: string
          human_verdict?: string | null
          id?: string
          knowledge_version?: number | null
          notes?: string | null
          reply?: string | null
          run_by?: string | null
          test_case_id: string
        }
        Update: {
          agent_run_id?: string | null
          auto_result?: string | null
          created_at?: string
          human_verdict?: string | null
          id?: string
          knowledge_version?: number | null
          notes?: string | null
          reply?: string | null
          run_by?: string | null
          test_case_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "msg_test_runs_agent_run_id_fkey"
            columns: ["agent_run_id"]
            isOneToOne: false
            referencedRelation: "msg_agent_runs"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "msg_test_runs_test_case_id_fkey"
            columns: ["test_case_id"]
            isOneToOne: false
            referencedRelation: "msg_test_cases"
            referencedColumns: ["id"]
          },
        ]
      }
      msg_webhook_events: {
        Row: {
          attempts: number
          created_at: string
          dedupe_key: string
          id: string
          last_error: string | null
          payload: NonNullable<Json>
          processed_at: string | null
          provider: string
          status: Database["public"]["Enums"]["msg_job_status"]
        }
        ComputedFields: never
        Insert: {
          attempts?: number
          created_at?: string
          dedupe_key: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          processed_at?: string | null
          provider: string
          status?: Database["public"]["Enums"]["msg_job_status"]
        }
        Update: {
          attempts?: number
          created_at?: string
          dedupe_key?: string
          id?: string
          last_error?: string | null
          payload?: NonNullable<Json>
          processed_at?: string | null
          provider?: string
          status?: Database["public"]["Enums"]["msg_job_status"]
        }
        Relationships: []
      }
      notifications: {
        Row: {
          body: string
          client_id: string
          created_at: string
          id: string
          metadata: Json | null
          read: boolean
          title: string
          type: string
          user_id: string
        }
        ComputedFields: never
        Insert: {
          body: string
          client_id: string
          created_at?: string
          id?: string
          metadata?: Json | null
          read?: boolean
          title: string
          type: string
          user_id: string
        }
        Update: {
          body?: string
          client_id?: string
          created_at?: string
          id?: string
          metadata?: Json | null
          read?: boolean
          title?: string
          type?: string
          user_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "notifications_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      order_items: {
        Row: {
          brand: string | null
          client_id: string
          created_at: string
          garment_size: string | null
          garment_type: string | null
          id: string
          notes: string | null
          order_id: string
          product_id: string | null
          product_name: string | null
          quantity: number
          story_id: string | null
          subtotal: number
          unit_price: number
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          brand?: string | null
          client_id: string
          created_at?: string
          garment_size?: string | null
          garment_type?: string | null
          id?: string
          notes?: string | null
          order_id: string
          product_id?: string | null
          product_name?: string | null
          quantity?: number
          story_id?: string | null
          subtotal?: number
          unit_price?: number
          variant_id?: string | null
        }
        Update: {
          brand?: string | null
          client_id?: string
          created_at?: string
          garment_size?: string | null
          garment_type?: string | null
          id?: string
          notes?: string | null
          order_id?: string
          product_id?: string | null
          product_name?: string | null
          quantity?: number
          story_id?: string | null
          subtotal?: number
          unit_price?: number
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "order_items_order_id_fkey"
            columns: ["order_id"]
            isOneToOne: false
            referencedRelation: "orders"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      orders: {
        Row: {
          client_id: string
          created_at: string
          created_by: string
          currency: string
          customer_contact_id: string | null
          customer_name: string | null
          customer_phone: string | null
          id: string
          notes: string | null
          order_date: string
          payment_method: string | null
          shipping_address: Json | null
          status: string
          total_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by: string
          currency?: string
          customer_contact_id?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          payment_method?: string | null
          shipping_address?: Json | null
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string
          currency?: string
          customer_contact_id?: string | null
          customer_name?: string | null
          customer_phone?: string | null
          id?: string
          notes?: string | null
          order_date?: string
          payment_method?: string | null
          shipping_address?: Json | null
          status?: string
          total_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "orders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "orders_customer_contact_id_fkey"
            columns: ["customer_contact_id"]
            isOneToOne: false
            referencedRelation: "customer_contacts"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_collections: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          currency: string
          due_date: string
          id: string
          installment_number: number
          notes: string | null
          paid_at: string | null
          payment_frequency: string
          sale_id: string
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount?: number
          client_id: string
          created_at?: string
          currency?: string
          due_date: string
          id?: string
          installment_number?: number
          notes?: string | null
          paid_at?: string | null
          payment_frequency?: string
          sale_id: string
          status?: string
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          currency?: string
          due_date?: string
          id?: string
          installment_number?: number
          notes?: string | null
          paid_at?: string | null
          payment_frequency?: string
          sale_id?: string
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_collections_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_collections_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "message_sales"
            referencedColumns: ["id"]
          },
        ]
      }
      payment_transactions: {
        Row: {
          amount: number
          client_id: string
          created_at: string
          currency: string
          error_message: string | null
          id: string
          paid_at: string | null
          payment_method: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_response: Json | null
          provider_transaction_id: string | null
          status: Database["public"]["Enums"]["payment_status"]
          subscription_id: string | null
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          amount: number
          client_id: string
          created_at?: string
          currency?: string
          error_message?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          provider: Database["public"]["Enums"]["payment_provider"]
          provider_response?: Json | null
          provider_transaction_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          updated_at?: string
        }
        Update: {
          amount?: number
          client_id?: string
          created_at?: string
          currency?: string
          error_message?: string | null
          id?: string
          paid_at?: string | null
          payment_method?: string | null
          provider?: Database["public"]["Enums"]["payment_provider"]
          provider_response?: Json | null
          provider_transaction_id?: string | null
          status?: Database["public"]["Enums"]["payment_status"]
          subscription_id?: string | null
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "payment_transactions_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "payment_transactions_subscription_id_fkey"
            columns: ["subscription_id"]
            isOneToOne: false
            referencedRelation: "client_subscriptions"
            referencedColumns: ["id"]
          },
        ]
      }
      platform_connections: {
        Row: {
          access_token: string | null
          ad_account_id: string | null
          client_id: string
          connected_by: string | null
          created_at: string | null
          id: string
          instagram_account_id: string | null
          permissions: Json | null
          platform: Database["public"]["Enums"]["platform_type"]
          platform_page_id: string | null
          platform_page_name: string | null
          platform_user_id: string | null
          refresh_token: string | null
          status: Database["public"]["Enums"]["connection_status"] | null
          token_expires_at: string | null
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          access_token?: string | null
          ad_account_id?: string | null
          client_id: string
          connected_by?: string | null
          created_at?: string | null
          id?: string
          instagram_account_id?: string | null
          permissions?: Json | null
          platform: Database["public"]["Enums"]["platform_type"]
          platform_page_id?: string | null
          platform_page_name?: string | null
          platform_user_id?: string | null
          refresh_token?: string | null
          status?: Database["public"]["Enums"]["connection_status"] | null
          token_expires_at?: string | null
          updated_at?: string | null
        }
        Update: {
          access_token?: string | null
          ad_account_id?: string | null
          client_id?: string
          connected_by?: string | null
          created_at?: string | null
          id?: string
          instagram_account_id?: string | null
          permissions?: Json | null
          platform?: Database["public"]["Enums"]["platform_type"]
          platform_page_id?: string | null
          platform_page_name?: string | null
          platform_user_id?: string | null
          refresh_token?: string | null
          status?: Database["public"]["Enums"]["connection_status"] | null
          token_expires_at?: string | null
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "platform_connections_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      product_brands: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_brands_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      product_categories_catalog: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_categories_catalog_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      product_colors: {
        Row: {
          client_id: string
          created_at: string
          hex_code: string | null
          id: string
          name: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          hex_code?: string | null
          id?: string
          name: string
        }
        Update: {
          client_id?: string
          created_at?: string
          hex_code?: string | null
          id?: string
          name?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_colors_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      product_payment_schemes: {
        Row: {
          client_id: string
          created_at: string
          currency: string
          id: string
          installment_amount: number
          name: string
          num_installments: number
          product_id: string
          sort_order: number
          total_price: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          currency?: string
          id?: string
          installment_amount?: number
          name: string
          num_installments?: number
          product_id: string
          sort_order?: number
          total_price?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          currency?: string
          id?: string
          installment_amount?: number
          name?: string
          num_installments?: number
          product_id?: string
          sort_order?: number
          total_price?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_payment_schemes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_payment_schemes_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_price_history: {
        Row: {
          changed_at: string
          changed_by: string | null
          client_id: string
          currency: string
          id: string
          new_cost: number | null
          new_price: number | null
          old_cost: number | null
          old_price: number | null
          product_id: string
          reason: string | null
        }
        ComputedFields: never
        Insert: {
          changed_at?: string
          changed_by?: string | null
          client_id: string
          currency?: string
          id?: string
          new_cost?: number | null
          new_price?: number | null
          old_cost?: number | null
          old_price?: number | null
          product_id: string
          reason?: string | null
        }
        Update: {
          changed_at?: string
          changed_by?: string | null
          client_id?: string
          currency?: string
          id?: string
          new_cost?: number | null
          new_price?: number | null
          old_cost?: number | null
          old_price?: number | null
          product_id?: string
          reason?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_price_history_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_price_history_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
        ]
      }
      product_sizes: {
        Row: {
          client_id: string
          created_at: string
          id: string
          name: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          id?: string
          name: string
          sort_order?: number
        }
        Update: {
          client_id?: string
          created_at?: string
          id?: string
          name?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "product_sizes_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      product_stock_movements: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          movement_type: string
          product_id: string
          quantity: number
          reason: string | null
          resulting_stock: number
          sale_id: string | null
          variant_id: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type: string
          product_id: string
          quantity: number
          reason?: string | null
          resulting_stock: number
          sale_id?: string | null
          variant_id?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          movement_type?: string
          product_id?: string
          quantity?: number
          reason?: string | null
          resulting_stock?: number
          sale_id?: string | null
          variant_id?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "product_stock_movements_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_stock_movements_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      product_tag_assignments: {
        Row: {
          created_at: string
          id: string
          product_id: string
          tag_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          id?: string
          product_id: string
          tag_id: string
        }
        Update: {
          created_at?: string
          id?: string
          product_id?: string
          tag_id?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_tag_assignments_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_tag_assignments_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "client_product_tags"
            referencedColumns: ["id"]
          },
        ]
      }
      product_variants: {
        Row: {
          client_id: string
          color: string | null
          created_at: string
          id: string
          is_active: boolean
          low_stock_threshold: number
          photo_url: string | null
          price: number | null
          product_id: string
          size: string | null
          sku: string | null
          stock_quantity: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          color?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          photo_url?: string | null
          price?: number | null
          product_id: string
          size?: string | null
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          color?: string | null
          created_at?: string
          id?: string
          is_active?: boolean
          low_stock_threshold?: number
          photo_url?: string | null
          price?: number | null
          product_id?: string
          size?: string | null
          sku?: string | null
          stock_quantity?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "product_variants_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "product_variants_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
        ]
      }
      production_folders: {
        Row: {
          client_id: string
          created_at: string
          created_by: string | null
          id: string
          name: string
          parent_id: string | null
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by?: string | null
          id?: string
          name: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string | null
          id?: string
          name?: string
          parent_id?: string | null
          sort_order?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_folders_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_folders_parent_id_fkey"
            columns: ["parent_id"]
            isOneToOne: false
            referencedRelation: "production_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      production_sheet_shots: {
        Row: {
          clickup_task_id: string | null
          clickup_url: string | null
          concept: string | null
          content_type: string | null
          created_at: string
          cta: string | null
          description: string
          done: boolean
          duration_estimate: string | null
          file_names: string | null
          hook: string | null
          id: string
          is_draft: boolean
          notes: string | null
          platform: string | null
          production_notes: string | null
          recorded_at: string | null
          scene_label: string | null
          script: string | null
          sent_to_clickup_at: string | null
          sheet_id: string
          shot_number: string | null
          shot_type: string | null
          sort_order: number
          tech_notes: string | null
        }
        ComputedFields: never
        Insert: {
          clickup_task_id?: string | null
          clickup_url?: string | null
          concept?: string | null
          content_type?: string | null
          created_at?: string
          cta?: string | null
          description?: string
          done?: boolean
          duration_estimate?: string | null
          file_names?: string | null
          hook?: string | null
          id?: string
          is_draft?: boolean
          notes?: string | null
          platform?: string | null
          production_notes?: string | null
          recorded_at?: string | null
          scene_label?: string | null
          script?: string | null
          sent_to_clickup_at?: string | null
          sheet_id: string
          shot_number?: string | null
          shot_type?: string | null
          sort_order?: number
          tech_notes?: string | null
        }
        Update: {
          clickup_task_id?: string | null
          clickup_url?: string | null
          concept?: string | null
          content_type?: string | null
          created_at?: string
          cta?: string | null
          description?: string
          done?: boolean
          duration_estimate?: string | null
          file_names?: string | null
          hook?: string | null
          id?: string
          is_draft?: boolean
          notes?: string | null
          platform?: string | null
          production_notes?: string | null
          recorded_at?: string | null
          scene_label?: string | null
          script?: string | null
          sent_to_clickup_at?: string | null
          sheet_id?: string
          shot_number?: string | null
          shot_type?: string | null
          sort_order?: number
          tech_notes?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "production_sheet_shots_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "production_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      production_sheet_team: {
        Row: {
          clickup_user_email: string | null
          created_at: string
          id: string
          name: string
          role: string
          sheet_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          clickup_user_email?: string | null
          created_at?: string
          id?: string
          name?: string
          role?: string
          sheet_id: string
          sort_order?: number
        }
        Update: {
          clickup_user_email?: string | null
          created_at?: string
          id?: string
          name?: string
          role?: string
          sheet_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "production_sheet_team_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "production_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      production_sheet_wardrobe: {
        Row: {
          created_at: string
          done: boolean
          id: string
          item: string
          sheet_id: string
          sort_order: number
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          done?: boolean
          id?: string
          item?: string
          sheet_id: string
          sort_order?: number
        }
        Update: {
          created_at?: string
          done?: boolean
          id?: string
          item?: string
          sheet_id?: string
          sort_order?: number
        }
        Relationships: [
          {
            foreignKeyName: "production_sheet_wardrobe_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "production_sheets"
            referencedColumns: ["id"]
          },
        ]
      }
      production_sheets: {
        Row: {
          call_time: string | null
          clickup_list_id: string | null
          clickup_list_name: string | null
          clickup_space_id: string | null
          clickup_space_name: string | null
          clickup_task_id: string | null
          clickup_url: string | null
          client_id: string
          created_at: string
          created_by: string | null
          folder_id: string | null
          id: string
          location: string | null
          notes: string | null
          producer_name: string | null
          public_share_enabled: boolean
          public_share_token: string | null
          recording_ended_at: string | null
          recording_started_at: string | null
          sent_to_clickup_at: string | null
          shoot_date: string | null
          sort_order: number
          status: Database["public"]["Enums"]["production_sheet_status"]
          thumbnail_url: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          call_time?: string | null
          clickup_list_id?: string | null
          clickup_list_name?: string | null
          clickup_space_id?: string | null
          clickup_space_name?: string | null
          clickup_task_id?: string | null
          clickup_url?: string | null
          client_id: string
          created_at?: string
          created_by?: string | null
          folder_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          producer_name?: string | null
          public_share_enabled?: boolean
          public_share_token?: string | null
          recording_ended_at?: string | null
          recording_started_at?: string | null
          sent_to_clickup_at?: string | null
          shoot_date?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["production_sheet_status"]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Update: {
          call_time?: string | null
          clickup_list_id?: string | null
          clickup_list_name?: string | null
          clickup_space_id?: string | null
          clickup_space_name?: string | null
          clickup_task_id?: string | null
          clickup_url?: string | null
          client_id?: string
          created_at?: string
          created_by?: string | null
          folder_id?: string | null
          id?: string
          location?: string | null
          notes?: string | null
          producer_name?: string | null
          public_share_enabled?: boolean
          public_share_token?: string | null
          recording_ended_at?: string | null
          recording_started_at?: string | null
          sent_to_clickup_at?: string | null
          shoot_date?: string | null
          sort_order?: number
          status?: Database["public"]["Enums"]["production_sheet_status"]
          thumbnail_url?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_sheets_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_sheets_folder_id_fkey"
            columns: ["folder_id"]
            isOneToOne: false
            referencedRelation: "production_folders"
            referencedColumns: ["id"]
          },
        ]
      }
      production_shot_references: {
        Row: {
          created_at: string
          created_by: string | null
          embed_url: string | null
          id: string
          notes: string | null
          platform: string | null
          sheet_id: string
          shot_id: string
          sort_order: number
          title: string | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          created_by?: string | null
          embed_url?: string | null
          id?: string
          notes?: string | null
          platform?: string | null
          sheet_id: string
          shot_id: string
          sort_order?: number
          title?: string | null
          updated_at?: string
          url: string
        }
        Update: {
          created_at?: string
          created_by?: string | null
          embed_url?: string | null
          id?: string
          notes?: string | null
          platform?: string | null
          sheet_id?: string
          shot_id?: string
          sort_order?: number
          title?: string | null
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "production_shot_references_sheet_id_fkey"
            columns: ["sheet_id"]
            isOneToOne: false
            referencedRelation: "production_sheets"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "production_shot_references_shot_id_fkey"
            columns: ["shot_id"]
            isOneToOne: false
            referencedRelation: "production_sheet_shots"
            referencedColumns: ["id"]
          },
        ]
      }
      profiles: {
        Row: {
          avatar_url: string | null
          created_at: string | null
          email: string | null
          full_name: string | null
          id: string
          onboarding_completed: boolean
          phone: string | null
        }
        ComputedFields: never
        Insert: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id: string
          onboarding_completed?: boolean
          phone?: string | null
        }
        Update: {
          avatar_url?: string | null
          created_at?: string | null
          email?: string | null
          full_name?: string | null
          id?: string
          onboarding_completed?: boolean
          phone?: string | null
        }
        Relationships: []
      }
      publication_goals: {
        Row: {
          client_id: string
          created_at: string
          created_by: string
          id: string
          month: string
          target_posts: number
          target_reach: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by: string
          id?: string
          month: string
          target_posts?: number
          target_reach?: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string
          id?: string
          month?: string
          target_posts?: number
          target_reach?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "publication_goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      report_builds: {
        Row: {
          client_id: string | null
          computed: NonNullable<Json>
          config: NonNullable<Json>
          content: Json | null
          created_at: string
          created_by: string | null
          draft: Json | null
          id: string
          period_end: string | null
          period_start: string | null
          proposal_id: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id?: string | null
          computed?: NonNullable<Json>
          config?: NonNullable<Json>
          content?: Json | null
          created_at?: string
          created_by?: string | null
          draft?: Json | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          proposal_id?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          client_id?: string | null
          computed?: NonNullable<Json>
          config?: NonNullable<Json>
          content?: Json | null
          created_at?: string
          created_by?: string | null
          draft?: Json | null
          id?: string
          period_end?: string | null
          period_start?: string | null
          proposal_id?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: []
      }
      sale_order_items: {
        Row: {
          client_id: string
          created_at: string
          currency: string
          id: string
          notes: string | null
          product_id: string | null
          product_name: string
          quantity: number
          sale_id: string
          subtotal: number | null
          unit_price: number
          updated_at: string
          variant_id: string | null
          variant_label: string | null
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          product_name: string
          quantity?: number
          sale_id: string
          subtotal?: never
          unit_price?: number
          updated_at?: string
          variant_id?: string | null
          variant_label?: string | null
        }
        Update: {
          client_id?: string
          created_at?: string
          currency?: string
          id?: string
          notes?: string | null
          product_id?: string | null
          product_name?: string
          quantity?: number
          sale_id?: string
          subtotal?: never
          unit_price?: number
          updated_at?: string
          variant_id?: string | null
          variant_label?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "sale_order_items_product_id_fkey"
            columns: ["product_id"]
            isOneToOne: false
            referencedRelation: "client_products"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_order_items_sale_id_fkey"
            columns: ["sale_id"]
            isOneToOne: false
            referencedRelation: "message_sales"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sale_order_items_variant_id_fkey"
            columns: ["variant_id"]
            isOneToOne: false
            referencedRelation: "product_variants"
            referencedColumns: ["id"]
          },
        ]
      }
      sales_goals: {
        Row: {
          client_id: string
          created_at: string
          created_by: string
          currency: string
          end_date: string
          id: string
          start_date: string
          target_amount: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          created_at?: string
          created_by: string
          currency?: string
          end_date: string
          id?: string
          start_date?: string
          target_amount: number
          updated_at?: string
        }
        Update: {
          client_id?: string
          created_at?: string
          created_by?: string
          currency?: string
          end_date?: string
          id?: string
          start_date?: string
          target_amount?: number
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "sales_goals_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      saved_reports: {
        Row: {
          client_id: string
          content: string
          created_at: string
          created_by: string | null
          id: string
          prompt: string
          template_type: string | null
          title: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          client_id: string
          content: string
          created_at?: string
          created_by?: string | null
          id?: string
          prompt: string
          template_type?: string | null
          title: string
          updated_at?: string
        }
        Update: {
          client_id?: string
          content?: string
          created_at?: string
          created_by?: string | null
          id?: string
          prompt?: string
          template_type?: string | null
          title?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "saved_reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      sent_emails: {
        Row: {
          attachments_meta: Json | null
          campaign_id: string | null
          client_id: string | null
          created_at: string
          error_message: string | null
          html_content: string | null
          id: string
          metadata: Json | null
          opened_at: string | null
          parent_email_id: string | null
          recipient_email: string
          recipient_name: string | null
          resend_id: string | null
          sent_by: string | null
          source: string
          status: string
          subject: string
        }
        ComputedFields: never
        Insert: {
          attachments_meta?: Json | null
          campaign_id?: string | null
          client_id?: string | null
          created_at?: string
          error_message?: string | null
          html_content?: string | null
          id?: string
          metadata?: Json | null
          opened_at?: string | null
          parent_email_id?: string | null
          recipient_email: string
          recipient_name?: string | null
          resend_id?: string | null
          sent_by?: string | null
          source?: string
          status?: string
          subject: string
        }
        Update: {
          attachments_meta?: Json | null
          campaign_id?: string | null
          client_id?: string | null
          created_at?: string
          error_message?: string | null
          html_content?: string | null
          id?: string
          metadata?: Json | null
          opened_at?: string | null
          parent_email_id?: string | null
          recipient_email?: string
          recipient_name?: string | null
          resend_id?: string | null
          sent_by?: string | null
          source?: string
          status?: string
          subject?: string
        }
        Relationships: [
          {
            foreignKeyName: "sent_emails_campaign_id_fkey"
            columns: ["campaign_id"]
            isOneToOne: false
            referencedRelation: "email_campaigns"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_emails_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "sent_emails_parent_email_id_fkey"
            columns: ["parent_email_id"]
            isOneToOne: false
            referencedRelation: "sent_emails"
            referencedColumns: ["id"]
          },
        ]
      }
      setter_appointments: {
        Row: {
          ad_campaign_id: string | null
          ad_campaign_name: string | null
          ad_id: string | null
          ad_name: string | null
          appointment_date: string
          checklist_quiz: boolean
          checklist_responses: NonNullable<Json>
          checklist_testimonials: boolean
          checklist_video: boolean
          checklist_whatsapp: boolean
          client_id: string
          closer_name: string | null
          created_at: string | null
          created_by: string
          currency: string
          estimated_value: number | null
          id: string
          lead_context: string | null
          lead_email: string | null
          lead_goal: string | null
          lead_name: string
          lead_phone: string | null
          not_sold_reason: string | null
          notes: string | null
          product: string | null
          sale_id: string | null
          sales_call_date: string | null
          setter_name: string | null
          source: string | null
          status: string
          updated_at: string | null
        }
        ComputedFields: never
        Insert: {
          ad_campaign_id?: string | null
          ad_campaign_name?: string | null
          ad_id?: string | null
          ad_name?: string | null
          appointment_date: string
          checklist_quiz?: boolean
          checklist_responses?: NonNullable<Json>
          checklist_testimonials?: boolean
          checklist_video?: boolean
          checklist_whatsapp?: boolean
          client_id: string
          closer_name?: string | null
          created_at?: string | null
          created_by: string
          currency?: string
          estimated_value?: number | null
          id?: string
          lead_context?: string | null
          lead_email?: string | null
          lead_goal?: string | null
          lead_name: string
          lead_phone?: string | null
          not_sold_reason?: string | null
          notes?: string | null
          product?: string | null
          sale_id?: string | null
          sales_call_date?: string | null
          setter_name?: string | null
          source?: string | null
          status?: string
          updated_at?: string | null
        }
        Update: {
          ad_campaign_id?: string | null
          ad_campaign_name?: string | null
          ad_id?: string | null
          ad_name?: string | null
          appointment_date?: string
          checklist_quiz?: boolean
          checklist_responses?: NonNullable<Json>
          checklist_testimonials?: boolean
          checklist_video?: boolean
          checklist_whatsapp?: boolean
          client_id?: string
          closer_name?: string | null
          created_at?: string | null
          created_by?: string
          currency?: string
          estimated_value?: number | null
          id?: string
          lead_context?: string | null
          lead_email?: string | null
          lead_goal?: string | null
          lead_name?: string
          lead_phone?: string | null
          not_sold_reason?: string | null
          notes?: string | null
          product?: string | null
          sale_id?: string | null
          sales_call_date?: string | null
          setter_name?: string | null
          source?: string | null
          status?: string
          updated_at?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "setter_appointments_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      setter_daily_reports: {
        Row: {
          appointments_made: number
          client_id: string
          created_at: string | null
          created_by: string
          day_notes: string | null
          followups: number
          id: string
          ig_conversations: number
          links_sent: number
          report_date: string
          updated_at: string | null
          wa_conversations: number
        }
        ComputedFields: never
        Insert: {
          appointments_made?: number
          client_id: string
          created_at?: string | null
          created_by: string
          day_notes?: string | null
          followups?: number
          id?: string
          ig_conversations?: number
          links_sent?: number
          report_date: string
          updated_at?: string | null
          wa_conversations?: number
        }
        Update: {
          appointments_made?: number
          client_id?: string
          created_at?: string | null
          created_by?: string
          day_notes?: string | null
          followups?: number
          id?: string
          ig_conversations?: number
          links_sent?: number
          report_date?: string
          updated_at?: string | null
          wa_conversations?: number
        }
        Relationships: [
          {
            foreignKeyName: "setter_daily_reports_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      student_contacts: {
        Row: {
          age: number | null
          billing_info: Json | null
          client_id: string
          created_at: string
          email: string | null
          full_name: string
          gender: string | null
          guardian_email: string | null
          guardian_id_number: string | null
          guardian_name: string | null
          guardian_phone: string | null
          id: string
          id_number: string | null
          notes: string | null
          phone: string | null
          status: string
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          age?: number | null
          billing_info?: Json | null
          client_id: string
          created_at?: string
          email?: string | null
          full_name: string
          gender?: string | null
          guardian_email?: string | null
          guardian_id_number?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          id?: string
          id_number?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Update: {
          age?: number | null
          billing_info?: Json | null
          client_id?: string
          created_at?: string
          email?: string | null
          full_name?: string
          gender?: string | null
          guardian_email?: string | null
          guardian_id_number?: string | null
          guardian_name?: string | null
          guardian_phone?: string | null
          id?: string
          id_number?: string | null
          notes?: string | null
          phone?: string | null
          status?: string
          updated_at?: string
        }
        Relationships: [
          {
            foreignKeyName: "student_contacts_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      subscription_plans: {
        Row: {
          billing_interval: string
          created_at: string
          currency: string
          description: string | null
          features: Json | null
          id: string
          is_active: boolean
          max_clients: number | null
          max_users: number | null
          name: string
          price_amount: number
          sort_order: number
          updated_at: string
        }
        ComputedFields: never
        Insert: {
          billing_interval?: string
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean
          max_clients?: number | null
          max_users?: number | null
          name: string
          price_amount: number
          sort_order?: number
          updated_at?: string
        }
        Update: {
          billing_interval?: string
          created_at?: string
          currency?: string
          description?: string | null
          features?: Json | null
          id?: string
          is_active?: boolean
          max_clients?: number | null
          max_users?: number | null
          name?: string
          price_amount?: number
          sort_order?: number
          updated_at?: string
        }
        Relationships: []
      }
      suppressed_emails: {
        Row: {
          created_at: string
          email: string
          id: string
          metadata: Json | null
          reason: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string
          email: string
          id?: string
          metadata?: Json | null
          reason: string
        }
        Update: {
          created_at?: string
          email?: string
          id?: string
          metadata?: Json | null
          reason?: string
        }
        Relationships: []
      }
      user_roles: {
        Row: {
          created_at: string | null
          id: string
          role: Database["public"]["Enums"]["system_role"]
          user_id: string
        }
        ComputedFields: never
        Insert: {
          created_at?: string | null
          id?: string
          role: Database["public"]["Enums"]["system_role"]
          user_id: string
        }
        Update: {
          created_at?: string | null
          id?: string
          role?: Database["public"]["Enums"]["system_role"]
          user_id?: string
        }
        Relationships: []
      }
      utm_tracking: {
        Row: {
          campaign_name: string
          client_id: string
          created_at: string
          created_by: string | null
          destination_url: string
          full_url: string
          id: string
          meta_ad_id: string | null
          meta_campaign_id: string | null
          notes: string | null
          updated_at: string
          utm_campaign: string
          utm_content: string | null
          utm_medium: string
          utm_source: string
          utm_term: string | null
        }
        ComputedFields: never
        Insert: {
          campaign_name: string
          client_id: string
          created_at?: string
          created_by?: string | null
          destination_url: string
          full_url: string
          id?: string
          meta_ad_id?: string | null
          meta_campaign_id?: string | null
          notes?: string | null
          updated_at?: string
          utm_campaign: string
          utm_content?: string | null
          utm_medium: string
          utm_source: string
          utm_term?: string | null
        }
        Update: {
          campaign_name?: string
          client_id?: string
          created_at?: string
          created_by?: string | null
          destination_url?: string
          full_url?: string
          id?: string
          meta_ad_id?: string | null
          meta_campaign_id?: string | null
          notes?: string | null
          updated_at?: string
          utm_campaign?: string
          utm_content?: string | null
          utm_medium?: string
          utm_source?: string
          utm_term?: string | null
        }
        Relationships: [
          {
            foreignKeyName: "utm_tracking_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
        ]
      }
      video_ideas: {
        Row: {
          carousel_slides: Json | null
          client_id: string
          content_type: string | null
          copy_generated_at: string | null
          created_at: string
          description: string | null
          generated_copy: string | null
          id: string
          model_id: string | null
          platform: string
          post_description: string | null
          post_image_url: string | null
          reference_video_url: string | null
          script: string | null
          tag_id: string | null
          thumbnail_url: string | null
          title: string | null
          todos: Json | null
          updated_at: string
          url: string
        }
        ComputedFields: never
        Insert: {
          carousel_slides?: Json | null
          client_id: string
          content_type?: string | null
          copy_generated_at?: string | null
          created_at?: string
          description?: string | null
          generated_copy?: string | null
          id?: string
          model_id?: string | null
          platform: string
          post_description?: string | null
          post_image_url?: string | null
          reference_video_url?: string | null
          script?: string | null
          tag_id?: string | null
          thumbnail_url?: string | null
          title?: string | null
          todos?: Json | null
          updated_at?: string
          url: string
        }
        Update: {
          carousel_slides?: Json | null
          client_id?: string
          content_type?: string | null
          copy_generated_at?: string | null
          created_at?: string
          description?: string | null
          generated_copy?: string | null
          id?: string
          model_id?: string | null
          platform?: string
          post_description?: string | null
          post_image_url?: string | null
          reference_video_url?: string | null
          script?: string | null
          tag_id?: string | null
          thumbnail_url?: string | null
          title?: string | null
          todos?: Json | null
          updated_at?: string
          url?: string
        }
        Relationships: [
          {
            foreignKeyName: "video_ideas_client_id_fkey"
            columns: ["client_id"]
            isOneToOne: false
            referencedRelation: "clients"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_ideas_model_id_fkey"
            columns: ["model_id"]
            isOneToOne: false
            referencedRelation: "content_models"
            referencedColumns: ["id"]
          },
          {
            foreignKeyName: "video_ideas_tag_id_fkey"
            columns: ["tag_id"]
            isOneToOne: false
            referencedRelation: "content_tags"
            referencedColumns: ["id"]
          },
        ]
      }
    }
    Views: {
      [_ in never]: never
    }
    Functions: {
      accept_client_invitation: {
        Args: { _token: string }
        Returns: {
          client_id: string
          role: Database["public"]["Enums"]["client_role"]
        }[]
      }
      can_manage_ad_frameworks: { Args: { _user_id: string }; Returns: boolean }
      claim_calendar_clickup_sync: {
        Args: { p_client_id: string; p_item_id: string }
        Returns: boolean
      }
      delete_email: {
        Args: { message_id: number; queue_name: string }
        Returns: boolean
      }
      email_queue_dispatch: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      enqueue_email: {
        Args: { payload: Json; queue_name: string }
        Returns: number
      }
      generate_ad_variants: { Args: { _campaign_id: string }; Returns: number }
      get_agency_meta_status: {
        Args: Record<PropertyKey, never>
        Returns: {
          ad_account_id: string
          ad_account_name: string
          business_id: string
          connected_at: string
          id: string
          token_expires_at: string
          user_name: string
        }[]
      }
      get_client_invitation_public: {
        Args: { _token: string }
        Returns: {
          client_id: string
          client_name: string
          email: string
          invitee_name: string
          role: Database["public"]["Enums"]["client_role"]
        }[]
      }
      get_invitation_by_token: {
        Args: { _token: string }
        Returns: {
          client_id: string
          client_name: string
          email: string
          id: string
          role: string
        }[]
      }
      get_public_production_sheet: { Args: { _token: string }; Returns: Json }
      get_published_proposal_by_slug: {
        Args: { _slug: string }
        Returns: {
          html_content: string
          title: string
        }[]
      }
      get_safe_platform_connections: {
        Args: { _client_id: string }
        Returns: {
          ad_account_id: string
          client_id: string
          connected_by: string
          created_at: string
          id: string
          instagram_account_id: string
          permissions: Json
          platform: string
          platform_page_id: string
          platform_page_name: string
          platform_user_id: string
          status: string
          token_expires_at: string
          updated_at: string
        }[]
      }
      get_team_members_with_activity: {
        Args: { _client_id: string }
        Returns: {
          avatar_url: string
          email: string
          full_name: string
          last_sign_in_at: string
          role: Database["public"]["Enums"]["client_role"]
          user_id: string
        }[]
      }
      get_users_last_sign_in: {
        Args: { user_ids: string[] }
        Returns: {
          last_sign_in_at: string
          user_id: string
        }[]
      }
      has_client_access: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      has_system_role: {
        Args: {
          _role: Database["public"]["Enums"]["system_role"]
          _user_id: string
        }
        Returns: boolean
      }
      is_account_manager: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      is_admin_or_higher: { Args: { _user_id: string }; Returns: boolean }
      is_agency_member: { Args: { _user_id: string }; Returns: boolean }
      is_client_manager: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      is_team_member: {
        Args: { _client_id: string; _user_id: string }
        Returns: boolean
      }
      mark_expired_reservations: {
        Args: Record<PropertyKey, never>
        Returns: undefined
      }
      move_to_dlq: {
        Args: {
          dlq_name: string
          message_id: number
          payload: Json
          source_queue: string
        }
        Returns: number
      }
      msg_bump_conversation_on_inbound: {
        Args: { _conversation_id: string; _occurred_at: string }
        Returns: undefined
      }
      msg_offers_fingerprint: {
        Args: Record<PropertyKey, never>
        Returns: string
      }
      msg_publish_knowledge: { Args: { p_version: number }; Returns: undefined }
      msg_save_knowledge_draft: {
        Args: { p_manual: string; p_rules: Json; p_tone_notes: string }
        Returns: number
      }
      read_email_batch: {
        Args: { batch_size: number; queue_name: string; vt: number }
        Returns: {
          message: Json
          msg_id: number
          read_ct: number
        }[]
      }
      register_proposal_view: { Args: { _slug: string }; Returns: undefined }
      sync_mindcoach_commission_from_sale_id: {
        Args: { _sale_id: string }
        Returns: undefined
      }
    }
    Enums: {
      agency_crm_status:
        | "nuevo"
        | "no_calificado"
        | "contactado"
        | "en_conversacion"
        | "agendado"
        | "cliente"
        | "perdido"
        | "en_seguimiento"
      client_role:
        | "account_manager"
        | "editor"
        | "viewer"
        | "media_buyer"
        | "closer"
        | "setter"
      connection_status: "active" | "expired" | "revoked" | "pending"
      msg_appt_status: "activa" | "cancelada" | "reprogramada"
      msg_author: "bot" | "humano" | "externo"
      msg_bot_mode: "apagado" | "borrador" | "automatico"
      msg_channel: "instagram" | "whatsapp" | "messenger" | "calendly"
      msg_conn_status:
        | "pendiente"
        | "configurando"
        | "conectado"
        | "error"
        | "desconectado"
      msg_direction: "inbound" | "outbound"
      msg_fit: "desconocido" | "preliminar" | "probable" | "improbable"
      msg_intent: "marketing" | "produccion" | "desconocido" | "otro"
      msg_job_status:
        | "pendiente"
        | "procesando"
        | "enviado"
        | "fallido"
        | "cancelado"
        | "procesado"
      msg_offer_status: "publicado" | "pendiente" | "historico"
      msg_stage:
        | "nuevo"
        | "conversando"
        | "calificado"
        | "enlace_enviado"
        | "cita_confirmada"
        | "no_interesado"
      payment_provider: "tilopay" | "onvopay" | "bac_compra_click"
      payment_status:
        | "pending"
        | "processing"
        | "completed"
        | "failed"
        | "refunded"
        | "cancelled"
      platform_type:
        | "meta"
        | "tiktok"
        | "linkedin"
        | "twitter"
        | "google"
        | "youtube"
      production_sheet_status:
        | "draft"
        | "in_production"
        | "done"
        | "sent_to_clickup"
      subscription_status:
        | "active"
        | "past_due"
        | "cancelled"
        | "expired"
        | "trialing"
      system_role:
        | "owner"
        | "admin"
        | "manager"
        | "analyst"
        | "viewer"
        | "media_buyer"
        | "closer"
        | "setter"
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
      agency_crm_status: [
        "nuevo",
        "no_calificado",
        "contactado",
        "en_conversacion",
        "agendado",
        "cliente",
        "perdido",
        "en_seguimiento",
      ],
      client_role: [
        "account_manager",
        "editor",
        "viewer",
        "media_buyer",
        "closer",
        "setter",
      ],
      connection_status: ["active", "expired", "revoked", "pending"],
      msg_appt_status: ["activa", "cancelada", "reprogramada"],
      msg_author: ["bot", "humano", "externo"],
      msg_bot_mode: ["apagado", "borrador", "automatico"],
      msg_channel: ["instagram", "whatsapp", "messenger", "calendly"],
      msg_conn_status: [
        "pendiente",
        "configurando",
        "conectado",
        "error",
        "desconectado",
      ],
      msg_direction: ["inbound", "outbound"],
      msg_fit: ["desconocido", "preliminar", "probable", "improbable"],
      msg_intent: ["marketing", "produccion", "desconocido", "otro"],
      msg_job_status: [
        "pendiente",
        "procesando",
        "enviado",
        "fallido",
        "cancelado",
        "procesado",
      ],
      msg_offer_status: ["publicado", "pendiente", "historico"],
      msg_stage: [
        "nuevo",
        "conversando",
        "calificado",
        "enlace_enviado",
        "cita_confirmada",
        "no_interesado",
      ],
      payment_provider: ["tilopay", "onvopay", "bac_compra_click"],
      payment_status: [
        "pending",
        "processing",
        "completed",
        "failed",
        "refunded",
        "cancelled",
      ],
      platform_type: [
        "meta",
        "tiktok",
        "linkedin",
        "twitter",
        "google",
        "youtube",
      ],
      production_sheet_status: [
        "draft",
        "in_production",
        "done",
        "sent_to_clickup",
      ],
      subscription_status: [
        "active",
        "past_due",
        "cancelled",
        "expired",
        "trialing",
      ],
      system_role: [
        "owner",
        "admin",
        "manager",
        "analyst",
        "viewer",
        "media_buyer",
        "closer",
        "setter",
      ],
    },
  },
} as const
