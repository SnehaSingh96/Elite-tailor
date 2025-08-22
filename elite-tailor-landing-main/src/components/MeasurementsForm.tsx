
import { useState, useEffect } from 'react';
import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { z } from 'zod';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { useToast } from '@/components/ui/use-toast';

const measurementsSchema = z.object({
  neck: z.string().min(1, { message: "Required" }),
  chest: z.string().min(1, { message: "Required" }),
  waist: z.string().min(1, { message: "Required" }),
  hips: z.string().min(1, { message: "Required" }),
  shoulder: z.string().min(1, { message: "Required" }),
  sleeveLength: z.string().min(1, { message: "Required" }),
  inseam: z.string().min(1, { message: "Required" }),
  outseam: z.string().min(1, { message: "Required" }),
});

type MeasurementsValues = z.infer<typeof measurementsSchema>;

const MeasurementsForm = () => {
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();
  
  const form = useForm<MeasurementsValues>({
    resolver: zodResolver(measurementsSchema),
    defaultValues: {
      neck: "",
      chest: "",
      waist: "",
      hips: "",
      shoulder: "",
      sleeveLength: "",
      inseam: "",
      outseam: "",
    },
  });

  useEffect(() => {
    // Try to load saved measurements
    const savedMeasurements = localStorage.getItem('eliteTailorMeasurements');
    if (savedMeasurements) {
      try {
        const measurements = JSON.parse(savedMeasurements);
        form.reset(measurements);
      } catch (error) {
        console.error('Failed to parse measurements:', error);
      }
    }
  }, [form]);

  const onSubmit = async (values: MeasurementsValues) => {
    setIsLoading(true);
    try {
      // Simulate API call
      await new Promise(resolve => setTimeout(resolve, 1000));
      // Save to localStorage for demo purposes
      localStorage.setItem('eliteTailorMeasurements', JSON.stringify(values));
      toast({
        title: "Success",
        description: "Your measurements have been saved",
      });
    } catch (error) {
      console.error('Error saving measurements:', error);
      toast({
        title: "Error",
        description: "Failed to save measurements",
        variant: "destructive",
      });
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <FormField
            control={form.control}
            name="neck"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Neck (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="15.5" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="chest"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Chest (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="40" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="waist"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Waist (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="34" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="hips"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Hips (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="38" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="shoulder"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Shoulder Width (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="18" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="sleeveLength"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Sleeve Length (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="25" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="inseam"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Inseam (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="32" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
          <FormField
            control={form.control}
            name="outseam"
            render={({ field }) => (
              <FormItem>
                <FormLabel>Outseam (in.)</FormLabel>
                <FormControl>
                  <Input type="text" placeholder="42" {...field} />
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        </div>
        <div className="flex justify-end">
          <Button type="submit" disabled={isLoading}>
            {isLoading ? "Saving..." : "Save Measurements"}
          </Button>
        </div>
      </form>
    </Form>
  );
};

export default MeasurementsForm;
