"use client";

import { useState, useTransition } from 'react';
import { enhancePortfolioDescription } from '@/ai/flows/enhance-portfolio-descriptions';
import type { EnhancePortfolioDescriptionOutput } from '@/ai/schemas/enhance-portfolio-descriptions';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
} from '@/components/ui/dialog';
import { Textarea } from '@/components/ui/textarea';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Sparkles, Loader2, Wand2 } from 'lucide-react';
import { Separator } from './ui/separator';

type AiEnhancerProps = {
  initialDescription: string;
};

export default function AiEnhancer({ initialDescription }: AiEnhancerProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [description, setDescription] = useState(initialDescription);
  const [targetAudience, setTargetAudience] = useState('');
  const [result, setResult] = useState<EnhancePortfolioDescriptionOutput | null>(null);
  const [isPending, startTransition] = useTransition();

  const handleEnhance = () => {
    startTransition(async () => {
      const res = await enhancePortfolioDescription({ description, targetAudience });
      setResult(res);
    });
  };

  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger asChild>
        <Button variant="secondary" className="w-full">
          <Sparkles className="mr-2 h-4 w-4" />
          Enhance with AI
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-[600px]">
        <DialogHeader>
          <DialogTitle className="flex items-center gap-2">
            <Wand2 className="h-5 w-5 text-accent" />
            AI Content Improver
          </DialogTitle>
          <DialogDescription>
            Refine your project description to better resonate with your audience.
          </DialogDescription>
        </DialogHeader>
        <div className="grid gap-4 py-4">
          <div className="grid gap-2">
            <Label htmlFor="description">Original Description</Label>
            <Textarea
              id="description"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              rows={5}
            />
          </div>
          <div className="grid gap-2">
            <Label htmlFor="audience">Target Audience (Optional)</Label>
            <Input
              id="audience"
              placeholder="e.g., Recruiters, Potential Clients, Tech Enthusiasts"
              value={targetAudience}
              onChange={(e) => setTargetAudience(e.target.value)}
            />
          </div>
        </div>

        {isPending && (
          <div className="flex items-center justify-center rounded-lg border p-8">
            <Loader2 className="mr-2 h-8 w-8 animate-spin text-accent" />
            <p className="text-muted-foreground">Enhancing your text...</p>
          </div>
        )}

        {result && !isPending && (
          <div className="space-y-4 rounded-lg border p-4">
            <div>
              <h4 className="font-semibold text-primary">Enhanced Description</h4>
              <p className="mt-1 text-sm text-foreground/90">{result.enhancedDescription}</p>
            </div>
            <Separator />
            <div>
                <h4 className="font-semibold text-primary">Explanation</h4>
                <p className="mt-1 text-sm text-foreground/90">{result.explanation}</p>
            </div>
          </div>
        )}

        <DialogFooter>
          <Button type="button" onClick={handleEnhance} disabled={isPending}>
            {isPending ? (
              <>
                <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                Enhancing...
              </>
            ) : (
              'Enhance Description'
            )}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
