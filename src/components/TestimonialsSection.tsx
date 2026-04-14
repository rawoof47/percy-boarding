import { motion } from "framer-motion";
import { Star } from "lucide-react";

const testimonials = [
  {
    name: "Ratna Pancham",
    text: "We boarded our cat for the first time for a full week, and we couldn't be happier with the experience. A huge thank you to Mukhtar for the exceptional care! He clearly paid attention to her needs, and she came home relaxed and happy. Knowing she was in such good hands made our trip worry-free. Highly recommend this facility!",
    rating: 5,
  },
   {
    name: "Manjeet Singh",
    text: "Although it was a bit far from my place, I visited the boarding before finalizing. Since there were already a couple of Pets there, I got a good idea that the place was decent. After confirming the dates, I left my cat there for 10 days. Muqtar seems like a genuine person who truly loves and cares for Pets. My cat was comfortable and very well cared for. Would definitely recommend.",
    rating: 5,
  },
  {
    name: "Shaik Nafeesa",
    text: "I left my cat wid percy boarding for the first time for 2 weeks.Mr.muqtar took very good care of it and he sent me pics and videos of my cat constantly.He is very nice and good person.I personally recommend percy boarding If anyone is looking for a good take carer of their pets.",
    rating: 5,
  },
  {
    name: "Saptarshi Mukherjee",
    text: "I kept my 2 rabbits Honey and Funny with percy boarding for 2 weeks and it was a wonderful experience. They were in proper care and came to us all cheerful. Muqther daily provided photos and videos. I am now relieved and know that I can go on vacation by keeping my 2 rabbits with percy boarding.",
    rating: 5,
  },
  {
    name: "Lakshmi Shenoy",
    text: "This is one place i would recommend to anyone who wants to board their pet at Hyderabad. I had given my fishes for boarding the owner took such good care of them. The day i went to collect fishes unfortunately my aquarium broke it was around 10 in morning, he immediately went around searched for a stronger bowl purchased it and got it for me. We love our pets a lot and if you want some one who gives them similar care when you are not around, then this is the place you have to board them.",
    rating: 5,
  },
  {
    name: "Sudeep Sarkar",
    text: "I boarded my bird at The Nest Pet Boarding. Muqthar took very good care and ensured he is happy and not missing us. He was sending photos and videos everyday with the status and activities. If he had any doubt about the pets behaviour he would immediately check with me if it is a normal behaviour. Very satisfied with the services at The Nest Pet Boarding.",
    rating: 5,
  },
];

const TestimonialsSection = () => (
  <section className="py-20 bg-background">
    <div className="container mx-auto px-4">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center mb-14"
      >
        <h2 className="font-heading text-3xl sm:text-4xl text-foreground mb-4">What Pet Parents Say</h2>
        <p className="text-muted-foreground text-lg">Real stories from happy families</p>
      </motion.div>

      <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
        {testimonials.map((t, i) => (
          <motion.div
            key={i}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.15 }}
            className="bg-card rounded-2xl p-8 border border-border"
          >
            <div className="flex gap-1 mb-4">
              {Array.from({ length: t.rating }).map((_, j) => (
                <Star key={j} size={16} className="fill-accent text-accent" />
              ))}
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed mb-6 italic">
              "{t.text}"
            </p>
            <p className="font-semibold text-foreground text-sm">{t.name}</p>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export default TestimonialsSection;
