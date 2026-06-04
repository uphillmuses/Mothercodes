import { createServerFn } from "@tanstack/react-start";
import { z } from "zod";

const discoverySchema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
  message: z.string().trim().max(2000).optional().default(""),
});

const guideSchema = z.object({
  name: z.string().trim().min(1, "Please share your name").max(100),
  email: z.string().trim().email("Please enter a valid email").max(255),
});

export const submitDiscoveryRequest = createServerFn({ method: "POST" })
  .inputValidator((input) => discoverySchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin.from("discovery_requests").insert({
      name: data.name,
      email: data.email,
      message: data.message || null,
    });
    if (error) {
      console.error("discovery_requests insert failed:", error.message);
      return { ok: false as const, error: "Something went wrong. Please try again." };
    }
    return { ok: true as const };
  });

export const submitGuideSignup = createServerFn({ method: "POST" })
  .inputValidator((input) => guideSchema.parse(input))
  .handler(async ({ data }) => {
    const { supabaseAdmin } = await import(
      "@/integrations/supabase/client.server"
    );
    const { error } = await supabaseAdmin.from("guide_signups").insert({
      name: data.name,
      email: data.email,
    });
    if (error) {
      console.error("guide_signups insert failed:", error.message);
      return { ok: false as const, error: "Something went wrong. Please try again." };
    }
    return { ok: true as const };
  });
