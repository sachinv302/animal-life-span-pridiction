// One-shot setup: creates a fixed admin account and grants the admin role.
// Safe to call repeatedly — it is idempotent.
import { createClient } from "https://esm.sh/@supabase/supabase-js@2.45.0";

const corsHeaders = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Headers":
    "authorization, x-client-info, apikey, content-type",
};

const ADMIN_EMAIL = "admin@animalai.com";
const ADMIN_PASSWORD = "Admin@12345";

Deno.serve(async (req) => {
  if (req.method === "OPTIONS") return new Response(null, { headers: corsHeaders });

  try {
    const supabase = createClient(
      Deno.env.get("SUPABASE_URL")!,
      Deno.env.get("SUPABASE_SERVICE_ROLE_KEY")!,
    );

    // Look up existing user by email (paginate just in case)
    let userId: string | null = null;
    let page = 1;
    while (!userId) {
      const { data, error } = await supabase.auth.admin.listUsers({ page, perPage: 200 });
      if (error) throw error;
      const found = data.users.find((u) => u.email?.toLowerCase() === ADMIN_EMAIL);
      if (found) { userId = found.id; break; }
      if (data.users.length < 200) break;
      page++;
    }

    if (!userId) {
      const { data, error } = await supabase.auth.admin.createUser({
        email: ADMIN_EMAIL,
        password: ADMIN_PASSWORD,
        email_confirm: true,
        user_metadata: { full_name: "Animal AI Admin", username: "admin" },
      });
      if (error) throw error;
      userId = data.user.id;
    } else {
      // Ensure password is the known one and email is confirmed
      await supabase.auth.admin.updateUserById(userId, {
        password: ADMIN_PASSWORD,
        email_confirm: true,
      });
    }

    // Ensure admin role exists
    const { data: roles } = await supabase
      .from("user_roles")
      .select("role")
      .eq("user_id", userId);

    if (!roles?.some((r) => r.role === "admin")) {
      const { error: roleErr } = await supabase
        .from("user_roles")
        .insert({ user_id: userId, role: "admin" });
      if (roleErr) throw roleErr;
    }

    const { error: profileErr } = await supabase.from("profiles").upsert({
      id: userId,
      email: ADMIN_EMAIL,
      username: "admin",
      full_name: "Animal AI Admin",
    });
    if (profileErr) throw profileErr;

    return new Response(
      JSON.stringify({ ok: true, email: ADMIN_EMAIL, password: ADMIN_PASSWORD, userId }),
      { headers: { ...corsHeaders, "Content-Type": "application/json" } },
    );
  } catch (e) {
    return new Response(JSON.stringify({ error: String(e?.message ?? e) }), {
      status: 500,
      headers: { ...corsHeaders, "Content-Type": "application/json" },
    });
  }
});
