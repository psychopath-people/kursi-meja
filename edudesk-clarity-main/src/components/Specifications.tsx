import { 
  Layers, 
  Square, 
  Ruler, 
  Armchair, 
  Weight, 
  Shield 
} from "lucide-react";

const specs = [
  {
    icon: Layers,
    title: "Material Meja",
    value: "HPL & PVC Edging 1 mm",
    description: "Permukaan tahan gores dan anti air",
  },
  {
    icon: Armchair,
    title: "Material Kursi",
    value: "Moulded Plywood 15 mm",
    description: "Kokoh dan ergonomis",
  },
  {
    icon: Ruler,
    title: "Dimensi Meja",
    value: "50 × 70 × 75 cm",
    description: "Ukuran ideal untuk belajar",
  },
  {
    icon: Square,
    title: "Dimensi Kursi",
    value: "36 × 36 × 80 cm",
    description: "Nyaman untuk duduk lama",
  },
  {
    icon: Weight,
    title: "Berat Total",
    value: "15 kg",
    description: "Mudah dipindahkan",
  },
  {
    icon: Shield,
    title: "Daya Muat",
    value: "± 100 kg",
    description: "Kuat untuk dewasa",
  },
];

const Specifications = () => {
  return (
    <section id="specifications" className="py-20 lg:py-28 bg-secondary">
      <div className="container mx-auto px-4">
        <div className="text-center mb-12 lg:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-primary/10 text-primary text-sm font-medium mb-4">
            Spesifikasi Produk
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">
            Detail yang Perlu Anda Ketahui
          </h2>
          <p className="text-muted-foreground text-lg max-w-2xl mx-auto">
            Setiap detail dirancang untuk kenyamanan dan ketahanan maksimal
          </p>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {specs.map((spec, index) => (
            <div
              key={spec.title}
              className="bg-card rounded-xl p-6 shadow-soft card-hover animate-fade-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <div className="w-12 h-12 rounded-lg bg-accent flex items-center justify-center mb-4">
                <spec.icon className="w-6 h-6 text-primary" aria-hidden="true" />
              </div>
              <h3 className="text-sm font-medium text-muted-foreground mb-1">
                {spec.title}
              </h3>
              <p className="text-xl font-semibold text-foreground mb-2">
                {spec.value}
              </p>
              <p className="text-sm text-muted-foreground">
                {spec.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Specifications;
