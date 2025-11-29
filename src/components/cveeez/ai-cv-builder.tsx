"use client";

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';
import { useState } from 'react';
import { Loader2, Sparkles, Clipboard } from 'lucide-react';

import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Textarea } from '@/components/ui/textarea';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { aiCVBuilder, AiCVBuilderInput } from '@/ai/flows/ai-cv-builder';
import { useToast } from '@/hooks/use-toast';

const formSchema = z.object({
  skills: z.string().min(10, 'Please list at least a few skills.'),
  experience: z.string().min(50, 'Please provide a detailed description of your experience.'),
  stylePreferences: z.string().optional(),
});

export default function AICVBuilder() {
  const [generatedCV, setGeneratedCV] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      skills: '',
      experience: '',
      stylePreferences: 'Modern and clean, one-page format.',
    },
  });

  async function onSubmit(values: z.infer<typeof formSchema>) {
    setIsLoading(true);
    setGeneratedCV('');
    try {
      const result = await aiCVBuilder(values as AiCVBuilderInput);
      setGeneratedCV(result.cv);
    } catch (error) {
      console.error('Error generating CV:', error);
      toast({
        title: "Error",
        description: "Failed to generate CV. Please try again.",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  }

  const copyToClipboard = () => {
    navigator.clipboard.writeText(generatedCV).then(() => {
        toast({
            title: "Copied!",
            description: "CV content copied to clipboard.",
        });
    });
  }

  return (
    <div className="container">
      <Card>
        <CardHeader className="text-center">
          <CardTitle className="font-headline text-3xl font-bold">AI CV Builder</CardTitle>
          <CardDescription className="text-lg">
            Let our AI craft a professional CV for you in seconds.
          </CardDescription>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
                <FormField
                  control={form.control}
                  name="skills"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Skills</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., React, Next.js, Project Management, SEO..." {...field} rows={4} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="experience"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Your Experience</FormLabel>
                      <FormControl>
                        <Textarea placeholder="Describe your professional background, roles, and achievements." {...field} rows={8} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <FormField
                  control={form.control}
                  name="stylePreferences"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Style Preferences (Optional)</FormLabel>
                      <FormControl>
                        <Textarea placeholder="e.g., Professional, creative, one-page, two-column..." {...field} />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button type="submit" disabled={isLoading} className="w-full">
                  {isLoading ? (
                    <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                  ) : (
                    <Sparkles className="mr-2 h-4 w-4 icon-animate" />
                  )}
                  Generate CV
                </Button>
              </form>
            </Form>

            <div className="relative">
              <h3 className="mb-2 text-lg font-semibold">Generated CV</h3>
              <Card className="h-[500px] overflow-auto">
                <CardContent className="p-4">
                  {isLoading && (
                    <div className="flex h-full items-center justify-center text-muted-foreground">
                      <Loader2 className="mr-2 h-8 w-8 animate-spin" />
                      <span>Generating your CV...</span>
                    </div>
                  )}
                  {generatedCV && (
                    <>
                    <Button onClick={copyToClipboard} variant="ghost" size="icon" className="absolute top-0 right-0 m-2">
                        <Clipboard className="h-4 w-4 icon-animate" />
                    </Button>
                    <pre className="whitespace-pre-wrap font-body text-sm">{generatedCV}</pre>
                    </>
                  )}
                  {!isLoading && !generatedCV && (
                     <div className="flex h-full items-center justify-center text-center text-muted-foreground">
                        <p>Your generated CV will appear here. <br/> Fill out the form to get started.</p>
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
