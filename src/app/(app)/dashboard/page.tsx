'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Progress } from '@/components/ui/progress';
import { List, ListItem } from '@/components/ui/list';
import { Badge } from '@/components/ui/badge';
import { studentProgress, learningTrendsData } from '@/lib/mock-data';
import { PageHeader } from '@/components/page-header';
import { ChartContainer, ChartTooltipContent } from '@/components/ui/chart';
import { Video, BookOpen, ClipboardCheck } from 'lucide-react';
import Image from 'next/image';
import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from 'recharts';
import { useCollection, useFirestore, useMemoFirebase } from '@/firebase';
import { collection, query, where } from 'firebase/firestore';
import { Skeleton } from '@/components/ui/skeleton';
import { useUser } from '@/firebase';

const activityIcons = {
  video: <Video className="h-5 w-5 text-accent" />,
  assessment: <ClipboardCheck className="h-5 w-5 text-green-500" />,
  exercise: <BookOpen className="h-5 w-5 text-blue-500" />,
};

const chartConfig = {
  'Time Spent (min)': {
    label: 'Time Spent (min)',
    color: 'hsl(var(--primary))',
  },
  'Quizzes Taken': {
    label: 'Quizzes Taken',
    color: 'hsl(var(--accent))',
  },
};

export default function DashboardPage() {
  const firestore = useFirestore();
  const { user, isUserLoading } = useUser();

  const coursesQuery = useMemoFirebase(() => {
    if (!firestore || !user) return null;
    return query(collection(firestore, 'courses'));
  }, [firestore, user]);

  const { data: courses, isLoading: coursesLoading } = useCollection(coursesQuery);
  const isLoading = isUserLoading || coursesLoading;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Welcome Back, Student!"
        description="Here's a snapshot of your learning journey."
      />
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        <Card>
          <CardHeader>
            <CardTitle>Overall Progress</CardTitle>
            <CardDescription>
              Your completion across all enrolled courses.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <div className="flex items-center justify-center space-x-4">
              <div className="h-32 w-32">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={[
                        { name: 'Completed', value: 70 },
                        { name: 'Remaining', value: 30 },
                      ]}
                      cx="50%"
                      cy="50%"
                      innerRadius={40}
                      outerRadius={60}
                      dataKey="value"
                      startAngle={90}
                      endAngle={450}
                    >
                      <Cell fill="hsl(var(--primary))" />
                      <Cell fill="hsl(var(--muted))" />
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div className="flex flex-col">
                <span className="font-headline text-4xl font-bold">70%</span>
                <span className="text-muted-foreground">Completed</span>
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardHeader>
            <CardTitle>Assessments</CardTitle>
            <CardDescription>Your recent quiz and test scores.</CardDescription>
          </CardHeader>
          <CardContent>
            <List>
              {studentProgress.assessments.slice(0, 3).map(assessment => (
                <ListItem key={assessment.id} className="flex justify-between">
                  <span>{assessment.title}</span>
                  <Badge
                    variant={assessment.score > 80 ? 'default' : 'secondary'}
                  >
                    {assessment.score}%
                  </Badge>
                </ListItem>
              ))}
            </List>
          </CardContent>
        </Card>
        <Card className="lg:col-span-1">
          <CardHeader>
            <CardTitle>Activity Feed</CardTitle>
            <CardDescription>Your recent activities.</CardDescription>
          </CardHeader>
          <CardContent>
            <ul className="space-y-4">
              {studentProgress.activity.map(item => (
                <li key={item.id} className="flex items-start space-x-3">
                  <div className="mt-1 flex-shrink-0">
                    {activityIcons[item.type as keyof typeof activityIcons]}
                  </div>
                  <div>
                    <p className="text-sm">{item.description}</p>
                    <p className="text-xs text-muted-foreground">
                      {item.timestamp}
                    </p>
                  </div>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-5">
        <Card className="lg:col-span-3">
          <CardHeader>
            <CardTitle>Current Courses</CardTitle>
            <CardDescription>Continue your learning journey.</CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {isLoading && [...Array(3)].map((_, i) => (
              <div key={i} className="flex items-center gap-4 rounded-lg p-2">
                <Skeleton className="h-[75px] w-[100px] rounded-md" />
                <div className="flex-1 space-y-2">
                  <Skeleton className="h-4 w-3/4" />
                  <Skeleton className="h-3 w-1/2" />
                  <Skeleton className="h-2 w-full" />
                </div>
              </div>
            ))}
            {!isLoading && courses?.map((course: any) => (
              <div
                key={course.id}
                className="flex items-center gap-4 rounded-lg p-2 transition-colors hover:bg-muted/50"
              >
                <Image
                  src={`https://picsum.photos/seed/${course.id}/100/75`}
                  alt={course.name}
                  width={100}
                  height={75}
                  className="rounded-md"
                  data-ai-hint="abstract texture"
                />
                <div className="flex-1">
                  <h3 className="font-semibold">{course.name}</h3>
                  <p className="text-sm text-muted-foreground">
                    {course.subject || 'N/A'}
                  </p>
                  <div className="mt-1 flex items-center gap-2">
                    <Progress value={course.progress || 0} className="h-2 w-full" />
                    <span className="text-xs font-semibold text-muted-foreground">
                      {course.progress || 0}%
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card className="lg:col-span-2">
          <CardHeader>
            <CardTitle>Learning Trends</CardTitle>
            <CardDescription>
              Your activity over the last 7 days.
            </CardDescription>
          </CardHeader>
          <CardContent>
            <ChartContainer config={chartConfig} className="h-64 w-full">
              <BarChart data={learningTrendsData} accessibilityLayer>
                <CartesianGrid vertical={false} />
                <XAxis
                  dataKey="date"
                  tickLine={false}
                  axisLine={false}
                  tickMargin={8}
                />
                <YAxis
                  yAxisId="left"
                  orientation="left"
                  stroke="hsl(var(--primary))"
                />
                <YAxis
                  yAxisId="right"
                  orientation="right"
                  stroke="hsl(var(--accent))"
                />
                <Tooltip content={<ChartTooltipContent />} />
                <Bar
                  dataKey="Time Spent (min)"
                  fill="hsl(var(--primary))"
                  radius={4}
                  yAxisId="left"
                />
                <Bar
                  dataKey="Quizzes Taken"
                  fill="hsl(var(--accent))"
                  radius={4}
                  yAxisId="right"
                />
              </BarChart>
            </ChartContainer>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
