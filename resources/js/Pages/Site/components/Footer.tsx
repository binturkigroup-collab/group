import logo from "@/../assets/logo.png";

const Footer = () => {
  return (
    <footer className="bg-secondary/30 border-t border-border py-16 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="flex flex-col gap-4">
              <div className="flex items-center gap-3">
                  <a href="/" className="flex items-center gap-3">
                      <img src={logo} alt="Bin Turki Group" className="w-12 h-12 object-contain"/>
                      <span className="font-display text-lg text-foreground">Bin Turki Group</span>
                  </a>

              </div>
              <p className="text-muted-foreground text-sm font-body leading-relaxed">
                  Inspiring Living, Unforgettable Journeys. Connecting you to luxury and adventure.
            </p>
              <div className="flex gap-3 mt-2">
                  <a href="https://www.instagram.com/binturkigroup" target="_blank"
                     aria-label="Instagram"
                     className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path
                              d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 100 12.324 6.162 6.162 0 000-12.324zM12 16a4 4 0 110-8 4 4 0 010 8zm6.406-11.845a1.44 1.44 0 100 2.881 1.44 1.44 0 000-2.881z"/>
                      </svg>
                  </a>

                  <a
                      href="https://www.facebook.com/profile.php?id=61585442184507"
                      target="_blank"
                      aria-label="Facebook"
                      className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors"
                  >
                      <svg
                          className="w-6 h-6"
                          fill="currentColor"
                          viewBox="0 0 24 24"
                      >
                          <path
                              d="M13.5 9H16V6h-2.5C11.57 6 10 7.57 10 9.5V11H8v3h2v8h3v-8h2.1l.4-3H13V9.75c0-.41.34-.75.75-.75z"/>
                      </svg>
                  </a>
                  <a href="https://x.com/BinTurkiGroup" target="_blank"
                     aria-label="X (Twitter)"
                     className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">
                      <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">
                          <path
                              d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
                      </svg>
                  </a>
                  {/*<a href="#" aria-label="LinkedIn"*/}
                  {/*   className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">*/}
                  {/*    <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24">*/}
                  {/*        <path*/}
                  {/*            d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433a2.062 2.062 0 01-2.063-2.065 2.064 2.064 0 112.063 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z"/>*/}
                  {/*    </svg>*/}
                  {/*</a>*/}
                  {/*<a href="#" aria-label="Snapchat" className="w-9 h-9 rounded-full border border-border flex items-center justify-center text-muted-foreground hover:text-primary hover:border-primary transition-colors">*/}
                  {/*  <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 24 24"><path d="M12.206.793c.99 0 4.347.276 5.93 3.821.529 1.193.403 3.219.299 4.847l-.003.06c-.012.18-.022.345-.03.51.075.045.203.09.401.09.3-.016.659-.12.922-.203.195-.06.388-.12.567-.12.187 0 .349.046.495.135.345.21.405.63.375.885-.03.27-.135.585-.54.84-.135.09-.27.15-.42.21-.195.09-.42.18-.585.27-.12.06-.21.135-.3.195-.165.135-.225.27-.255.42-.045.255.06.494.09.555l.003.008c.54 1.065 1.245 1.89 2.085 2.46.24.165.495.3.735.42.15.075.3.135.435.18.28.09.465.24.53.435.105.3-.075.645-.48.945-.555.42-1.35.63-1.71.69-.075.015-.135.03-.18.045-.195.09-.21.42-.24.72-.015.12-.03.24-.06.36a.39.39 0 01-.42.33c-.12 0-.27-.03-.45-.075a4.891 4.891 0 00-.97-.135c-.24 0-.465.03-.69.09-.36.09-.72.27-1.125.465-.6.285-1.275.615-2.205.615-.03 0-.06 0-.105-.003-.03.003-.06.003-.09.003-.93 0-1.605-.33-2.205-.615-.405-.195-.765-.375-1.125-.465a3.19 3.19 0 00-.69-.09 4.99 4.99 0 00-.975.12c-.18.045-.33.075-.45.075a.396.396 0 01-.42-.33 3.538 3.538 0 01-.06-.36c-.03-.3-.045-.63-.24-.72a.958.958 0 00-.18-.045c-.375-.06-1.17-.27-1.71-.69-.42-.3-.585-.645-.48-.945.06-.195.24-.345.525-.435.135-.045.285-.105.435-.18.24-.12.495-.255.735-.42.84-.57 1.545-1.395 2.085-2.46l.003-.008c.03-.06.135-.3.09-.555-.03-.15-.09-.285-.255-.42a1.41 1.41 0 00-.3-.195c-.165-.09-.39-.18-.585-.27a2.246 2.246 0 01-.42-.21c-.39-.24-.51-.57-.54-.84-.03-.255.03-.675.375-.885a.946.946 0 01.495-.135c.18 0 .375.06.567.12.27.09.615.195.92.21.195 0 .33-.045.405-.09-.012-.165-.022-.33-.03-.51l-.003-.06c-.105-1.628-.225-3.654.3-4.847C7.862 1.069 11.216.793 12.206.793z"/></svg>*/}
                  {/*</a>*/}
              </div>
          </div>

            {/* Quick Links */}
            <div className="flex flex-col gap-3">
                <h4 className="font-display text-foreground text-base mb-2">Quick Links</h4>
                <a href="#divisions"
                   className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Our
                    Divisions</a>
                <a href="#about"
                   className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">About Us</a>
                <a href="#contact"
                   className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Contact</a>
                <a href="https://binturkiproperties.com/" target="_blank" rel="noopener noreferrer"
                   className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Bin Turki Properties</a>
            <a href="https://binturkitravels.com/" target="_blank" rel="noopener noreferrer" className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Bin Turki Tourism</a>
          </div>

          {/* Legal */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-foreground text-base mb-2">Legal</h4>
            <a href="/privacy-policy" className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Privacy Policy</a>
            <a href="/conditions-and-terms" className="text-muted-foreground text-sm font-body hover:text-primary transition-colors">Terms & Conditions</a>
          </div>

          {/* Map */}
          <div className="flex flex-col gap-3">
            <h4 className="font-display text-foreground text-base mb-2">Our Location</h4>
              <div className="w-full h-48 rounded-lg overflow-hidden border border-border">
                  <iframe
                      title="Bin Turki Group Location"
                      src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3610.273157824701!2d55.258407775381684!3d25.194009077713076!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3e5f6b658781b7c1%3A0x9a8133910f0862d4!2sBin%20Turki%20Properties!5e0!3m2!1sen!2sae!4v1772579329282!5m2!1sen!2sae"
                      width="100%"
                      height="100%"
                      style={{border: 0}}
                      allowFullScreen
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade">
                  </iframe>
              </div>
          </div>
        </div>

          <div className="mt-10 pt-8 border-t border-border text-center">
              <p className="text-muted-foreground text-sm font-body">
                  © {new Date().getFullYear()} Bin Turki Group. All rights reserved.
              </p>
          </div>
      </div>
    </footer>
  );
};

export default Footer;
