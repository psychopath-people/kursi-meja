import { CheckCircle } from "lucide-react";

const features = [
  "Konstruksi kokoh dengan rangka baja tebal",
  "Permukaan HPL tahan gores dan mudah dibersihkan",
  "Sudut membulat untuk keamanan anak",
  "Kaki dilengkapi alas anti-selip",
  "Diuji untuk penggunaan intensif harian",
];

const Durability = () => {
  return (
    <section className="py-20 lg:py-28">
      <div className="container mx-auto px-4">
        <div className="grid lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <div className="animate-fade-up">
            <span className="inline-block px-4 py-1.5 rounded-full bg-accent text-accent-foreground text-sm font-medium mb-4">
              Ketahanan & Keamanan
            </span>
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">
              Dibuat untuk Bertahan Lama
            </h2>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              EduDesk Set dirancang dengan standar kualitas tinggi untuk memastikan 
              kenyamanan dan keamanan penggunaan sehari-hari. Cocok untuk anak-anak 
              hingga dewasa.
            </p>
            
            <ul className="space-y-4">
              {features.map((feature, index) => (
                <li 
                  key={index} 
                  className="flex items-start gap-3 animate-fade-up"
                  style={{ animationDelay: `${(index + 1) * 100}ms` }}
                >
                  <CheckCircle className="w-5 h-5 text-primary mt-0.5 flex-shrink-0" aria-hidden="true" />
                  <span className="text-foreground">{feature}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="animate-fade-up delay-200">
            <div className="bg-secondary rounded-2xl p-8 lg:p-12">
              <div className="text-center">
                <div className="inline-flex items-center justify-center w-20 h-20 rounded-full bg-primary/10 mb-6">
                  <span className="text-3xl font-bold text-primary">100</span>
                </div>
                <p className="text-sm text-muted-foreground mb-2">Kapasitas Beban</p>
                <p className="text-2xl font-bold text-foreground mb-6">
                  Hingga 100 kg
                </p>
                <div className="h-px bg-border my-6" />
                <p className="text-muted-foreground">
                  Aman digunakan untuk anak usia <strong className="text-foreground">6 tahun ke atas</strong> hingga dewasa
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Durability;
