"use client";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, Users, Clock } from "lucide-react";
import { useState } from "react";

const RACES = [
  {
    id: "f1",
    series: "F1",
    event: "Monaco Grand Prix",
    session: "Qualifying",
    location: "Monte Carlo",
    date: "2025-05-24",
    time: "15:00",
    color: "bg-f1",
    textColor: "text-f1",
    borderColor: "border-f1",
    bgColor: "bg-f1/10",
    schedule: [
      { session: "Practice 1", day: "Friday", time: "13:30", type: "practice" },
      { session: "Practice 2", day: "Friday", time: "17:00", type: "practice" },
      {
        session: "Practice 3",
        day: "Saturday",
        time: "12:30",
        type: "practice",
      },
      {
        session: "Qualifying",
        day: "Saturday",
        time: "16:00",
        type: "qualifying",
        active: true,
      },
      { session: "Grand Prix", day: "Sunday", time: "15:00", type: "race" },
    ],
  },
  {
    id: "wec",
    series: "WEC",
    event: "24 Hours of Le Mans",
    session: "Race Start",
    location: "Circuit de la Sarthe",
    date: "2025-06-14",
    time: "16:00",
    color: "bg-wec",
    textColor: "text-wec",
    borderColor: "border-wec",
    bgColor: "bg-wec/10",
    schedule: [
      {
        session: "Free Practice 1",
        day: "Wednesday",
        time: "14:00",
        type: "practice",
      },
      {
        session: "Qualifying",
        day: "Wednesday",
        time: "19:00",
        type: "qualifying",
      },
      {
        session: "Hyperpole",
        day: "Thursday",
        time: "20:00",
        type: "qualifying",
        active: true,
      },
      { session: "Warm Up", day: "Saturday", time: "12:00", type: "practice" },
      { session: "Race Start", day: "Saturday", time: "16:00", type: "race" },
    ],
  },
  {
    id: "wrc",
    series: "WRC",
    event: "Rally Finland",
    session: "SS1 Harju",
    location: "Jyväskylä",
    date: "2025-07-31",
    time: "19:00",
    color: "bg-wrc",
    textColor: "text-wrc",
    borderColor: "border-wrc",
    bgColor: "bg-wrc/10",
    schedule: [
      {
        session: "Shakedown",
        day: "Thursday",
        time: "09:00",
        type: "practice",
      },
      {
        session: "SS1 Harju 1",
        day: "Thursday",
        time: "19:00",
        type: "race",
        active: true,
      },
      { session: "SS2 Laukaa 1", day: "Friday", time: "08:00", type: "race" },
      { session: "SS10 Harju 2", day: "Friday", time: "20:00", type: "race" },
      { session: "Power Stage", day: "Sunday", time: "13:00", type: "race" },
    ],
  },
];

const STANDINGS = {
  F1: [
    {
      pos: "01",
      name: "M. Verstappen",
      pts: 125,
      team: "Red Bull",
      color: "text-f1",
    },
    {
      pos: "02",
      name: "L. Norris",
      pts: 101,
      team: "McLaren",
      color: "text-f1",
    },
    {
      pos: "03",
      name: "C. Leclerc",
      pts: 98,
      team: "Ferrari",
      color: "text-f1",
    },
  ],
  WEC: [
    {
      pos: "01",
      name: "Lotterer/Estre/Vanthoor",
      pts: 74,
      team: "Porsche",
      color: "text-wec",
    },
    {
      pos: "02",
      name: "Conway/Kobayashi/de Vries",
      pts: 52,
      team: "Toyota",
      color: "text-wec",
    },
    {
      pos: "03",
      name: "Fuoco/Molina/Nielsen",
      pts: 50,
      team: "Ferrari",
      color: "text-wec",
    },
  ],
  WRC: [
    {
      pos: "01",
      name: "T. Neuville",
      pts: 110,
      team: "Hyundai",
      color: "text-wrc",
    },
    { pos: "02", name: "E. Evans", pts: 92, team: "Toyota", color: "text-wrc" },
    {
      pos: "03",
      name: "O. Tänak",
      pts: 79,
      team: "Hyundai",
      color: "text-wrc",
    },
  ],
};

export function RaceDashboard() {
  const [activeSeries, setActiveSeries] = useState("f1");

  const currentRace = RACES.find((r) => r.id === activeSeries) || RACES[0];

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground font-sans bg-grid">
      <main className="flex-1 p-6 md:p-10 space-y-10">
        <header className="flex md:flex-row md:items-end justify-between gap-6 border-b pb-10">
          <div>
            <p className="text-muted-foreground mt-4 font-mono uppercase tracking-[0.2em] text-base">
              Dashboard // 2026 Season
            </p>
          </div>
        </header>

        <div className="grid grid-cols-1 xl:grid-cols-12 gap-8">
          <div className="xl:col-span-4 space-y-6">
            <div className="flex items-center justify-between mb-2">
              <div className="flex items-center gap-3">
                <Clock className="w-5 h-5 text-muted-foreground" />
                <h3 className="text-xs font-bold uppercase tracking-[0.3em] text-muted-foreground">
                  Live and Upcoming Events
                </h3>
              </div>
            </div>
            {RACES.map((race) => (
              <Card
                key={race.id}
                onClick={() => setActiveSeries(race.id)}
                className={`cursor-pointer overflow-hidden relative group transition-all ${
                  activeSeries === race.id
                    ? `bg-card border-primary ring-2 ring-primary/20`
                    : "bg-card/40 border-border hover:border-primary/50"
                }`}
              >
                <div
                  className={`absolute top-0 left-0 w-1.5 h-full ${race.color}`}
                />
                <CardContent className="p-6 flex items-center justify-between gap-6">
                  <div className="flex flex-col gap-1">
                    <Badge
                      className={`${race.color} hover:${race.color} text-white px-2 py-0.5 text-xs font-bold uppercase w-fit`}
                    >
                      {race.series}
                    </Badge>
                    <h4 className="text-xl font-black uppercase italic truncate max-w-50">
                      {race.event}
                    </h4>
                  </div>
                  <div className="flex flex-col items-end text-right min-w-25">
                    <span className="text-xs text-primary font-bold uppercase tracking-tighter italic mb-1">
                      Your Time
                    </span>
                    <span className="text-2xl font-black tabular-nums leading-none tracking-tighter">
                      {race.time}
                    </span>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>

          <div className="xl:col-span-8">
            <Card
              className={`bg-card/50 border-border md:border-primary/20 h-full overflow-hidden relative transition-all shadow-xl`}
            >
              <div className="absolute top-0 right-0 p-6 flex flex-col items-end opacity-20 pointer-events-none">
                <span
                  className={`text-8xl font-black italic uppercase leading-none ${currentRace.textColor}`}
                >
                  {currentRace.series}
                </span>
              </div>
              <CardHeader className="p-8 pb-4">
                <div className="flex justify-between items-start">
                  <div>
                    <p
                      className={`text-xs ${currentRace.textColor} font-bold uppercase tracking-[0.2em] mb-2`}
                    >
                      Upcoming Weekend
                    </p>
                    <CardTitle className="text-4xl md:text-5xl font-black uppercase italic leading-tight">
                      {currentRace.event}
                    </CardTitle>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-muted-foreground uppercase font-mono tracking-widest mb-1">
                      Next Session In
                    </p>
                    <p
                      className={`text-3xl md:text-4xl font-black tabular-nums tracking-tighter italic ${currentRace.textColor}`}
                    >
                      02:14:45
                    </p>
                  </div>
                </div>
              </CardHeader>
              <CardContent className="p-8 pt-6">
                <div className="space-y-3">
                  {currentRace.schedule.map((item, idx) => (
                    <div
                      key={idx}
                      className={`flex items-center justify-between p-5 rounded-lg transition-colors font-mono ${
                        item.active
                          ? `${currentRace.bgColor} border ${currentRace.borderColor}/30 ring-1 ring-${currentRace.id}/20`
                          : "bg-muted/30 border border-transparent hover:bg-muted/50"
                      }`}
                    >
                      <div className="flex items-center gap-6">
                        <span
                          className={`text-xs font-bold uppercase px-3 py-1 rounded-md ${
                            item.type === "practice"
                              ? "bg-muted text-muted-foreground"
                              : item.type === "qualifying"
                              ? `${currentRace.bgColor} ${currentRace.textColor}`
                              : `${currentRace.color} text-white`
                          }`}
                        >
                          {item.type}
                        </span>
                        <span className="text-lg font-bold uppercase italic tracking-tight">
                          {item.session}
                        </span>
                      </div>
                      <div className="flex items-center gap-12">
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] text-muted-foreground uppercase leading-none mb-1.5 font-bold tracking-widest">
                            Track
                          </span>
                          <span className="text-base font-bold leading-none">
                            {item.time}
                          </span>
                        </div>
                        <div className="flex flex-col items-end">
                          <span className="text-[10px] text-primary font-bold uppercase leading-none mb-1.5 tracking-widest">
                            Your Time
                          </span>
                          <span className="text-xl font-black leading-none text-primary italic tracking-tight">
                            {item.time}
                          </span>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </CardContent>
            </Card>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {Object.entries(STANDINGS).map(([series, drivers]) => (
            <Card
              key={series}
              className="border-border bg-card/40 hover:bg-card/60 transition-colors shadow-lg"
            >
              <CardHeader className="p-6 pb-4 flex flex-row items-center justify-between">
                <CardTitle className="text-base font-black uppercase tracking-[0.2em] flex items-center gap-3">
                  <Users
                    className={`w-5 h-5 ${
                      series === "F1"
                        ? "text-f1"
                        : series === "WEC"
                        ? "text-wec"
                        : "text-wrc"
                    }`}
                  />
                  {series} Standings
                </CardTitle>
                <Badge
                  variant="outline"
                  className="text-[9px] uppercase font-mono py-0"
                >
                  Top 3
                </Badge>
              </CardHeader>
              <CardContent className="p-6 pt-2 space-y-6">
                <div className="space-y-4 font-mono">
                  {drivers.map((driver) => (
                    <div
                      key={driver.name}
                      className="flex justify-between items-center text-sm group cursor-pointer"
                    >
                      <span className="text-muted-foreground font-bold w-6 text-base">
                        {driver.pos}
                      </span>
                      <div className="flex-1 flex flex-col mx-3">
                        <span className="font-bold uppercase group-hover:text-primary transition-colors truncate text-base leading-tight">
                          {driver.name}
                        </span>
                        <span className="text-[10px] text-muted-foreground uppercase font-bold tracking-wider">
                          {driver.team}
                        </span>
                      </div>
                      <span className="font-black italic text-lg leading-none">
                        {driver.pts}
                      </span>
                    </div>
                  ))}
                </div>
                <button className="w-full mt-2 text-[10px] font-bold uppercase tracking-widest text-muted-foreground hover:text-white flex items-center justify-center gap-1 py-2 border border-white/5 rounded-md hover:bg-white/5 transition-all">
                  Full Standings <ChevronRight className="w-3 h-3" />
                </button>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
    </div>
  );
}
