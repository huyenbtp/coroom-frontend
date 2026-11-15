"use client"

import { useAuthStore } from "@/stores/auth.store";
import { Button } from "@/components/ui/button";
import { SiteFooter } from "@/components/layout/SiteFooter";
import { RecommendedRoomsSection } from "@/features/home/components/RecommendedRooms";
import { RecentSavedRoomsSection } from "@/features/home/components/RecentSavedRooms";
import { SuggestedRoommatesSection } from "@/features/home/components/SuggestedRoommates";

export default function HomePage() {
  const { user } = useAuthStore();

  const fullName = "Huyền";
  const profileCompleted = 0.6;

  //if (!user) return null;
  return (
    <>
      <div className="landing-container">
        <div className="flex flex-col md:flex-row gap-8 justify-between pt-12 sm:pt-14">
          <div className="">
            <h2 className="text-2xl font-extrabold tracking-tight sm:text-3xl">
              Xin chào, <span className="text-primary">{fullName}!</span>
            </h2>
            <p className="mt-2 text-base text-accent-foreground sm:text-lg">
              Tiếp tục tìm phòng và roommate hợp lối sống với bạn.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row sm:items-center min-w-[min(100%, 420px)] gap-7 bg-input/70 border rounded-xl py-5 px-6">
            <div className="flex-1 w-full">
              <div className="mb-2 flex justify-between gap-2  font-bold">
                <span>Hồ sơ lối sống</span>
                <span className="text-primary">{profileCompleted * 100}%</span>
              </div>
              <div className="h-2 overflow-hidden rounded-full bg-accent">
                <div
                  className="h-full rounded-full bg-primary"
                  style={{ width: `${profileCompleted * 100}%` }}
                />
              </div>
            </div>

            <Button className="py-6 px-4 font-bold text-base">
              Tiếp tục test
            </Button>
          </div>
        </div>

        <SuggestedRoommatesSection />

        <RecommendedRoomsSection />

        <RecentSavedRoomsSection />
      </div>

      <SiteFooter />
    </>
  );
}
