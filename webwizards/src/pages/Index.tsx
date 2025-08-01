import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import heroImage from "@/assets/hero-image.jpg";
import { 
  Globe, 
  Smartphone, 
  Search, 
  Shield, 
  Users, 
  TrendingUp,
  CheckCircle,
  Star
} from "lucide-react";

const Index = () => {
  const services = [
    {
      icon: Globe,
      title: "Sites Vitrine",
      description: "Présentez votre activité avec élégance et professionnalisme"
    },
    {
      icon: Smartphone,
      title: "E-commerce",
      description: "Vendez en ligne avec une boutique performante et sécurisée"
    },
    {
      icon: Search,
      title: "Référencement SEO",
      description: "Optimisez votre visibilité sur les moteurs de recherche"
    },
    {
      icon: Shield,
      title: "Maintenance",
      description: "Gardez votre site sécurisé et à jour en permanence"
    }
  ];

  const testimonials = [
    {
      name: "Kouadio emmanuel",
      company: "Restaurant Le Gourmet",
      text: "Webwizards a transformé notre présence en ligne. Nos réservations ont augmenté de 150% !",
      rating: 5
    },
    {
      name: "Ekisi romaric",
      company: "Boutique Mode",
      text: "Site e-commerce parfait, interface intuitive. Nos ventes en ligne explosent !",
      rating: 5
    },
    {
      name: "Yao amani",
      company: "Cabinet d'avocat",
      text: "Équipe professionnelle, délais respectés. Je recommande vivement leurs services.",
      rating: 5
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="relative py-20 lg:py-32 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-accent/5"></div>
        <div className="container mx-auto px-4 relative">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
                Votre partenaire pour une 
                <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> présence digitale réussie</span>
              </h1>
              <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
                Nous créons des sites web sur mesure qui reflètent votre identité 
                et propulsent votre activité vers de nouveaux sommets.
              </p>
              <div className="flex flex-col sm:flex-row gap-4">
                <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
                  <Link to="/commander">Obtenir un devis gratuit</Link>
                </Button>
                <Button variant="outline" size="lg">
                  <Link to="/realisations">Voir nos réalisations</Link>
                </Button>
              </div>
            </div>
            <div className="relative">
              <img 
                src={heroImage} 
                alt="Agence création site web" 
                className="rounded-2xl shadow-2xl"
              />
              <div className="absolute -bottom-6 -right-6 bg-primary text-primary-foreground p-6 rounded-xl shadow-xl">
                <div className="text-2xl font-bold">500+</div>
                <div className="text-sm opacity-90">Sites créés</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Nos Services
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Des solutions web complètes adaptées à vos besoins spécifiques
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground">{service.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Pourquoi choisir Webwizards ?
              </h2>
              <div className="space-y-4">
                {[
                  "Design personnalisé et moderne",
                  "Optimisation SEO incluse",
                  "Site responsive sur tous supports",
                  "Accompagnement personnalisé",
                  "Maintenance et support technique",
                  "Délais de livraison respectés"
                ].map((feature, index) => (
                  <div key={index} className="flex items-center space-x-3">
                    <CheckCircle className="h-5 w-5 text-primary flex-shrink-0" />
                    <span className="text-foreground">{feature}</span>
                  </div>
                ))}
              </div>
            </div>
            <div className="grid grid-cols-2 gap-6">
              <div className="text-center p-6 bg-card rounded-xl shadow-sm">
                <Users className="h-12 w-12 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground">200+</div>
                <div className="text-muted-foreground">Clients satisfaits</div>
              </div>
              <div className="text-center p-6 bg-card rounded-xl shadow-sm">
                <TrendingUp className="h-12 w-12 text-primary mx-auto mb-3" />
                <div className="text-3xl font-bold text-foreground">95%</div>
                <div className="text-muted-foreground">Taux de satisfaction</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Ce que disent nos clients
            </h2>
            <p className="text-xl text-muted-foreground">
              Découvrez les témoignages de nos clients satisfaits
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    {[...Array(testimonial.rating)].map((_, i) => (
                      <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-4 italic">"{testimonial.text}"</p>
                  <div>
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground">{testimonial.company}</div>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Prêt à donner vie à votre projet ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Contactez-nous dès aujourd'hui pour un devis personnalisé et gratuit
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link to="/commander">Demander un devis</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Nous contacter</Link>
              </Button>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Index;
