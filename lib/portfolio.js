import "server-only";
import { unstable_cache } from "next/cache";
import { createPublicClient } from "@/lib/supabase/public";
import { sortByDate } from "@/lib/portfolio-sorting";

const fallbackProfile = {
  id: "",
  display_name: "Varun Sharma",
  headline: "Ethical Hacker · Developer · AI & Technology Builder",
  introduction:
    "I explore cybersecurity, build software, and experiment with AI to create useful technology. Always learning, testing, and building.",
  about:
    "I’m especially interested in ethical hacking and cybersecurity, alongside software development and practical AI. I enjoy learning by testing ideas and building useful technology responsibly.",
  public_email: null,
  github_url: null,
  linkedin_url: null,
  social_links: {},
  updated_at: "",
};

async function readSection(name, query, fallback) {
  try {
    const { data, error } = await query;
    if (error) {
      console.error(`[portfolio] Failed to load ${name}:`, error.message);
      return { data: fallback, failed: true, section: name, code: error.code || "REQUEST_FAILED" };
    }
    return { data: data ?? fallback, failed: false, section: name };
  } catch (error) {
    console.error(`[portfolio] Failed to load ${name}:`, error);
    return { data: fallback, failed: true, section: name, code: error.code || "REQUEST_FAILED" };
  }
}

export async function getPortfolioData() {
  try {
    const supabase = createPublicClient();
    const [profileResult, projectsResult, groupsResult, skillsResult, certificatesResult, achievementsResult, updatesResult] =
      await Promise.all([
        readSection(
          "profile",
          supabase.from("profiles").select("*").eq("is_public", true).limit(1).maybeSingle(),
          null,
        ),
        readSection(
          "projects",
          supabase.from("projects").select("*").eq("published", true).order("display_order"),
          [],
        ),
        readSection(
          "skill groups",
          supabase.from("skill_groups").select("*").order("display_order"),
          [],
        ),
        readSection(
          "skills",
          supabase.from("skills").select("*").order("display_order"),
          [],
        ),
        readSection(
          "certifications",
          supabase
            .from("certifications")
            .select("*")
            .eq("published", true)
            .order("issue_date", { ascending: false }),
          [],
        ),
        readSection(
          "achievements",
          supabase
            .from("achievements")
            .select("*")
            .eq("published", true)
            .order("achievement_date", { ascending: false, nullsFirst: false }),
          [],
        ),
        readSection(
          "updates",
          supabase
            .from("updates")
            .select("*")
            .eq("published", true)
            .order("published_at", { ascending: false }),
          [],
        ),
      ]);

    const skillsByGroup = new Map();
    for (const skill of skillsResult.data) {
      const groupSkills = skillsByGroup.get(skill.group_id) ?? [];
      groupSkills.push(skill);
      skillsByGroup.set(skill.group_id, groupSkills);
    }

    const groups = groupsResult.data.map((group) => ({
      ...group,
      skills: (skillsByGroup.get(group.id) ?? []).sort(
        (a, b) => (a.display_order ?? 0) - (b.display_order ?? 0),
      ),
    }));

    const allResults = [
      profileResult,
      projectsResult,
      groupsResult,
      skillsResult,
      certificatesResult,
      achievementsResult,
      updatesResult,
    ];

    const dataErrors = {};
    if (projectsResult.failed) dataErrors.projects = { code: projectsResult.code };
    if (groupsResult.failed || skillsResult.failed) {
      dataErrors.skills = { code: groupsResult.code || skillsResult.code };
    }
    if (certificatesResult.failed) {
      dataErrors.certificates = { code: certificatesResult.code };
    }
    if (achievementsResult.failed) {
      dataErrors.achievements = { code: achievementsResult.code };
    }
    if (updatesResult.failed) dataErrors.updates = { code: updatesResult.code };

    return {
      loadError: allResults.some((result) => result.failed),
      dataErrors,
      errors: [
        profileResult,
        projectsResult,
        groupsResult,
        skillsResult,
        certificatesResult,
        achievementsResult,
        updatesResult,
      ]
        .filter((result) => result.failed)
        .map((result) => result.section),
      profile: profileResult.data ?? fallbackProfile,
      projects: projectsResult.data,
      groups,
      certificates: sortByDate(certificatesResult.data, (item) => item.issue_date),
      achievements: sortByDate(achievementsResult.data, (item) => item.achievement_date),
      updates: sortByDate(updatesResult.data, (item) => item.published_at || item.updated_at),
    };
  } catch (error) {
    console.error("[portfolio] Could not initialize public portfolio data:", error);
    return {
      loadError: true,
      errors: ["portfolio data"],
      dataErrors: {
        projects: { code: "CLIENT_UNAVAILABLE" },
        skills: { code: "CLIENT_UNAVAILABLE" },
        certificates: { code: "CLIENT_UNAVAILABLE" },
        achievements: { code: "CLIENT_UNAVAILABLE" },
        updates: { code: "CLIENT_UNAVAILABLE" },
      },
      profile: fallbackProfile,
      projects: [],
      groups: [],
      certificates: [],
      achievements: [],
      updates: [],
    };
  }
}

export const getAssistantPortfolioData = unstable_cache(
  async () => {
    const supabase = createPublicClient();
    const [profile, projects, groups, skills, certificates, achievements, updates] =
      await Promise.all([
        supabase.from("profiles").select("display_name,headline").eq("is_public", true).limit(1),
        supabase
          .from("projects")
          .select("title,short_description,description,technologies,github_url,live_url")
          .eq("published", true)
          .order("display_order")
          .limit(12),
        supabase.from("skill_groups").select("id,name").order("display_order").limit(16),
        supabase.from("skills").select("group_id,name").order("display_order").limit(160),
        supabase
          .from("certifications")
          .select("title,issuer,issue_date,description,verification_url")
          .eq("published", true)
          .order("issue_date", { ascending: false })
          .limit(16),
        supabase
          .from("achievements")
          .select("id,title,description,achievement_date,external_url")
          .eq("published", true)
          .order("achievement_date", { ascending: false, nullsFirst: false })
          .limit(16),
        supabase
          .from("updates")
          .select("title,content,published_at")
          .eq("published", true)
          .order("published_at", { ascending: false })
          .limit(12),
      ]);
    const failed = [profile, projects, groups, skills, certificates, achievements, updates].find(
      (result) => result.error,
    );
    if (failed?.error) throw new Error("Could not load public assistant context.");
    return {
      profile: profile.data?.[0] ?? { display_name: "Varun Sharma", headline: "" },
      projects: projects.data ?? [],
      groups: (groups.data ?? []).map((group) => ({
        name: group.name,
        skills: (skills.data ?? [])
          .filter((skill) => skill.group_id === group.id)
          .slice(0, 24)
          .map((skill) => skill.name),
      })),
      certificates: certificates.data ?? [],
      achievements: sortByDate(achievements.data ?? [], (item) => item.achievement_date),
      updates: updates.data ?? [],
    };
  },
  ["z-public-context-v1"],
  { revalidate: 300, tags: ["public-portfolio"] },
);
