class CustomNavbar extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        .navbar {
          transition: all 0.3s ease;
        }
        .navbar.scrolled {
          background-color: rgba(255, 255, 255, 0.98);
          box-shadow: 0 2px 15px -3px rgba(0, 0, 0, 0.1);
          backdrop-filter: blur(12px);
          -webkit-backdrop-filter: blur(12px);
          padding: 0.5rem 1.5rem;
        }
        .nav-link {
          position: relative;
          transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
        }
        .nav-link:hover {
          transform: translateY(-2px);
        }
        .nav-link:after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: 0;
          left: 50%;
          transform: translateX(-50%);
          background-color: #db2777;
          transition: width 0.3s ease, left 0.3s ease;
        }
        .nav-link:hover:after {
          width: 80%;
          left: 50%;
        }
        .flex { display: flex; }
        .items-center { align-items: center; }
        .justify-between { justify-content: space-between; }
        .container { width: 100%; max-width: 1200px; margin: 0 auto; }
        .hidden { display: none; }
        @media (min-width: 768px) { .md\\:flex { display: flex; } .md\\:hidden { display: none; } }
        .text-2xl { font-size: 1.5rem; }
        .font-bold { font-weight: 700; }
        .text-pink-700 { color: #be185d; }
        .text-pink-600 { color: #db2777; }
        .text-white { color: #fff; }
        .w-6 { width: 1.5rem; }
        .h-6 { height: 1.5rem; }
        .mr-2 { margin-right: 0.5rem; }
        .px-3 { padding-left: 0.75rem; padding-right: 0.75rem; }
        .py-2 { padding-top: 0.5rem; padding-bottom: 0.5rem; }
        .space-x-6 > * + * { margin-left: 1.5rem; }
        .fixed { position: fixed; }
        .w-full { width: 100%; }
        .z-50 { z-index: 50; }
        .py-3 { padding-top: 0.75rem; padding-bottom: 0.75rem; }
        .px-6 { padding-left: 1.5rem; padding-right: 1.5rem; }
        .bg-white\\/80 { background-color: rgba(255, 255, 255, 0.8); }
        .backdrop-blur-sm { backdrop-filter: blur(4px); }
        a { text-decoration: none; font-family: sans-serif; }
      </style>
      <nav class="navbar fixed w-full z-50 py-3 px-6 backdrop-blur-sm bg-white/80">
        <div class="container flex justify-between items-center">
          <a href="index.html" class="text-2xl font-bold text-pink-700 flex items-center">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" class="mr-2"><path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l8.84-8.84 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path></svg>
            Nails by Riri Ph
          </a>
          <div class="hidden md:flex items-center space-x-6">
            <a href="index.html#shop" class="nav-link text-pink-700 hover:text-pink-600 font-medium px-3 py-2">Shop</a>
            <a href="index.html#about" class="nav-link text-pink-700 hover:text-pink-600 font-medium px-3 py-2">About</a>
            <a href="index.html#contact" class="nav-link text-pink-700 hover:text-pink-600 font-medium px-3 py-2">Contact</a>
          </div>
          <button class="md:hidden text-pink-700">
            <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          </button>
        </div>
      </nav>
    `;

    const navbar = this.shadowRoot.querySelector('.navbar');
    window.addEventListener('scroll', () => {
      if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
      } else {
        navbar.classList.remove('scrolled');
      }
    });
  }
}

customElements.define('custom-navbar', CustomNavbar);
