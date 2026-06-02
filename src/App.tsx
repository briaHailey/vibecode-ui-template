import { motion } from "framer-motion";
import {
  ArrowRight,
  BarChart3,
  CheckCircle2,
  Clock3,
  Layers3,
  Sparkles,
  Wand2,
} from "lucide-react";
import {
  Area,
  AreaChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { toast } from "sonner";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";

const chartData = [
  { name: "Idea", score: 32 },
  { name: "Flow", score: 54 },
  { name: "UI", score: 72 },
  { name: "Demo", score: 91 },
];

const starterCards = [
  {
    title: "Ship the first screen",
    body: "Swap this copy for your concept, keep the layout, and you have a polished demo surface.",
    icon: Layers3,
  },
  {
    title: "Use strong defaults",
    body: "Buttons, cards, tabs, forms, icons, charts, motion, and toasts are wired up already.",
    icon: Wand2,
  },
  {
    title: "Move at interview speed",
    body: "No setup spiral. Run dev, edit App.tsx, and let the prototype find its shape.",
    icon: Clock3,
  },
];

function App() {
  return (
    <main className="min-h-screen overflow-hidden bg-[radial-gradient(circle_at_top_left,_rgba(59,130,246,0.18),_transparent_34%),linear-gradient(180deg,_#f8fafc_0%,_#eef5ff_100%)]">
      <section className="container flex min-h-screen flex-col gap-8 py-6 md:py-10">
        <nav className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary text-primary-foreground shadow-soft">
              <Sparkles className="h-5 w-5" />
            </div>
            <div>
              <p className="text-sm font-semibold">Vibecode UI Template</p>
              <p className="text-xs text-muted-foreground">React + Tailwind, ready now</p>
            </div>
          </div>
          <Badge variant="accent" className="hidden sm:inline-flex">
            5-minute prototype kit
          </Badge>
        </nav>

        <div className="grid flex-1 items-center gap-8 lg:grid-cols-[1.05fr_0.95fr]">
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="max-w-3xl"
          >
            <Badge variant="outline" className="mb-5 bg-white/70">
              Clone, run, start building
            </Badge>
            <h1 className="text-balance text-4xl font-bold tracking-normal text-slate-950 sm:text-5xl lg:text-6xl">
              Replace setup time with a working prototype surface.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-slate-600">
              This starter gives you enough structure to look intentional in an
              interview without trapping you in boilerplate. Edit the data,
              rename the offer, and make the idea visible.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                size="lg"
                onClick={() =>
                  toast.success("You're live. Now make the idea unmistakable.")
                }
              >
                Try the toast
                <ArrowRight className="h-4 w-4" />
              </Button>
              <Button size="lg" variant="outline" asChild>
                <a href="https://vite.dev" target="_blank" rel="noreferrer">
                  Vite docs
                </a>
              </Button>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.98 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.45, delay: 0.1 }}
            className="grid gap-4"
          >
            <Card className="shadow-soft">
              <CardHeader>
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <CardTitle>Prototype Pulse</CardTitle>
                    <CardDescription>Mock chart data for instant dashboard vibes.</CardDescription>
                  </div>
                  <BarChart3 className="h-5 w-5 text-primary" />
                </div>
              </CardHeader>
              <CardContent>
                <div className="h-56">
                  <ResponsiveContainer width="100%" height="100%">
                    <AreaChart data={chartData} margin={{ left: -24, right: 8 }}>
                      <defs>
                        <linearGradient id="score" x1="0" y1="0" x2="0" y2="1">
                          <stop offset="5%" stopColor="#2563eb" stopOpacity={0.34} />
                          <stop offset="95%" stopColor="#2563eb" stopOpacity={0} />
                        </linearGradient>
                      </defs>
                      <CartesianGrid strokeDasharray="3 3" stroke="#dbe3ef" />
                      <XAxis dataKey="name" stroke="#64748b" fontSize={12} tickLine={false} />
                      <YAxis hide domain={[0, 100]} />
                      <Tooltip />
                      <Area
                        type="monotone"
                        dataKey="score"
                        stroke="#2563eb"
                        strokeWidth={3}
                        fill="url(#score)"
                      />
                    </AreaChart>
                  </ResponsiveContainer>
                </div>
              </CardContent>
            </Card>

            <Tabs defaultValue="plan">
              <TabsList className="grid w-full grid-cols-3">
                <TabsTrigger value="plan">Plan</TabsTrigger>
                <TabsTrigger value="demo">Demo</TabsTrigger>
                <TabsTrigger value="ship">Ship</TabsTrigger>
              </TabsList>
              <TabsContent value="plan">
                <ActionPanel
                  title="Prototype Brief"
                  description="Turn your idea into one crisp promise."
                  value={68}
                />
              </TabsContent>
              <TabsContent value="demo">
                <ActionPanel
                  title="Interactive Moment"
                  description="Make one button, filter, form, or chart feel alive."
                  value={82}
                />
              </TabsContent>
              <TabsContent value="ship">
                <ActionPanel
                  title="Ready to Present"
                  description="Keep the page simple enough to explain in one breath."
                  value={94}
                />
              </TabsContent>
            </Tabs>
          </motion.div>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {starterCards.map((item) => (
            <Card key={item.title} className="bg-white/78 backdrop-blur">
              <CardHeader>
                <item.icon className="h-5 w-5 text-primary" />
                <CardTitle>{item.title}</CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-6 text-muted-foreground">{item.body}</p>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>
    </main>
  );
}

function ActionPanel({
  title,
  description,
  value,
}: {
  title: string;
  description: string;
  value: number;
}) {
  return (
    <Card className="bg-white/86">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <CheckCircle2 className="h-5 w-5 text-accent" />
          {title}
        </CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
      <CardContent className="grid gap-4">
        <div className="grid gap-2">
          <Label htmlFor="prototype-name">Prototype name</Label>
          <Input id="prototype-name" placeholder="Name the idea..." />
        </div>
        <Progress value={value} />
      </CardContent>
    </Card>
  );
}

export default App;
