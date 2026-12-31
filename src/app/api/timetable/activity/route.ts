import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { auth } from "@/auth";
import prisma from "@/lib/prisma";
import { parseUTCDate } from "@/lib/date-utils";

export async function POST(req: Request) {
  try {
    const session = await auth();
    if (!session?.user?.id) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const userId = session.user.id;
    const body = await req.json();
    const durationMinutes =
      typeof body?.durationMinutes === "number"
        ? Math.round(body.durationMinutes)
        : Number.parseInt(String(body?.durationMinutes ?? ""), 10);
    const categoryName = typeof body?.categoryName === "string" ? body.categoryName.trim() : "";
    const dateRaw = typeof body?.date === "string" ? body.date : "";

    if (!Number.isFinite(durationMinutes) || durationMinutes <= 0 || durationMinutes > 1440 || !categoryName || !dateRaw) {
      return NextResponse.json({ message: "Missing or invalid required fields" }, { status: 400 });
    }

    const recordDate = parseUTCDate(dateRaw);
    if (!recordDate) {
      return NextResponse.json({ message: "Invalid date format" }, { status: 400 });
    }

    // Ensure category exists (case-insensitive match avoids duplicate "Focus" tags)
    let category = await prisma.activityCategory.findFirst({
      where: {
        userId,
        name: { equals: categoryName, mode: "insensitive" },
      },
    });

    if (!category) {
      category = await prisma.activityCategory.create({
        data: {
          userId,
          name: categoryName,
          emoji: "⏳",
          colorCode: "#f43f5e", // Rose/Red for Pomodoro
        },
      });
    }

    // Atomically upsert DayRecord and merge repeated same-category logs for that day
    await prisma.$transaction(async (tx) => {
      const dayRecord = await tx.dayRecord.upsert({
        where: {
          userId_date: {
            userId,
            date: recordDate,
          },
        },
        update: {}, // Just find or create
        create: {
          userId,
          date: recordDate,
        },
      });

      const existingLogs = await tx.activityLog.findMany({
        where: {
          dayRecordId: dayRecord.id,
          categoryId: category.id,
        },
        orderBy: { id: "asc" },
      });

      if (existingLogs.length > 0) {
        const currentTotal = existingLogs.reduce(
          (sum, log) => sum + log.durationMinutes,
          0
        );
        const mergedDuration = Math.min(1440, currentTotal + durationMinutes);

        await tx.activityLog.update({
          where: { id: existingLogs[0].id },
          data: { durationMinutes: mergedDuration },
        });

        if (existingLogs.length > 1) {
          await tx.activityLog.deleteMany({
            where: {
              id: { in: existingLogs.slice(1).map((log) => log.id) },
            },
          });
        }
      } else {
        await tx.activityLog.create({
          data: {
            dayRecordId: dayRecord.id,
            categoryId: category.id,
            durationMinutes,
          },
        });
      }
    }, { maxWait: 15000, timeout: 25000 });

    revalidatePath("/");
    revalidatePath("/timetable");
    revalidatePath("/analytics");

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Activity log POST error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
