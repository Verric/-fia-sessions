"use client";

import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { MapPin, CalendarIcon, FlagIcon } from "lucide-react";
import { useState } from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import F1Schedule from "../assets/f1-schedule.json";

export function FullCalendar() {
  const now = new Date();
  const [activeTab, setActiveTab] = useState("F1");

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans bg-grid">
      <main className="flex-1 p-6 md:p-10 space-y-10">
        <header className="flex flex-col md:flex-row md:items-end justify-between gap-6 border-b pb-10">
          <div>
            <p className="text-muted-foreground mt-4 font-mono uppercase tracking-[0.2em] text-base">
              Calendar // 2026
            </p>
          </div>
        </header>

        <Tabs value={activeTab} onValueChange={setActiveTab} className="w-full">
          <TabsList className="bg-muted/20 border p-1.5 h-auto mb-10 flex w-fit">
            {["F1", "WEC", "WRC"].map((series) => (
              <TabsTrigger
                key={series}
                value={series}
                className={`font-black uppercase italic px-12 py-3 text-sm data-[state=active]:bg-background data-[state=active]:shadow-md transition-all ${
                  series === "F1"
                    ? "data-[state=active]:text-f1"
                    : series === "WEC"
                    ? "data-[state=active]:text-wec"
                    : "data-[state=active]:text-wrc"
                }`}
              >
                {series}
              </TabsTrigger>
            ))}
          </TabsList>

          <TabsContent key="F1" value="F1" className="mt-0 outline-none">
            <div className="flex items-center justify-between mb-8">
              <h3 className="text-base font-mono uppercase tracking-[0.4em] text-muted-foreground font-bold">
                Showing {F1Schedule.length} Rounds for F1
              </h3>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {F1Schedule.map((race, idx) => (
                <Card
                  key={idx}
                  className="bg-card/40 border-border hover:border-primary/50 transition-all group overflow-hidden shadow-md hover:shadow-xl"
                >
                  <CardContent className="p-6 relative h-full flex flex-col justify-between gap-6">
                    <div className="space-y-3">
                      <div className="flex justify-between items-center">
                        <span className="text-xs font-mono text-muted-foreground font-bold tracking-widest">
                          ROUND {(idx + 1).toString().padStart(2, "0")}
                        </span>
                        {now < new Date(race.sessions[0].sessionStart) && (
                          <Badge className="bg-primary/10 text-primary border-none text-[10px] font-black uppercase h-5 px-2 italic tracking-tight">
                            0 Days Left
                          </Badge>
                        )}
                        {new Date(
                          race.sessions[race.sessions.length - 1].sessionStart
                        ) < now && (
                          <span className="text-[10px] font-black uppercase italic text-muted-foreground tracking-widest">
                            COMPLETED
                          </span>
                        )}
                      </div>
                      <h4 className="font-black uppercase italic text-lg leading-tight group-hover:text-primary transition-colors min-h-12 tracking-tight">
                        {race.shortName}
                      </h4>
                    </div>

                    <div className="space-y-3 pt-4 border-t border-white/5">
                      <div className="flex items-center gap-3">
                        <MapPin className="w-4 h-4 text-muted-foreground/60" />
                        <span className="text-xs font-bold uppercase tracking-widest text-muted-foreground italic truncate">
                          {race.country}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <CalendarIcon className="w-4 h-4 text-muted-foreground/60" />
                        <span className="text-xs font-mono font-bold tracking-widest text-muted-foreground">
                          {new Date(
                            race.sessions[0].sessionStart
                          ).toLocaleDateString("en-GB", {
                            day: "numeric",
                          })}{" "}
                          -{" "}
                          {new Date(
                            race.sessions[race.sessions.length - 1].sessionStart
                          ).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                          })}
                        </span>
                      </div>
                      <div className="flex items-center gap-3">
                        <FlagIcon className="w-4 h-4 text-muted-foreground/60" />
                        <span className="text-xs font-mono font-bold tracking-widest text-muted-foreground">
                          {new Date(
                            race.sessions[race.sessions.length - 1].sessionStart
                          ).toLocaleDateString("en-GB", {
                            day: "numeric",
                            month: "long",
                          })}
                        </span>
                      </div>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          </TabsContent>
        </Tabs>
      </main>
    </div>
  );
}
