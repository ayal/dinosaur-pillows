import { Link, Outlet } from 'react-router-dom';
import { MiniCartIcon } from '@/components/ecom/MiniCart';

export default function Layout() {
  return (
    <div className="min-h-screen bg-background">
      {/* Header */}
      <header className="relative z-50 bg-background border-b border-subtleborder">
        <div className="max-w-[120rem] mx-auto px-6 py-4">
          <nav className="flex items-center justify-between">
            <Link 
              to="/" 
              className="font-heading text-2xl font-bold text-darktext hover:text-secondary transition-colors"
            >
              DinoComfort
            </Link>
            
            <div className="flex items-center gap-8">
              <Link 
                to="/" 
                className="font-paragraph text-base text-darktext hover:text-secondary transition-colors"
              >
                Home
              </Link>
              <Link 
                to="/store" 
                className="font-paragraph text-base text-darktext hover:text-secondary transition-colors"
              >
                Shop
              </Link>
              <Link 
                to="/contact" 
                className="font-paragraph text-base text-darktext hover:text-secondary transition-colors"
              >
                Contact
              </Link>
              <div className="ml-4">
                <MiniCartIcon />
              </div>
            </div>
          </nav>
        </div>
      </header>

      {/* Main Content */}
      <main>
        <Outlet />
      </main>

      {/* Footer */}
      <footer className="bg-primary text-primary-foreground">
        <div className="max-w-[120rem] mx-auto px-6 py-16">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <div>
              <h3 className="font-heading text-xl font-bold mb-6">DinoComfort</h3>
              <p className="font-paragraph text-base opacity-90 leading-relaxed">
                Creating magical bedtime experiences with our premium collection of dinosaur-themed pillows and blankets designed especially for young explorers.
              </p>
            </div>
            
            <div>
              <h4 className="font-heading text-lg font-semibold mb-6">Quick Links</h4>
              <div className="space-y-3">
                <Link 
                  to="/store" 
                  className="font-paragraph text-base opacity-90 hover:opacity-100 transition-opacity block"
                >
                  Shop All Products
                </Link>
                <Link 
                  to="/contact" 
                  className="font-paragraph text-base opacity-90 hover:opacity-100 transition-opacity block"
                >
                  Contact Us
                </Link>
                <Link 
                  to="/cart" 
                  className="font-paragraph text-base opacity-90 hover:opacity-100 transition-opacity block"
                >
                  View Cart
                </Link>
              </div>
            </div>
            
            <div>
              <h4 className="font-heading text-lg font-semibold mb-6">Customer Care</h4>
              <div className="space-y-3">
                <p className="font-paragraph text-base opacity-90">
                  Email: hello@dinocomfort.com
                </p>
                <p className="font-paragraph text-base opacity-90">
                  Phone: (555) 123-DINO
                </p>
                <p className="font-paragraph text-base opacity-90">
                  Mon-Fri: 9AM-6PM EST
                </p>
              </div>
            </div>
          </div>
          
          <div className="border-t border-primary-foreground/20 mt-12 pt-8">
            <p className="font-paragraph text-sm opacity-75 text-center">
              © 2024 DinoComfort. All rights reserved. Made with love for little paleontologists.
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}