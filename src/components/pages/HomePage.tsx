import { Link } from 'react-router-dom';
import { Image } from '@/components/ui/image';
import { Button } from '@/components/ui/button';
import { motion } from 'framer-motion';

export default function HomePage() {
  return (
    <div className="bg-background">
      {/* Hero Section - Inspired by the museum layout */}
      <section className="w-full max-w-[120rem] mx-auto min-h-screen relative overflow-hidden bg-primary">
        <div className="absolute inset-0 grid grid-cols-12 grid-rows-8 gap-4 p-8">
          {/* Large central title - positioned like "ORIGINS" in the inspiration */}
          <div className="col-span-6 col-start-4 row-span-2 row-start-4 flex items-center justify-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-center"
            >
              <h1 className="font-heading text-6xl md:text-8xl font-bold text-primary-foreground leading-none tracking-tight">
                DINO
              </h1>
              <p className="font-paragraph text-lg md:text-xl text-primary-foreground/90 mt-4 tracking-wide">
                COMFORT COLLECTION
              </p>
              <p className="font-paragraph text-sm text-primary-foreground/75 mt-2 tracking-widest uppercase">
                Premium Kids Bedding
              </p>
            </motion.div>
          </div>

          {/* Floating product images - positioned like artifacts in the inspiration */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
            className="col-span-2 row-span-2 row-start-2 bg-mutedolive/20 rounded-lg p-4 flex items-center justify-center"
          >
            <Image
              src="https://static.wixstatic.com/media/e6a89e_e58f2e92485140649a0da6b1a131509b~mv2.png?originWidth=192&originHeight=192"
              alt="Dinosaur pillow with T-Rex design"
              width={120}
              className="object-cover rounded"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="col-span-2 col-start-10 row-span-2 row-start-1 bg-background/10 rounded-lg p-4 flex items-center justify-center"
          >
            <Image
              src="https://static.wixstatic.com/media/e6a89e_3ebf305a5ad648828125f018325574aa~mv2.png?originWidth=192&originHeight=192"
              alt="Soft dinosaur blanket with fossil pattern"
              width={120}
              className="object-cover rounded"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.8 }}
            className="col-span-2 row-span-2 row-start-6 bg-mutedolive/15 rounded-lg p-4 flex items-center justify-center"
          >
            <Image
              src="https://static.wixstatic.com/media/e6a89e_c493b04f3d4f4fb0a474d7fe2c5cddc3~mv2.png?originWidth=192&originHeight=192"
              alt="Triceratops themed pillow"
              width={120}
              className="object-cover rounded"
            />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 1.0 }}
            className="col-span-2 col-start-10 row-span-2 row-start-6 bg-background/15 rounded-lg p-4 flex items-center justify-center"
          >
            <Image
              src="https://static.wixstatic.com/media/e6a89e_d4cc4dda17604eba9206fc574cd83535~mv2.png?originWidth=192&originHeight=192"
              alt="Cozy dinosaur blanket for kids"
              width={120}
              className="object-cover rounded"
            />
          </motion.div>

          {/* Call to action button */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 1.2 }}
            className="col-span-4 col-start-5 row-start-7 flex items-center justify-center"
          >
            <Link to="/store">
              <Button 
                size="lg" 
                className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-paragraph text-lg px-8 py-4 rounded-lg"
              >
                Explore Collection
              </Button>
            </Link>
          </motion.div>
        </div>
      </section>

      {/* About Section */}
      <section className="max-w-[120rem] mx-auto px-6 py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-darktext mb-8">
              Where Dreams Meet Discovery
            </h2>
            <p className="font-paragraph text-lg text-darktext/80 leading-relaxed mb-6">
              Transform bedtime into an adventure with our carefully curated collection of dinosaur-themed pillows and blankets. Each piece is designed to spark imagination while providing the comfort your little paleontologist needs for a perfect night's sleep.
            </p>
            <p className="font-paragraph text-lg text-darktext/80 leading-relaxed mb-8">
              From mighty T-Rex designs to gentle Brontosaurus patterns, our collection brings the prehistoric world to life in the coziest way possible.
            </p>
            <Link to="/store">
              <Button 
                variant="outline" 
                size="lg"
                className="border-secondary text-secondary hover:bg-secondary hover:text-secondary-foreground font-paragraph"
              >
                Shop Now
              </Button>
            </Link>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-mutedolive/10 rounded-2xl p-8">
              <Image
                src="https://static.wixstatic.com/media/e6a89e_9ae2d15c3a76404c8e0c0a6f2fe2df23~mv2.png?originWidth=576&originHeight=576"
                alt="Child's bedroom decorated with dinosaur bedding"
                width={600}
                className="w-full rounded-lg"
              />
            </div>
          </motion.div>
        </div>
      </section>

      {/* Features Section */}
      <section className="bg-mutedolive/5 py-24">
        <div className="max-w-[120rem] mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="font-heading text-4xl md:text-5xl font-bold text-darktext mb-6">
              Why Choose DinoComfort?
            </h2>
            <p className="font-paragraph text-lg text-darktext/80 max-w-3xl mx-auto">
              Every product in our collection is thoughtfully designed with both comfort and imagination in mind.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-background rounded-2xl p-8 h-full">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 bg-secondary rounded-full"></div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-darktext mb-4">
                  Premium Materials
                </h3>
                <p className="font-paragraph text-base text-darktext/80 leading-relaxed">
                  Soft, hypoallergenic fabrics that are gentle on sensitive skin and built to last through countless adventures.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.2 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-background rounded-2xl p-8 h-full">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 bg-secondary rounded-full"></div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-darktext mb-4">
                  Educational Fun
                </h3>
                <p className="font-paragraph text-base text-darktext/80 leading-relaxed">
                  Each design features accurate dinosaur representations that encourage learning while providing comfort.
                </p>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.3 }}
              viewport={{ once: true }}
              className="text-center"
            >
              <div className="bg-background rounded-2xl p-8 h-full">
                <div className="w-16 h-16 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-6">
                  <div className="w-8 h-8 bg-secondary rounded-full"></div>
                </div>
                <h3 className="font-heading text-xl font-semibold text-darktext mb-4">
                  Easy Care
                </h3>
                <p className="font-paragraph text-base text-darktext/80 leading-relaxed">
                  Machine washable and designed to maintain their vibrant colors and softness wash after wash.
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="max-w-[120rem] mx-auto px-6 py-24">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
          className="text-center bg-primary rounded-3xl p-16"
        >
          <h2 className="font-heading text-4xl md:text-5xl font-bold text-primary-foreground mb-6">
            Ready for a Prehistoric Adventure?
          </h2>
          <p className="font-paragraph text-lg text-primary-foreground/90 mb-8 max-w-2xl mx-auto">
            Browse our complete collection of dinosaur pillows and blankets. Perfect for birthdays, holidays, or just because your little explorer deserves the best.
          </p>
          <Link to="/store">
            <Button 
              size="lg" 
              className="bg-secondary text-secondary-foreground hover:bg-secondary/90 font-paragraph text-lg px-12 py-4"
            >
              Start Shopping
            </Button>
          </Link>
        </motion.div>
      </section>
    </div>
  );
}