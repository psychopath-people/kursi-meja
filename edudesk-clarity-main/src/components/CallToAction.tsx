import { Button } from "@/components/ui/button";
import { MessageCircle, ShoppingCart } from "lucide-react";

const CallToAction = () => {
  return (
    <section className="py-20 lg:py-28 bg-foreground">
      <div className="container mx-auto px-4">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-3xl md:text-4xl font-bold text-background mb-6">
            Siap Memesan EduDesk Set?
          </h2>
          <p className="text-lg text-background/70 mb-10 leading-relaxed">
            Dapatkan meja dan kursi belajar berkualitas untuk kebutuhan belajar 
            di rumah, sekolah, atau institusi Anda.
          </p>
          
          <div className="flex flex-col sm:flex-row justify-center gap-4">
            <Button 
              size="lg" 
              className="bg-primary hover:bg-primary/90 text-primary-foreground text-base px-8"
            >
              <ShoppingCart className="w-5 h-5 mr-2" aria-hidden="true" />
              Pesan Sekarang
            </Button>
            <Button 
              size="lg" 
              variant="outline"
              className="border-background/30 text-background hover:bg-background/10 text-base px-8"
            >
              <MessageCircle className="w-5 h-5 mr-2" aria-hidden="true" />
              Tanya Detail Produk
            </Button>
          </div>

          <p className="text-background/50 text-sm mt-8">
            Tersedia pembelian satuan maupun grosir untuk institusi
          </p>
        </div>
      </div>
    </section>
  );
};

export default CallToAction;
