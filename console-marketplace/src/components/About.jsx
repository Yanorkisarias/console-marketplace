import { Shield, Award, Heart, Zap } from 'lucide-react';

export default function About() {
  const features = [
    {
      icon: Shield,
      title: "100% Authentic",
      description: "Every console is verified for authenticity. We guarantee genuine limited edition products."
    },
    {
      icon: Award,
      title: "Quality Tested",
      description: "Each console undergoes rigorous testing to ensure it works perfectly before reaching you."
    },
    {
      icon: Heart,
      title: "Collector's Care",
      description: "We're collectors too. We understand the value and treat each console with utmost care."
    },
    {
      icon: Zap,
      title: "Fast & Secure",
      description: "Quick shipping with premium packaging to ensure your console arrives in perfect condition."
    }
  ];

  return (
    <section id="about" className="py-20 bg-gradient-to-br from-gray-50 to-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
          {/* Left Content */}
          <div>
            <h2 className="section-title">About Retro Console Vault</h2>
            <div className="space-y-4 text-gray-600">
              <p>
                Welcome to Retro Console Vault, your premier destination for rare and limited edition gaming consoles. 
                We specialize in curating the most sought-after PS5s, Xboxes, and Nintendo Switches that collectors 
                and gaming enthusiasts dream about.
              </p>
              <p>
                Founded by passionate gamers and collectors, we understand the thrill of owning a piece of gaming 
                history. Each console in our inventory is carefully selected, authenticated, and inspected to meet 
                our high standards.
              </p>
              <p>
                Whether you're a serious collector looking for that elusive limited edition or a gamer who wants 
                something special, we're here to help you find the perfect console. Our commitment to quality, 
                authenticity, and customer satisfaction sets us apart.
              </p>
            </div>
          </div>

          {/* Right Image */}
          <div className="relative">
            <div className="rounded-2xl overflow-hidden shadow-2xl">
              <img 
                src="https://images.unsplash.com/photo-1550745165-9bc0b252726f?w=800&q=80" 
                alt="Gaming Collection"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Features Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature, index) => {
            const Icon = feature.icon;
            return (
              <div key={index} className="text-center">
                <div className="inline-flex items-center justify-center w-16 h-16 bg-primary/10 rounded-full mb-4">
                  <Icon className="h-8 w-8 text-primary" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            );
          })}
        </div>

        {/* Stats Banner */}
        <div className="mt-16 bg-gradient-to-r from-primary to-secondary rounded-2xl p-8 md:p-12 text-white">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
            <div>
              <div className="text-4xl font-bold mb-2">3+</div>
              <div className="text-white/90">Years in Business</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">50+</div>
              <div className="text-white/90">Consoles Sold</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">100%</div>
              <div className="text-white/90">Satisfaction Rate</div>
            </div>
            <div>
              <div className="text-4xl font-bold mb-2">24/7</div>
              <div className="text-white/90">Customer Support</div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
