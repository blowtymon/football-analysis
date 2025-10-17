import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { scoutingData, injuryAnalysis } from "@/lib/mockData";
import { Search, TrendingUp, Target, Users, AlertTriangle, Star, DollarSign } from "lucide-react";

const Scouting = () => {
  return (
    <div className="min-h-screen bg-background">
      <div className="container py-8 space-y-8">
        <div className="space-y-2">
          <h1 className="text-4xl font-bold flex items-center gap-3">
            <Search className="h-10 w-10 text-primary" />
            Scouting & Transfer Analysis
          </h1>
          <p className="text-muted-foreground">Discover emerging talents and analyze transfer opportunities</p>
        </div>

        {/* Emerging Talents */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Star className="h-6 w-6 text-chart-1" />
            Emerging Talents
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {scoutingData.emergingTalents.map((talent) => (
              <Card key={talent.name} className="shadow-card border-border/50 hover:shadow-glow transition-all duration-300">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{talent.name}</CardTitle>
                      <p className="text-muted-foreground">{talent.currentTeam} • {talent.position}</p>
                    </div>
                    <div className="text-right">
                      <Badge variant="secondary" className="text-lg px-3 py-1 mb-2">
                        Age {talent.age}
                      </Badge>
                      <div className="flex items-center gap-1">
                        <DollarSign className="h-4 w-4 text-chart-4" />
                        <span className="font-bold">€{talent.marketValue}M</span>
                      </div>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-4">
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-medium">Potential Rating</span>
                    <div className="flex items-center gap-2">
                      <Progress value={talent.potential} className="w-20 h-2" />
                      <span className="font-bold">{talent.potential}/100</span>
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Strengths:</p>
                    <div className="flex flex-wrap gap-1">
                      {talent.strengths.map((strength) => (
                        <Badge key={strength} className="bg-chart-1/10 text-chart-1 text-xs">
                          {strength}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div>
                    <p className="text-sm font-medium mb-2">Areas to Develop:</p>
                    <div className="flex flex-wrap gap-1">
                      {talent.weaknesses.map((weakness) => (
                        <Badge key={weakness} className="bg-destructive/10 text-destructive text-xs">
                          {weakness}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <p className="text-sm">
                      <span className="font-medium">Scout Recommendation:</span> {talent.recommendation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Transfer Targets */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <Target className="h-6 w-6 text-chart-2" />
            Transfer Targets Analysis
          </h2>
          <div className="grid gap-6">
            {scoutingData.transferTargets.map((target) => (
              <Card key={target.player} className="shadow-card border-border/50">
                <CardHeader>
                  <div className="flex items-center justify-between">
                    <div>
                      <CardTitle className="text-xl">{target.player}</CardTitle>
                      <p className="text-muted-foreground">{target.currentTeam} • {target.position}</p>
                    </div>
                    <div className="text-right">
                      <div className="flex items-center gap-1 mb-2">
                        <DollarSign className="h-5 w-5 text-chart-4" />
                        <span className="text-2xl font-bold">€{target.marketValue}M</span>
                      </div>
                      <Badge variant="destructive" className="text-sm">
                        Premium Target
                      </Badge>
                    </div>
                  </div>
                </CardHeader>
                <CardContent className="space-y-6">
                  <div>
                    <h4 className="font-semibold mb-3">Team Suitability Analysis</h4>
                    <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
                      {Object.entries(target.suitability).map(([team, rating]) => (
                        <div key={team} className="p-4 rounded-lg bg-secondary">
                          <div className="flex items-center justify-between mb-2">
                            <span className="text-sm font-medium">{team}</span>
                            <Badge 
                              variant={rating > 8.5 ? "default" : rating > 7.5 ? "secondary" : "outline"}
                              className="text-sm"
                            >
                              {rating}/10
                            </Badge>
                          </div>
                          <Progress value={rating * 10} className="h-2" />
                        </div>
                      ))}
                    </div>
                  </div>
                  
                  <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                    <p className="text-sm">
                      <span className="font-medium">Transfer Analysis:</span> {target.recommendation}
                    </p>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>

        {/* Injury & Fitness Analysis */}
        <div className="space-y-4">
          <h2 className="text-2xl font-bold flex items-center gap-2">
            <AlertTriangle className="h-6 w-6 text-destructive" />
            Injury & Fitness Analysis
          </h2>
          <div className="grid gap-6 md:grid-cols-2">
            {/* Team Injury Reports */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <Users className="h-5 w-5 text-primary" />
                  Team Injury Reports
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {injuryAnalysis.teamInjuryReports.map((report) => (
                  <div key={report.team} className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{report.team}</h4>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={report.riskAssessment === "Low" ? "default" : report.riskAssessment === "Medium" ? "secondary" : "destructive"}
                          className="text-xs"
                        >
                          {report.riskAssessment} Risk
                        </Badge>
                        <span className="text-sm font-bold">{report.fitnessLevel}%</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Total Injuries</span>
                        <span className="font-bold">{report.totalInjuries}</span>
                      </div>
                      <Progress value={report.fitnessLevel} className="h-2" />
                    </div>
                    
                    {report.keyInjuries.length > 0 && (
                      <div className="mt-3">
                        <p className="text-sm font-medium mb-1">Key Injuries:</p>
                        <div className="space-y-1">
                          {report.keyInjuries.map((injury, index) => (
                            <p key={index} className="text-xs text-muted-foreground">• {injury}</p>
                          ))}
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </CardContent>
            </Card>

            {/* Player Fitness Trends */}
            <Card className="shadow-card border-border/50">
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="h-5 w-5 text-chart-2" />
                  Player Fitness Trends
                </CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                {injuryAnalysis.playerFitnessTrends.map((player) => (
                  <div key={player.player} className="p-4 rounded-lg bg-secondary">
                    <div className="flex items-center justify-between mb-3">
                      <h4 className="font-semibold">{player.player}</h4>
                      <div className="flex items-center gap-2">
                        <Badge 
                          variant={player.riskLevel === "Very Low" ? "default" : player.riskLevel === "Low" ? "secondary" : "destructive"}
                          className="text-xs"
                        >
                          {player.riskLevel}
                        </Badge>
                        <span className="text-sm font-bold">{player.fitnessLevel}%</span>
                      </div>
                    </div>
                    
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span>Fitness Level</span>
                        <span className="font-bold">{player.fitnessLevel}%</span>
                      </div>
                      <Progress value={player.fitnessLevel} className="h-2" />
                    </div>
                    
                    <div className="mt-3 space-y-1">
                      <p className="text-sm">
                        <span className="font-medium">Trend:</span> {player.trend}
                      </p>
                      <p className="text-xs text-muted-foreground">
                        <span className="font-medium">Last Injury:</span> {player.lastInjury}
                      </p>
                    </div>
                  </div>
                ))}
              </CardContent>
            </Card>
          </div>
        </div>

        {/* Scouting Recommendations */}
        <Card className="shadow-card border-border/50">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Search className="h-5 w-5 text-primary" />
              AI Scouting Recommendations
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="grid gap-4 md:grid-cols-2">
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">Short-term Targets</h4>
                <ul className="text-sm space-y-1">
                  <li>• Focus on players with low injury risk and high fitness levels</li>
                  <li>• Consider emerging talents with high potential ratings</li>
                  <li>• Evaluate team suitability scores before making offers</li>
                </ul>
              </div>
              <div className="p-4 rounded-lg bg-gradient-accent border border-primary/20">
                <h4 className="font-semibold mb-2">Long-term Strategy</h4>
                <ul className="text-sm space-y-1">
                  <li>• Invest in young players with high potential (90+)</li>
                  <li>• Monitor injury patterns and fitness trends</li>
                  <li>• Balance immediate needs with future development</li>
                </ul>
              </div>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
};

export default Scouting;
