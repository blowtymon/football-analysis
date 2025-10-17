import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { matches } from "@/lib/mockData";
import { Calendar, Clock, TrendingUp } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";

const Matches = () => {
  const completedMatches = matches.filter((m) => m.status === "completed");
  const upcomingMatches = matches.filter((m) => m.status === "upcoming");

  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Match Analysis</h1>
          <p className="text-muted-foreground">Detailed match statistics and predictions</p>
        </div>

        {/* Completed Matches */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Clock className="h-6 w-6 text-primary" />
            Recent Matches
          </h2>
          <div className="grid gap-6">
            {completedMatches.map((match) => (
              <Card key={match.id} className="shadow-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {new Date(match.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <Badge variant="secondary">Completed</Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Score Display */}
                  <div className="flex items-center justify-between py-6">
                    <div className="flex-1 text-center">
                      <p className="text-xl font-bold mb-2">{match.homeTeam}</p>
                      <p className="text-5xl font-bold text-primary">{match.homeScore}</p>
                    </div>
                    <div className="px-8">
                      <p className="text-2xl font-bold text-muted-foreground">VS</p>
                    </div>
                    <div className="flex-1 text-center">
                      <p className="text-xl font-bold mb-2">{match.awayTeam}</p>
                      <p className="text-5xl font-bold text-chart-2">{match.awayScore}</p>
                    </div>
                  </div>

                  {/* Match Stats */}
                  {match.possession && match.shots && (
                    <div className="space-y-4 pt-6 border-t border-border">
                      <div>
                        <div className="flex justify-between mb-2 text-sm">
                          <span className="font-medium">Possession</span>
                          <div className="flex gap-4">
                            <span className="text-primary font-bold">{match.possession.home}%</span>
                            <span className="text-chart-2 font-bold">{match.possession.away}%</span>
                          </div>
                        </div>
                        <div className="flex gap-1">
                          <div
                            className="h-3 bg-primary rounded-l-full"
                            style={{ width: `${match.possession.home}%` }}
                          />
                          <div
                            className="h-3 bg-chart-2 rounded-r-full"
                            style={{ width: `${match.possession.away}%` }}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-3 gap-4 pt-4">
                        <div className="text-center p-3 rounded-lg bg-secondary">
                          <p className="text-2xl font-bold text-primary">{match.shots.home}</p>
                          <p className="text-xs text-muted-foreground mt-1">Home Shots</p>
                        </div>
                        <div className="flex items-center justify-center">
                          <TrendingUp className="h-5 w-5 text-muted-foreground" />
                        </div>
                        <div className="text-center p-3 rounded-lg bg-secondary">
                          <p className="text-2xl font-bold text-chart-2">{match.shots.away}</p>
                          <p className="text-xs text-muted-foreground mt-1">Away Shots</p>
                        </div>
                      </div>
                    </div>
                  )}
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Upcoming Matches */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Calendar className="h-6 w-6 text-chart-4" />
            Upcoming Fixtures
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {upcomingMatches.map((match) => (
              <Card key={match.id} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <Calendar className="h-4 w-4 text-muted-foreground" />
                      <span className="text-sm text-muted-foreground">
                        {new Date(match.date).toLocaleDateString("en-US", {
                          month: "long",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>
                    <Badge variant="outline" className="border-chart-4 text-chart-4">
                      Upcoming
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent>
                  <div className="flex items-center justify-between py-6">
                    <div className="flex-1 text-center">
                      <p className="text-lg font-bold">{match.homeTeam}</p>
                      <p className="text-sm text-muted-foreground mt-2">Home</p>
                    </div>
                    <div className="px-6">
                      <div className="h-12 w-12 rounded-full bg-gradient-primary flex items-center justify-center">
                        <p className="text-sm font-bold text-primary-foreground">VS</p>
                      </div>
                    </div>
                    <div className="flex-1 text-center">
                      <p className="text-lg font-bold">{match.awayTeam}</p>
                      <p className="text-sm text-muted-foreground mt-2">Away</p>
                    </div>
                  </div>
                  <div className="mt-4 p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <p className="text-sm text-center text-muted-foreground">
                      Prediction analysis available closer to match date
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

export default Matches;
