import { getWeekRange, getWeekDays } from "@/lib/date-utils";
import { getShiftsForWeek, getWeekStats } from "@/features/scheduler/actions";
import { getEmployees } from "@/features/employees/actions";
import { createSupabaseServerClient, requireOrganization, UserRole, checkOnboardingStatus, getOrgScheduleConfig, getOrgSettings } from "@/lib/supabase-server";
import { canSeePay } from "@/lib/pay";
import { scheduleTotals } from "@/lib/shift-utils";
import { fetchHolidaysForRange } from "@/lib/cached-queries";
import { DashboardView } from "@/features/scheduler/components/dashboard-view";
import { format, startOfYear, endOfYear } from "date-fns";
import { redirect } from "next/navigation";

export default async function Dashboard({ searchParams }: { searchParams: Promise<{ date?: string }> }) {
  const params = await searchParams;
  const userOrg = await requireOrganization();
  const orgId = userOrg.organization_id;

  const [{ weekStartsOn, timezone }, settings] = await Promise.all([
    getOrgScheduleConfig(orgId),
    getOrgSettings(orgId),
  ]);

  const currentDate = params.date ? new Date(params.date) : new Date();
  const { start, end } = getWeekRange(currentDate, weekStartsOn);
  const days = getWeekDays(start);
  const startStr = format(start, "yyyy-MM-dd");
  const endStr = format(end, "yyyy-MM-dd");
  const yearStart = format(startOfYear(currentDate), "yyyy-MM-dd");
  const yearEnd = format(endOfYear(currentDate), "yyyy-MM-dd");

  const supabase = await createSupabaseServerClient();

  const [onboarding, employees, timeOffsRes, shifts, yearHolidays, payStats] = await Promise.all([
    checkOnboardingStatus(orgId),
    getEmployees(),
    supabase
        .from("time_off_requests")
        .select(`id, date, reason, employee:employees (first_name, last_name)`)
        .eq("organization_id", orgId)
        .gte("date", startStr)
        .order("date", { ascending: true })
        .limit(100),
    getShiftsForWeek(start, end),
    fetchHolidaysForRange(orgId, yearStart, yearEnd),
    canSeePay(userOrg.role) ? getWeekStats(start, end) : Promise.resolve(null),
  ]);

  if (onboarding.needsOnboarding) {
    redirect("/onboarding");
  }

  const holidays = yearHolidays.filter(h => h.date >= startStr && h.date <= endStr);
  const stats = canSeePay(userOrg.role) ? payStats : scheduleTotals(shifts);
  const userRole = userOrg.role as UserRole;

  return (
      <DashboardView
          currentDate={currentDate}
          stats={stats}
          employees={employees}
          timeOffs={timeOffsRes.data || []}
          shifts={shifts}
          holidays={holidays}
          days={days}
          userRole={userRole}
          weekStartsOn={weekStartsOn}
          timeZone={timezone}
          currency={settings?.currency || "PLN"}
      />
  );
}
