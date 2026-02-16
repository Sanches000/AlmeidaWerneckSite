const Footer = () => {
  return (
    <footer className="bg-primary text-primary-foreground py-8">
      <div className="container mx-auto px-4 text-center">
        <div className="mb-4">
          <h3 className="font-heading font-bold text-xl mb-2">
            Almeida & Werneck Ltda
          </h3>
          <p className="font-body text-sm text-primary-foreground/80">
            Excelência em artefatos de borracha desde 2005
          </p>
        </div>
        <div className="border-t border-primary-foreground/20 pt-4">
          <p className="font-body text-sm text-primary-foreground/60">
            © {new Date().getFullYear()} Almeida & Werneck Ltda. Todos os
            direitos reservados.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
