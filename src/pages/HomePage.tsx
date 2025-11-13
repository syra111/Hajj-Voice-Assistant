import { Link } from 'react-router-dom';
import { Mic, BookOpen, Map, Heart } from 'lucide-react';

const HomePage = () => {
  return (
    <div className="pt-24">
      {/* Hero Section */}
      <section className="py-12 md:py-24 decorative-pattern">
        <div className="container-custom">
          <div className="max-w-3xl mx-auto text-center">
            <h1 className="heading-1 mb-6 animate-fade-in">
              Hajj Voice Assistant
            </h1>
            <p className="text-xl md:text-2xl text-gray-700 mb-8 animate-slide-up">
              Your AI Guide for Hajj Rituals & Duas - Just Talk Naturally
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center animate-fade-in">
              <Link 
                to="/register" 
                className="btn btn-primary text-lg"
              >
                Start Free Call
              </Link>
              <button className="btn btn-outline text-lg">
                Hear Demo
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2">Voice-First Experience</h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-3 lg:grid-cols-5 gap-6">
            <div className="card flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4">
                <Mic size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-3">Natural Conversations</h3>
              <p className="text-gray-600">
                Ask anything in your own words
              </p>
            </div>
            
            <div className="card flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4">
                <Map size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-3">Ritual Guidance</h3>
              <p className="text-gray-600">
                Voice guidance through all Hajj rituals
              </p>
            </div>
            
            <div className="card flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4">
                <BookOpen size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-3">Duas & Prayers</h3>
              <p className="text-gray-600">
                Learn correct pronunciations
              </p>
            </div>
            
            <div className="card flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4">
                <Heart size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-3">Multilingual Support</h3>
              <p className="text-gray-600">
                Arabic, English, Urdu, French
              </p>
            </div>
            
            <div className="card flex flex-col items-center text-center">
              <div className="w-16 h-16 rounded-full bg-primary flex items-center justify-center text-white mb-4">
                <Mic size={24} />
              </div>
              <h3 className="text-lg font-semibold mb-3">Instant Answers</h3>
              <p className="text-gray-600">
                No searching, just ask
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Demo Video Section */}
      <section className="py-16 bg-background-off">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2">See It In Action</h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
          </div>
          
          <div className="max-w-4xl mx-auto">
            <div className="card border-2 border-accent/20">
              <div className="aspect-video rounded-xl overflow-hidden">
                <iframe
                  className="w-full h-full"
                  src="https://www.youtube.com/embed/jd9AVwtyp4Y?si=bkzUW0_2kH_5LH_V"
                  title="Hajj Voice Assistant Demo"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                ></iframe>
              </div>
              <div className="mt-6 text-center">
                <p className="text-lg text-gray-700">
                  Watch how easy it is to get instant guidance for your Hajj journey
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Pricing Section */}
      <section className="py-16 bg-background-off">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2">Choose Your Plan</h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-2">Free</h3>
              <div className="text-3xl font-bold text-primary mb-4">$0</div>
              <p className="text-gray-600 mb-6">15 minutes</p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>✓ Basic voice assistance</li>
                <li>✓ Essential duas</li>
                <li>✓ Limited guidance</li>
              </ul>
              <button className="btn btn-outline w-full">Try Free</button>
            </div>
            
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-2">Basic</h3>
              <div className="text-3xl font-bold text-primary mb-4">$14.99</div>
              <p className="text-gray-600 mb-6">200 minutes</p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>✓ Full voice assistance</li>
                <li>✓ All duas & rituals</li>
                <li>✓ Multilingual support</li>
              </ul>
              <button className="btn btn-primary w-full">Get Started</button>
            </div>
            
            <div className="card text-center border-2 border-accent">
              <div className="bg-accent text-white px-3 py-1 rounded-full text-sm mb-4 inline-block">Most Popular</div>
              <h3 className="text-xl font-bold mb-2">Premium</h3>
              <div className="text-3xl font-bold text-primary mb-4">$29.99</div>
              <p className="text-gray-600 mb-6">500 minutes</p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>✓ Everything in Basic</li>
                <li>✓ Priority support</li>
                <li>✓ Advanced guidance</li>
              </ul>
              <button className="btn btn-primary w-full">Choose Premium</button>
            </div>
            
            <div className="card text-center">
              <h3 className="text-xl font-bold mb-2">Hajj Package</h3>
              <div className="text-3xl font-bold text-primary mb-4">$49</div>
              <p className="text-gray-600 mb-6">60 days unlimited</p>
              <ul className="text-sm text-gray-600 mb-6 space-y-2">
                <li>✓ Unlimited calls</li>
                <li>✓ Complete Hajj journey</li>
                <li>✓ 24/7 availability</li>
              </ul>
              <button className="btn btn-primary w-full">Complete Package</button>
            </div>
          </div>
        </div>
      </section>

      {/* What You Get */}
      <section className="py-16 bg-white">
        <div className="container-custom">
          <div className="text-center mb-16">
            <h2 className="heading-2">Why Choose Voice Assistant?</h2>
            <div className="w-24 h-1 bg-accent mx-auto mt-4"></div>
          </div>
          
          <div className="grid md:grid-cols-2 gap-12">
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Mic size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Hands-Free Learning</h3>
                <p className="text-gray-600">
                  Perfect for when you're walking, performing rituals, or in crowded areas. Just speak naturally.
                </p>
              </div>
            </div>
            
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <BookOpen size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Audio Pronunciation</h3>
                <p className="text-gray-600">
                  Hear correct Arabic pronunciations and repeat after the AI. Perfect for learning duas properly.
                </p>
              </div>
            </div>
            
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Heart size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Spiritual Focus</h3>
                <p className="text-gray-600">
                  Voice interaction keeps you present and focused on your spiritual journey without screen distractions.
                </p>
              </div>
            </div>
            
            <div className="flex gap-5">
              <div className="flex-shrink-0 w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center text-primary">
                <Map size={20} />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-2">Real-Time Guidance</h3>
                <p className="text-gray-600">
                  Get immediate answers during your rituals. No need to search through texts or apps.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="py-16 md:py-24 bg-primary text-white">
        <div className="container-custom text-center">
          <h2 className="heading-2 text-white mb-6">Ready for Your Sacred Journey?</h2>
          <p className="text-xl mb-8 max-w-2xl mx-auto">
            Access your personal Hajj voice assistant today and make your pilgrimage more meaningful.
          </p>
          <Link to="/register" className="btn bg-white text-primary hover:bg-gray-100 text-lg">
            Start Your Voice Journey
          </Link>
        </div>
      </section>
    </div>
  );
};

export default HomePage;