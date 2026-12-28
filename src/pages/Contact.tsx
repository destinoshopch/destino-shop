import { useState } from "react";
import { Header } from "@/components/Header";
import { Footer } from "@/components/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import { Mail, MapPin, Phone } from "lucide-react";
import { toast } from "sonner";
import { usePageTranslation } from "@/lib/usePageTranslation";

const Contact = () => {
  const { tp } = usePageTranslation();
  const [formData, setFormData] = useState({ name: "", email: "", subject: "", message: "", company: "" });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.company.trim()) return;

    const name = formData.name.trim().slice(0, 80);
    const email = formData.email.trim().slice(0, 120);
    const subject = formData.subject.trim().slice(0, 120);
    const message = formData.message.trim().slice(0, 2000);
    if (!name || !email.includes("@") || !subject || !message) return;

    const body = `${message}\n\n${name}\n${email}`;
    window.location.href = `mailto:destinoshop@gmail.com?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    toast.success(tp("contact", "successMsg"), { description: tp("contact", "successDesc") });
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  return (
    <div className="min-h-screen flex flex-col">
      <Header />
      <main id="conteudo" className="flex-1">
        <section className="bg-secondary section-pad-y">
          <div className="container-shop">
            <div className="mx-auto max-w-3xl text-center">
              <h1 className="heading-page">{tp("contact", "title")}</h1>
              <p className="text-lead mt-4 text-muted-foreground md:mt-5">{tp("contact", "subtitle")}</p>
            </div>
          </div>
        </section>

        <section className="section-pad-y">
          <div className="container-shop">
            <div className="grid grid-cols-1 gap-10 lg:grid-cols-2 lg:gap-12">
              <div>
                <h2 className="heading-section mb-6">{tp("contact", "formTitle")}</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <input
                    name="company"
                    value={formData.company}
                    onChange={handleChange}
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="hidden"
                  />
                  <div>
                    <Label htmlFor="name">{tp("contact", "nameLabel")}</Label>
                    <Input id="name" name="name" value={formData.name} onChange={handleChange} required maxLength={80} placeholder={tp("contact", "namePlaceholder")} className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="email">{tp("contact", "emailLabel")}</Label>
                    <Input id="email" name="email" type="email" value={formData.email} onChange={handleChange} required maxLength={120} placeholder="seu@email.com" className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="subject">{tp("contact", "subjectLabel")}</Label>
                    <Input id="subject" name="subject" value={formData.subject} onChange={handleChange} required maxLength={120} placeholder={tp("contact", "subjectPlaceholder")} className="mt-2" />
                  </div>
                  <div>
                    <Label htmlFor="message">{tp("contact", "messageLabel")}</Label>
                    <Textarea id="message" name="message" value={formData.message} onChange={handleChange} required maxLength={2000} placeholder={tp("contact", "messagePlaceholder")} rows={6} className="mt-2" />
                  </div>
                  <Button type="submit" size="lg" className="w-full">{tp("contact", "sendButton")}</Button>
                </form>
              </div>

              <div>
                <h2 className="heading-section mb-6">{tp("contact", "infoTitle")}</h2>
                <div className="space-y-5">
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"><MapPin className="h-6 w-6 text-primary" /></div>
                    <div><h3 className="font-semibold mb-1">{tp("contact", "addressLabel")}</h3><p className="text-muted-foreground">{tp("footerExtra", "address")}</p></div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"><Phone className="h-6 w-6 text-primary" /></div>
                    <div><h3 className="font-semibold mb-1">{tp("contact", "phoneLabel")}</h3><a href="https://wa.me/41766277177" target="_blank" rel="noopener noreferrer" className="text-muted-foreground hover:text-primary">+41 76 627 71 77</a></div>
                  </div>
                  <div className="flex gap-4">
                    <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center flex-shrink-0"><Mail className="h-6 w-6 text-primary" /></div>
                    <div><h3 className="font-semibold mb-1">{tp("contact", "emailContactLabel")}</h3><a href="mailto:contato@destinoshop.ch" className="text-muted-foreground hover:text-primary">contato@destinoshop.ch</a></div>
                  </div>
                </div>

                <div className="mt-12 p-6 bg-secondary rounded-2xl">
                  <h3 className="font-semibold text-lg mb-4">{tp("contact", "hoursTitle")}</h3>
                  <div className="space-y-2 text-sm text-muted-foreground">
                    <p><strong>{tp("contact", "monFri")}:</strong> 9:00 - 18:00</p>
                    <p><strong>{tp("contact", "sat")}:</strong> 10:00 - 14:00</p>
                    <p><strong>{tp("contact", "sun")}:</strong> {tp("contact", "closed")}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </div>
  );
};

export default Contact;
