import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { teams } from "@/lib/mockData";
import { TrendingUp, TrendingDown } from "lucide-react";
import { Badge } from "@/components/ui/badge";

const Teams = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold">Teams Analysis</h1>
          <p className="text-muted-foreground">Comprehensive team statistics and performance metrics</p>
        </div>

        <div className="grid gap-6 md:grid-cols-2">
          {teams.map((team) => {
            const goalDifference = team.goalsFor - team.goalsAgainst;
            const winRate = ((team.wins / (team.wins + team.draws + team.losses)) * 100).toFixed(1);

            return (
              <Card key={team.id} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <span className="text-4xl">{team.logo}</span>
                      <div>
                        <CardTitle className="text-xl">{team.name}</CardTitle>
                        <p className="text-sm text-muted-foreground">{team.points} points</p>
                      </div>
                    </div>
                    <Badge variant="secondary" className="text-lg px-4 py-2">
                      {winRate}% wins
                    </Badge>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  {/* Match Stats */}
                  <div className="grid grid-cols-3 gap-4">
                    <div className="text-center p-3 rounded-lg bg-chart-1/10 border border-chart-1/20">
                      <p className="text-2xl font-bold text-chart-1">{team.wins}</p>
                      <p className="text-xs text-muted-foreground">Wins</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-chart-4/10 border border-chart-4/20">
                      <p className="text-2xl font-bold text-chart-4">{team.draws}</p>
                      <p className="text-xs text-muted-foreground">Draws</p>
                    </div>
                    <div className="text-center p-3 rounded-lg bg-destructive/10 border border-destructive/20">
                      <p className="text-2xl font-bold text-destructive">{team.losses}</p>
                      <p className="text-xs text-muted-foreground">Losses</p>
                    </div>
                  </div>

                  {/* Goals */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="p-4 rounded-lg bg-secondary">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingUp className="h-4 w-4 text-chart-1" />
                        <p className="text-sm font-medium text-muted-foreground">Goals For</p>
                      </div>
                      <p className="text-3xl font-bold">{team.goalsFor}</p>
                    </div>
                    <div className="p-4 rounded-lg bg-secondary">
                      <div className="flex items-center gap-2 mb-2">
                        <TrendingDown className="h-4 w-4 text-destructive" />
                        <p className="text-sm font-medium text-muted-foreground">Goals Against</p>
                      </div>
                      <p className="text-3xl font-bold">{team.goalsAgainst}</p>
                    </div>
                  </div>

                  {/* Goal Difference */}
                  <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <p className="text-sm font-medium text-muted-foreground mb-1">Goal Difference</p>
                    <p className={`text-2xl font-bold ${goalDifference > 0 ? 'text-chart-1' : 'text-destructive'}`}>
                      {goalDifference > 0 ? '+' : ''}{goalDifference}
                    </p>
                  </div>

                  {/* Recent Form */}
                  <div>
                    <p className="text-sm font-medium text-muted-foreground mb-3">Recent Form</p>
                    <div className="flex gap-2">
                      {team.form.map((result, index) => (
                        <div
                          key={index}
                          className={`h-10 w-10 rounded-md flex items-center justify-center font-bold ${
                            result === "W"
                              ? "bg-chart-1 text-primary-foreground"
                              : result === "D"
                              ? "bg-chart-4 text-primary-foreground"
                              : "bg-destructive text-destructive-foreground"
                          }`}
                        >
                          {result}
                        </div>
                      ))}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default Teams;
