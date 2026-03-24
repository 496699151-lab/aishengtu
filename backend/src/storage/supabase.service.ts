import { Injectable } from "@nestjs/common";
import { createClient, SupabaseClient } from "@supabase/supabase-js";

@Injectable()
export class SupabaseService {
  private readonly adminClient: SupabaseClient;
  private readonly publicClient: SupabaseClient;

  constructor() {
    const url = process.env.SUPABASE_URL || "";
    const anonKey = process.env.SUPABASE_ANON_KEY || "";
    const serviceRoleKey = process.env.SUPABASE_SERVICE_ROLE_KEY || "";

    this.publicClient = createClient(url, anonKey, {
      auth: { persistSession: false },
    });

    this.adminClient = createClient(url, serviceRoleKey, {
      auth: { persistSession: false },
    });
  }

  get public() {
    return this.publicClient;
  }

  get admin() {
    return this.adminClient;
  }
}
