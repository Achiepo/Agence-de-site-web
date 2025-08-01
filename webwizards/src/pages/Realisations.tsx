import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import portfolio1 from "@/assets/portfolio-1.jpg";
import portfolio2 from "@/assets/portfolio-2.jpg";
import portfolio3 from "@/assets/portfolio-3.jpg";
import { 
  ExternalLink, 
  Calendar,
  Globe,
  ShoppingCart,
  User,
  Star,
  Quote
} from "lucide-react";

const Realisations = () => {
  const projects = [
    {
      id: 1,
      title: "Boutique Mode Élégance",
      category: "E-commerce",
      image: portfolio1,
      description: "Site e-commerce complet avec système de paiement intégré et gestion des stocks en temps réel.",
      technologies: ["React", "Node.js", "MongoDB"],
      date: "2024",
      icon: ShoppingCart,
      results: "Augmentation des ventes de 250% en 6 mois"
    },
    {
      id: 2,
      title: "Restaurant Le Gourmet",
      category: "Site Vitrine",
      image: portfolio2,
      description: "Site vitrine avec système de réservation en ligne et menu interactif pour un restaurant gastronomique.",
      technologies: ["WordPress", "CSS3", "JavaScript", "nextjs"],
      date: "2024",
      icon: Globe,
      results: "150% d'augmentation des réservations"
    },
    {
      id: 3,
      title: "Cabinet Avocat & Associés",
      category: "Corporate",
      image: portfolio3,
      description: "Site professionnel pour cabinet d'avocats avec prise de rendez-vous et présentation des services juridiques.",
      technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
      date: "2023",
      icon: User,
      results: "300% d'augmentation des demandes de consultation"
    }
  ];

  const testimonials = [
    {
      name: "Kobenan essan",
      company: "Restaurant Le Gourmet",
      text: "Webwizards a complètement transformé notre présence en ligne. Le site est magnifique et nos réservations ont explosé ! travail professionnel et à l'écoute.",
      rating: 5,
      project: "Site vitrine avec réservation"
    },
    {
      name: "Tra-bi marc",
      company: "Boutique Mode Élégance",
      text: "Grâce au site e-commerce créé par Webwizards, nos ventes en ligne représentent maintenant 60% de notre chiffre d'affaires. Interface intuitive et support excellent.",
      rating: 5,
      project: "Boutique en ligne"
    },
    {
      name: "Yao amani",
      company: "Cabinet Avocat & Associés",
      text: "Un travail remarquable ! Le site reflète parfaitement notre sérieux et notre expertise. Les délais ont été respectés et l'accompagnement était exceptionnel.",
      rating: 5,
      project: "Site corporate"
    }
  ];

  const stats = [
    { number: "500+", label: "Sites créés" },
    { number: "200+", label: "Clients satisfaits" },
    { number: "95%", label: "Taux de satisfaction" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 lg:py-32 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Nos 
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> réalisations</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Découvrez une sélection de nos projets les plus réussis. 
              Chaque site web illustre notre savoir-faire et notre capacité à transformer vos idées en réalité digitale.
            </p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-12">
              {stats.map((stat, index) => (
                <div key={index} className="text-center">
                  <div className="text-3xl lg:text-4xl font-bold text-primary mb-2">{stat.number}</div>
                  <div className="text-muted-foreground">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Portfolio Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Portfolio Sélectionné
            </h2>
            <p className="text-xl text-muted-foreground">
              Quelques exemples de sites web que nous avons créés avec passion
            </p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {projects.map((project) => (
              <Card key={project.id} className="overflow-hidden hover:shadow-xl transition-shadow group">
                <div className="relative overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-64 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute top-4 left-4">
                    <Badge variant="secondary" className="bg-background/90">
                      <project.icon className="h-4 w-4 mr-1" />
                      {project.category}
                    </Badge>
                  </div>
                  <div className="absolute top-4 right-4">
                    <Badge variant="outline" className="bg-background/90">
                      <Calendar className="h-4 w-4 mr-1" />
                      {project.date}
                    </Badge>
                  </div>
                </div>
                <CardContent className="p-6">
                  <h3 className="text-xl font-semibold text-foreground mb-2">{project.title}</h3>
                  <p className="text-muted-foreground mb-4">{project.description}</p>
                  
                  <div className="mb-4">
                    <div className="text-sm font-medium text-foreground mb-2">Technologies utilisées :</div>
                    <div className="flex flex-wrap gap-2">
                      {project.technologies.map((tech, index) => (
                        <Badge key={index} variant="outline" className="text-xs">
                          {tech}
                        </Badge>
                      ))}
                    </div>
                  </div>
                  
                  <div className="bg-secondary/50 p-3 rounded-lg mb-4">
                    <div className="text-sm font-medium text-foreground mb-1">Résultats obtenus :</div>
                    <div className="text-sm text-primary font-medium">{project.results}</div>
                  </div>
                  
                  <Button variant="outline" className="w-full group">
                    Voir les détails
                    <ExternalLink className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-20 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-4">
              Témoignages Clients
            </h2>
            <p className="text-xl text-muted-foreground">
              Ce que nos clients pensent de notre travail
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {testimonials.map((testimonial, index) => (
              <Card key={index} className="hover:shadow-lg transition-shadow">
                <CardContent className="p-6">
                  <div className="flex mb-4">
                    <Quote className="h-8 w-8 text-primary/30 mr-2" />
                    <div className="flex">
                      {[...Array(testimonial.rating)].map((_, i) => (
                        <Star key={i} className="h-5 w-5 text-yellow-400 fill-current" />
                      ))}
                    </div>
                  </div>
                  <p className="text-muted-foreground mb-6 italic leading-relaxed">
                    "{testimonial.text}"
                  </p>
                  <div className="border-t pt-4">
                    <div className="font-semibold text-foreground">{testimonial.name}</div>
                    <div className="text-sm text-muted-foreground mb-1">{testimonial.company}</div>
                    <Badge variant="secondary" className="text-xs">
                      {testimonial.project}
                    </Badge>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* Process & Expertise */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            <div>
              <h2 className="text-3xl lg:text-4xl font-bold text-foreground mb-6">
                Notre savoir-faire et diversité
              </h2>
              <div className="space-y-6">
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                    <Globe className="h-6 w-6 text-primary mr-2" />
                    Sites vitrine professionnels
                  </h3>
                  <p className="text-muted-foreground">
                    Création de sites élégants pour présenter votre entreprise, vos services et 
                    renforcer votre crédibilité en ligne.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                    <ShoppingCart className="h-6 w-6 text-primary mr-2" />
                    Boutiques e-commerce performantes
                  </h3>
                  <p className="text-muted-foreground">
                    Développement de plateformes de vente en ligne complètes avec gestion des stocks, 
                    paiements sécurisés et tableau de bord administrateur.
                  </p>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2 flex items-center">
                    <User className="h-6 w-6 text-primary mr-2" />
                    Solutions sur mesure
                  </h3>
                  <p className="text-muted-foreground">
                    Création d'applications web personnalisées répondant à des besoins spécifiques 
                    avec fonctionnalités avancées et intégrations tierces.
                  </p>
                </div>
              </div>
            </div>
            <div className="bg-card p-8 rounded-2xl shadow-lg">
              <h3 className="text-2xl font-bold text-foreground mb-6">Secteurs d'activité</h3>
              <div className="grid grid-cols-2 gap-4">
                {[
                  "Restauration",
                  "Mode & Beauté",
                  "Services professionnels",
                  "Santé & Bien-être",
                  "Immobilier",
                  "Artisanat",
                  "Technologies",
                  "Associations"
                ].map((sector, index) => (
                  <div key={index} className="flex items-center p-3 bg-secondary/50 rounded-lg">
                    <div className="w-2 h-2 bg-primary rounded-full mr-3"></div>
                    <span className="text-foreground font-medium">{sector}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="bg-gradient-to-r from-primary to-accent rounded-2xl p-12 text-center text-primary-foreground">
            <h2 className="text-3xl lg:text-4xl font-bold mb-4">
              Votre projet sera-t-il notre prochaine réussite ?
            </h2>
            <p className="text-xl mb-8 opacity-90">
              Rejoignez nos clients satisfaits et donnez vie à votre projet web
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Button size="lg" variant="secondary">
                <Link to="/commander">Demander un devis</Link>
              </Button>
              <Button size="lg" variant="outline" className="border-primary-foreground text-primary-foreground hover:bg-primary-foreground hover:text-primary">
                <Link to="/contact">Discuter de mon projet</Link>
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

export default Realisations;