import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Checkbox } from "@/components/ui/checkbox";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import WhatsAppFloat from "@/components/WhatsAppFloat";
import { useToast } from "@/hooks/use-toast";
import { 
  Globe, 
  ShoppingCart, 
  User, 
  Settings,
  CheckCircle,
  Clock,
  FileText,
  Lightbulb
} from "lucide-react";

const Commander = () => {
  const { toast } = useToast();
  const [formData, setFormData] = useState({
    nom: "",
    prenom: "",
    email: "",
    telephone: "",
    entreprise: "",
    typeProjet: "",
    budget: "",
    delai: "",
    description: "",
    fonctionnalites: [],
    servicesComplementaires: []
  });

  const typesProjet = [
    { value: "vitrine", label: "Site vitrine", icon: Globe, price: "60 000 FCFA" },
    { value: "ecommerce", label: "Boutique en ligne", icon: ShoppingCart, price: "260 000 FCFA" },
    { value: "portfolio", label: "Portfolio", icon: User, price: "50 000 FCFA" },
    { value: "surmesure", label: "Solution sur mesure", icon: Settings, price: "Devis personnalisé" }
  ];

  const fonctionnalitesOptions = [
    "Formulaire de contact",
    "Galerie photos/vidéos",
    "Blog/Actualités",
    "Système de réservation",
    "Paiement en ligne",
    "Espace membre",
    "Multilingue",
  ];

  const servicesComplementaires = [
    { label: "Maintenance mensuelle", price: "25 000 FCFA/mois" },
    { label: "Optimisation SEO avancée", price: "150 000 FCFA" },
    { label: "Formation personnalisée", price: "100 000 FCFA" },
    { label: "Refonte graphique", price: "200 000 FCFA" },
    { label: "Rédaction de contenu", price: "150 000 FCFA" },
    { label: "Hébergement premium", price: "55 000 FCFA/an" }
  ];

  const budgetRanges = [
    "Moins de 500 000 FCFA",
    "500 000 - 1 250 000 FCFA",
    "1 250 000 - 2 500 000 FCFA",
    "2 500 000 - 5 000 000 FCFA",
    "Plus de 5 000 000 FCFA"
  ];

  const delaiOptions = [
    "Moins d'1 mois",
    "1-2 mois",
    "2-3 mois",
    "3-6 mois",
    "Plus de 6 mois"
  ];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    // Validation simple
    if (!formData.nom || !formData.email || !formData.typeProjet) {
      toast({
        title: "Erreur",
        description: "Veuillez remplir tous les champs obligatoires.",
        variant: "destructive"
      });
      return;
    }

    toast({
      title: "Demande envoyée !",
      description: "Nous vous répondrons dans les 24h avec une proposition personnalisée."
    });

    // Reset form
    setFormData({
      nom: "",
      prenom: "",
      email: "",
      telephone: "",
      entreprise: "",
      typeProjet: "",
      budget: "",
      delai: "",
      description: "",
      fonctionnalites: [],
      servicesComplementaires: []
    });
  };

  const handleFonctionnaliteChange = (fonctionnalite: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      fonctionnalites: checked 
        ? [...prev.fonctionnalites, fonctionnalite]
        : prev.fonctionnalites.filter(f => f !== fonctionnalite)
    }));
  };

  const handleServiceComplementaireChange = (service: string, checked: boolean) => {
    setFormData(prev => ({
      ...prev,
      servicesComplementaires: checked 
        ? [...prev.servicesComplementaires, service]
        : prev.servicesComplementaires.filter(s => s !== service)
    }));
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      
      {/* Hero Section */}
      <section className="py-20 bg-gradient-to-br from-primary/5 to-accent/5">
        <div className="container mx-auto px-4">
          <div className="text-center max-w-4xl mx-auto">
            <h1 className="text-4xl lg:text-6xl font-bold text-foreground mb-6">
              Commander
              <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent"> votre site web</span>
            </h1>
            <p className="text-xl text-muted-foreground mb-8 leading-relaxed">
              Obtenez un devis personnalisé en quelques minutes. Notre équipe analysera votre projet 
              et vous proposera la solution parfaite.
            </p>
          </div>
        </div>
      </section>

      {/* Process Section */}
      <section className="py-12 bg-secondary/30">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">1</div>
              <h3 className="font-semibold text-foreground mb-2">Consultation</h3>
              <p className="text-sm text-muted-foreground">Analyse de vos besoins</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">2</div>
              <h3 className="font-semibold text-foreground mb-2">Proposition</h3>
              <p className="text-sm text-muted-foreground">Devis détaillé sous 24h</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">3</div>
              <h3 className="font-semibold text-foreground mb-2">Validation</h3>
              <p className="text-sm text-muted-foreground">Signature et lancement</p>
            </div>
            <div className="text-center">
              <div className="bg-primary text-primary-foreground w-12 h-12 rounded-full flex items-center justify-center text-lg font-bold mx-auto mb-3">4</div>
              <h3 className="font-semibold text-foreground mb-2">Réalisation</h3>
              <p className="text-sm text-muted-foreground">Création de votre site</p>
            </div>
          </div>
        </div>
      </section>

      {/* Form Section */}
      <section className="py-20">
        <div className="container mx-auto px-4">
          <div className="max-w-4xl mx-auto">
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Main Form */}
              <div className="lg:col-span-2">
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <FileText className="h-6 w-6 text-primary mr-2" />
                      Formulaire de demande de devis
                    </CardTitle>
                  </CardHeader>
                  <CardContent>
                    <form onSubmit={handleSubmit} className="space-y-6">
                      {/* Informations personnelles */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="nom">Nom *</Label>
                          <Input
                            id="nom"
                            value={formData.nom}
                            onChange={(e) => setFormData({...formData, nom: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="prenom">Prénom</Label>
                          <Input
                            id="prenom"
                            value={formData.prenom}
                            onChange={(e) => setFormData({...formData, prenom: e.target.value})}
                          />
                        </div>
                      </div>

                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="email">Email *</Label>
                          <Input
                            id="email"
                            type="email"
                            value={formData.email}
                            onChange={(e) => setFormData({...formData, email: e.target.value})}
                            required
                          />
                        </div>
                        <div>
                          <Label htmlFor="telephone">Téléphone</Label>
                          <Input
                            id="telephone"
                            value={formData.telephone}
                            onChange={(e) => setFormData({...formData, telephone: e.target.value})}
                          />
                        </div>
                      </div>

                      <div>
                        <Label htmlFor="entreprise">Entreprise/Organisation</Label>
                        <Input
                          id="entreprise"
                          value={formData.entreprise}
                          onChange={(e) => setFormData({...formData, entreprise: e.target.value})}
                        />
                      </div>

                      {/* Type de projet */}
                      <div>
                        <Label>Type de projet *</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          {typesProjet.map((type) => (
                            <Card 
                              key={type.value} 
                              className={`cursor-pointer transition-colors ${
                                formData.typeProjet === type.value 
                                  ? 'border-primary bg-primary/5' 
                                  : 'hover:border-primary/50'
                              }`}
                              onClick={() => setFormData({...formData, typeProjet: type.value})}
                            >
                              <CardContent className="p-4">
                                <div className="flex items-center space-x-3">
                                  <type.icon className="h-6 w-6 text-primary" />
                                  <div>
                                    <div className="font-semibold">{type.label}</div>
                                    <div className="text-sm text-primary">{type.price}</div>
                                  </div>
                                </div>
                              </CardContent>
                            </Card>
                          ))}
                        </div>
                      </div>

                      {/* Budget et délai */}
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <Label htmlFor="budget">Budget</Label>
                          <Select 
                            value={formData.budget} 
                            onValueChange={(value) => setFormData({...formData, budget: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez votre budget" />
                            </SelectTrigger>
                            <SelectContent>
                              {budgetRanges.map((range) => (
                                <SelectItem key={range} value={range}>{range}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                        <div>
                          <Label htmlFor="delai">Délai souhaité</Label>
                          <Select 
                            value={formData.delai} 
                            onValueChange={(value) => setFormData({...formData, delai: value})}
                          >
                            <SelectTrigger>
                              <SelectValue placeholder="Sélectionnez le délai" />
                            </SelectTrigger>
                            <SelectContent>
                              {delaiOptions.map((delai) => (
                                <SelectItem key={delai} value={delai}>{delai}</SelectItem>
                              ))}
                            </SelectContent>
                          </Select>
                        </div>
                      </div>

                      {/* Fonctionnalités */}
                      <div>
                        <Label>Fonctionnalités souhaitées</Label>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-2">
                          {fonctionnalitesOptions.map((fonctionnalite) => (
                            <div key={fonctionnalite} className="flex items-center space-x-2">
                              <Checkbox
                                id={fonctionnalite}
                                checked={formData.fonctionnalites.includes(fonctionnalite)}
                                onCheckedChange={(checked) => 
                                  handleFonctionnaliteChange(fonctionnalite, checked as boolean)
                                }
                              />
                              <Label htmlFor={fonctionnalite} className="text-sm">{fonctionnalite}</Label>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Services complémentaires */}
                      <div>
                        <Label>Services complémentaires</Label>
                        <div className="grid grid-cols-1 gap-3 mt-2">
                          {servicesComplementaires.map((service) => (
                            <div key={service.label} className="flex items-center justify-between p-3 border rounded-lg">
                              <div className="flex items-center space-x-2">
                                <Checkbox
                                  id={service.label}
                                  checked={formData.servicesComplementaires.includes(service.label)}
                                  onCheckedChange={(checked) => 
                                    handleServiceComplementaireChange(service.label, checked as boolean)
                                  }
                                />
                                <Label htmlFor={service.label} className="text-sm">{service.label}</Label>
                              </div>
                              <span className="text-sm font-medium text-primary">{service.price}</span>
                            </div>
                          ))}
                        </div>
                      </div>

                      {/* Description */}
                      <div>
                        <Label htmlFor="description">Description de votre projet</Label>
                        <Textarea
                          id="description"
                          placeholder="Décrivez votre projet, vos objectifs, votre public cible..."
                          value={formData.description}
                          onChange={(e) => setFormData({...formData, description: e.target.value})}
                          rows={5}
                        />
                      </div>

                      <Button type="submit" size="lg" className="w-full bg-gradient-to-r from-primary to-accent">
                        Envoyer ma demande de devis
                      </Button>
                    </form>
                  </CardContent>
                </Card>
              </div>

              {/* Sidebar */}
              <div className="space-y-6">
                {/* Avantages */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Lightbulb className="h-5 w-5 text-primary mr-2" />
                      Pourquoi nous choisir ?
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    {[
                      "Devis gratuit et sans engagement",
                      "Réponse sous 24h garantie",
                      "Accompagnement personnalisé",
                      "Satisfaction client 95%",
                      "Support technique inclus"
                    ].map((item, index) => (
                      <div key={index} className="flex items-center space-x-2">
                        <CheckCircle className="h-4 w-4 text-primary" />
                        <span className="text-sm">{item}</span>
                      </div>
                    ))}
                  </CardContent>
                </Card>

                {/* Conditions */}
                <Card>
                  <CardHeader>
                    <CardTitle className="flex items-center">
                      <Clock className="h-5 w-5 text-primary mr-2" />
                      Informations pratiques
                    </CardTitle>
                  </CardHeader>
                  <CardContent className="text-sm text-muted-foreground space-y-2">
                    <p><strong>Délai de réponse :</strong> 24h maximum</p>
                    <p><strong>Validité du devis :</strong> 30 jours</p>
                    <p><strong>Acompte :</strong> 50% à la commande</p>
                    <p><strong>Garantie :</strong> 1 an sur tous nos sites</p>
                    <p><strong>Formation :</strong> Incluse dans nos prestations</p>
                  </CardContent>
                </Card>
              </div>
            </div>
          </div>
        </div>
      </section>

      <Footer />
      <WhatsAppFloat />
    </div>
  );
};

export default Commander;