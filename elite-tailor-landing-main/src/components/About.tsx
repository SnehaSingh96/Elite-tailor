const About = () => {
  return (
    <section id="about" className="py-20 bg-white">
      <div className="container-fluid">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="section-heading mb-6">Craftsmanship Perfected Over Generations</h2>
          <p className="text-elite-gray mb-6">
            For over three decades, Elite Tailor has been crafting exquisite bespoke garments for discerning gentlemen. Our journey began in 1985 when master tailor Alessandro Ricci founded our atelier with a vision to create suits that combine traditional craftsmanship with contemporary style.
          </p>
          <p className="text-elite-gray mb-8">
            Every stitch tells a story of dedication, precision, and an unwavering commitment to excellence. Our team of master tailors, trained in the finest European traditions, work meticulously to create garments that don't just fit perfectly but reflect the unique personality of each client.
          </p>
          <div className="flex justify-center">
            <a href="/measurements" className="elite-button">
              Book a Consultation
            </a>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
