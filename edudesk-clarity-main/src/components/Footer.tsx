const Footer = () => {
  return (
    <footer className="py-8 border-t border-border">
      <div className="container mx-auto px-4">
        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="flex items-center gap-2">
            <span className="text-lg font-bold text-foreground">EduDesk</span>
            <span className="text-muted-foreground">Set</span>
          </div>
          <p className="text-sm text-muted-foreground">
            © {new Date().getFullYear()} EduDesk. Semua hak dilindungi.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
