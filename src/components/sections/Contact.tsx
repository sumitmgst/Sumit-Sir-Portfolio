import ContactForm from "../ContactForm";
import { MotionDiv } from "../MotionDiv";

export default function Contact() {
  return (
    <section id="contact" className="w-full py-16 md:py-24 lg:py-32 bg-blue-950">
      <div className="container mx-auto px-4 md:px-6">
        <MotionDiv
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mx-auto max-w-xl text-center text-white"
        >
          <h2 className="text-3xl font-bold tracking-tighter text-primary sm:text-4xl md:text-5xl text-white">
            Get in Touch
          </h2>
          <p className="mt-4 text-foreground/80 md:text-lg text-white">
          </p>
        </MotionDiv>

        <div className="mx-auto mt-12 max-w-xl ">
          <ContactForm />
        </div>
      </div>
    </section>
  );
}
