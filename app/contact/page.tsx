"use client";

import React from "react";
import { zodResolver } from "@hookform/resolvers/zod";
import { useForm } from "react-hook-form";
import { z } from "zod";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Button } from "@/components/ui/button";
import { Send } from "lucide-react";
import { toast } from "sonner";
import FadeIn from "@/components/FadeIn";

const formSchema = z.object({
  username: z.string().min(2, {
    message: "Nama harus miniimal 2 karakter, bro.",
  }),
  email: z.string().email({
    message: "Email ggak valid nih",
  }),
  message: z.string().min(10, {
    message: "Pesan kependekan, minimal 10 karakter ya.",
  }),
});

const ContactPage = () => {
  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      username: "",
      email: "",
      message: "",
    },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    toast.success("Pesan Terkirim!", {
      description: `Halo ${values.username}, admin kami akan segera membalas via Email.`,
      action: {
        label: "Oke",
        onClick: () => console.log("Undo"),
      },
    });
  }

  return (
    <>
      <FadeIn>
        <div className="container mx-auto px-4 py-12 md:py-24 max-w-2xl">
          <div className="m-8 space-y-2 text-center">
            <h1 className="text-3xl font-bold font-sans">Hubungi kami</h1>
            <p className="text-muted-foreground font-sans">
              Punya pertanyaan soal sttok beras atau mau jadi reseller? Isi form
              di bawah.
            </p>
          </div>

          <div className="p-6 border rounded-lg shadow-sm bg-card">
            <Form {...form}>
              <form
                onSubmit={form.handleSubmit(onSubmit)}
                className="space-y-6"
              >
                {/* input nama */}
                <FormField
                  control={form.control}
                  name="username"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Nama Lengkap</FormLabel>
                      <FormControl>
                        <Input placeholder="Nama kamu" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* input email */}
                <FormField
                  control={form.control}
                  name="email"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Email</FormLabel>
                      <FormControl>
                        <Input placeholder="emailkamu@gmail.com" {...field} />
                      </FormControl>
                    </FormItem>
                  )}
                />

                {/* textarea pesan */}
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel>Pesan</FormLabel>
                      <FormControl>
                        <Textarea
                          placeholder="Mau tanya harga grosirr dong..."
                          className="resize-none h-32"
                          {...field}
                        />
                      </FormControl>
                    </FormItem>
                  )}
                />

                <Button type="submit" className="w-full gap-2">
                  <Send className="w-4 h-4" /> Kirim Pesan
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </FadeIn>
    </>
  );
};

export default ContactPage;
