'use client';

import { PageHeader } from '@/components/page-header';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { recommendations } from '@/lib/mock-data';
import { Video, BookOpen, ClipboardCheck, ArrowRight } from 'lucide-react';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';

const contentIcons = {
  video: <Video className="h-6 w-6 text-primary" />,
  exercise: <BookOpen className="h-6 w-6 text-accent" />,
  assessment: <ClipboardCheck className="h-6 w-6 text-green-500" />,
};

export default function RecommendationsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Personalized Recommendations"
        description="AI-curated content to help you achieve your learning goals."
        actions={
          <div className="flex items-center gap-2">
            <span className="text-sm font-medium text-muted-foreground">Difficulty:</span>
            <Select defaultValue="intermediate">
              <SelectTrigger className="w-40">
                <SelectValue placeholder="Adjust difficulty" />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="beginner">Beginner</SelectItem>
                <SelectItem value="intermediate">Intermediate</SelectItem>
                <SelectItem value="advanced">Advanced</SelectItem>
              </SelectContent>
            </Select>
          </div>
        }
      />
      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {recommendations.map(item => (
          <Card key={item.id} className="flex flex-col">
            <CardHeader>
              <div className="flex items-start justify-between">
                <div>
                    <CardTitle className="text-lg">{item.title}</CardTitle>
                    <CardDescription className="mt-1">{item.type.charAt(0).toUpperCase() + item.type.slice(1)}</CardDescription>
                </div>
                <div className="flex-shrink-0">{contentIcons[item.type as keyof typeof contentIcons]}</div>
              </div>
            </CardHeader>
            <CardContent className="flex-grow">
              <p className="text-sm text-muted-foreground">{item.description}</p>
            </CardContent>
            <div className="p-6 pt-0 flex justify-between items-center">
                <Badge variant="outline">{item.difficulty}</Badge>
                <Button variant="ghost" size="sm">
                    Start <ArrowRight className="ml-2 h-4 w-4" />
                </Button>
            </div>
          </Card>
        ))}
      </div>
    </div>
  );
}
