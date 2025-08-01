import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { 
  Globe, 
  ShoppingCart, 
  User, 
  Settings,
  CheckCircle,
  Clock,
  Shield,
  Headphones
} from "lucide-react";

const CreationSiteWeb = () => {
  const services = [
    {
      icon: Globe,
      title: "Site Vitrine",
      description: "Présentez votre entreprise avec élégance",
      features: ["Design moderne", "Responsive", "SEO optimisé", "Contact intégré"],
      price: "À partir de 60 000 FCFA"
    },
    {
      icon: ShoppingCart,
      title: "Boutique en ligne",
      description: "Vendez vos produits sur internet",
      features: ["Paiement sécurisé", "Gestion stocks", "Interface admin", "Support client"],
      price: "À partir de 260 000 FCFA"
    },
    {
      icon: User,
      title: "Portfolio",
      description: "Mettez en valeur vos créations",
      features: ["Galerie photos", "Présentation projets", "CV en ligne", "Contact professionnel"],
      price: "À partir de 50 000 FCFA"
    },
    {
      icon: Settings,
      title: "Plateforme sur mesure",
      description: "Solution personnalisée selon vos besoins",
      features: ["Fonctionnalités spécifiques", "Base de données", "Espace membre", "API intégrées"],
      price: "Devis personnalisé"
    }
  ];

  const process = [
    {
      step: 1,
      title: "Consultation",
      description: "Analyse de vos besoins et définition du cahier des charges"
    },
    {
      step: 2,
      title: "Conception",
      description: "Création des maquettes et validation du design"
    },
    {
      step: 3,
      title: "Développement",
      description: "Réalisation technique et intégration des fonctionnalités"
    },
    {
      step: 4,
      title: "Tests & Livraison",
      description: "Vérifications complètes et mise en ligne"
    }
  ];

  const advantages = [
    {
      icon: CheckCircle,
      title: "Qualité garantie",
      description: "Design soigné et code optimisé pour une performance maximale"
    },
    {
      icon: Clock,
      title: "Délais respectés",
      description: "Livraison dans les temps grâce à notre méthode de travail éprouvée"
    },
    {
      icon: Shield,
      title: "Sécurité renforcée",
      description: "Protection contre les menaces et sauvegarde automatique"
    },
    {
      icon: Headphones,
      title: "Support continu",
      description: "Accompagnement personnalisé avant, pendant et après le projet"
    }
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Création de 
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> sites web</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Nous concevons des sites web sur mesure, alliant design moderne et performances techniques, 
              pour vous offrir une présence digitale qui vous ressemble et qui convertit.
            </p>
            <Button size="lg" className="bg-gradient-to-r from-primary to-accent hover:opacity-90">
              <Link to="/commander">Demander un devis gratuit</Link>
            </Button>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Nos Solutions Web
            </h2>
            <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
              Chaque projet est unique. Nous adaptons nos services à vos besoins spécifiques.
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {services.map((service, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mb-4">
                    <service.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{service.title}</h3>
                  <p className="text-muted-foreground mb-4">{service.description}</p>
                  <ul className="space-y-2 mb-4">
                    {service.features.map((feature, idx) => (
                      <li key={idx} className="flex items-center text-sm">
                        <CheckCircle className="h-4 w-4 text-primary mr-2 flex-shrink-0" />
                        {feature}
                      </li>
                    ))}
                  </ul>
                  <div className="text-lg font-semibold text-primary">{service.price}</div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Notre Processus
            </h2>
            <p className="text-xl text-muted-foreground">
              Une méthode éprouvée pour garantir le succès de votre projet
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {process.map((step, index) => (
              <div key={index} className="text-center">
                <div className="bg-primary text-primary-foreground w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold mx-auto mb-4">
                  {step.step}
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-2">{step.title}</h3>
                <p className="text-muted-foreground">{step.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Advantages Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Nos Engagements Qualité
            </h2>
            <p className="text-xl text-muted-foreground">
              Ce qui fait la différence dans notre approche
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {advantages.map((advantage, index) => (
              <Card key={index} className="text-center hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="bg-primary/10 w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-4">
                    <advantage.icon className="h-8 w-8 text-primary" />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">{advantage.title}</h3>
                  <p className="text-muted-foreground">{advantage.description}</p>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Approach Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Une approche personnalisée centrée sur vos besoins
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Design sur mesure</h3>
                  <p className="text-muted-foreground">
                    Chaque site est conçu spécifiquement pour refléter votre identité de marque 
                    et répondre aux attentes de votre audience cible.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Ergonomie optimale</h3>
                  <p className="text-muted-foreground">
                    Navigation intuitive et expérience utilisateur fluide pour maximiser 
                    l'engagement et les conversions.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">Suivi personnalisé</h3>
                  <p className="text-muted-foreground">
                    Accompagnement dédié tout au long du projet avec un interlocuteur unique 
                    pour garantir la réussite de votre site.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6">Inclus dans tous nos sites</h3>
              <ul className="space-y-3">
                {[
                  "Design responsive (mobile, tablette, desktop)",
                  "Optimisation SEO de base",
                  "Certificat SSL sécurisé",
                  "Formulaire de contact",
                  "Google Analytics intégré",
                  "Formation à l'administration",
                  "1 mois de support gratuit",
                  "Hébergement première année offerte"
                ].map((item, index) => (
                  <li key={index} className="flex items-center">
                    <CheckCircle className="h-5 w-5 text-primary mr-3 flex-shrink-0" />
                    <span className="text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Transformons votre vision en réalité digitale
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Discutons de votre projet et recevez une proposition personnalisée sous 24h
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link to="/commander">Obtenir un devis</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/realisations">Voir nos réalisations</Link>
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

export default CreationSiteWeb;