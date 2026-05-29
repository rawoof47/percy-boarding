import BlogPostLayout, { type BlogBlock } from "@/components/BlogPostLayout";

// IMPORT YOUR LOCAL IMAGE
import blog1image from "@/assets/blog1image.png";

const post = {
  title: "Preparing Your Pet for Overnight Boarding",
  category: "Boarding Tips",
  date: "March 12, 2025",
  readTime: "6 min read",
  image: blog1image,

  content: [
    {
      type: "p",
      text: "Leaving your pet for an overnight stay can feel emotional for both pets and owners. Whether it’s their first boarding experience or just a short stay away from home, preparation plays a huge role in helping your companion feel calm, safe, and comfortable throughout the experience.",
    },

    {
      type: "p",
      text: "Pets thrive on routine and familiarity. A sudden change in environment can sometimes create stress or anxiety, especially for younger pets or those who are naturally more attached to their owners. Fortunately, a few simple steps before drop-off can make the transition much smoother.",
    },

    { type: "h2", text: "Pack the Comforts of Home" },

    {
      type: "p",
      text: "Familiar items can provide a strong sense of comfort in a new environment. Pack your pet’s favorite blanket, toy, bedding, or even an item that carries your scent. These familiar smells help reduce anxiety and create a sense of security.",
    },

    {
      type: "p",
      text: "It’s also important to bring their regular food and feeding instructions. Sudden diet changes can upset your pet’s stomach, especially during stressful situations. Keeping meals consistent helps maintain both comfort and health during their stay.",
    },

    { type: "h2", text: "Schedule a Trial Visit if Possible" },

    {
      type: "p",
      text: "If your pet has never been boarded before, a short daycare session or trial visit can help them become familiar with the environment, staff, and routines before an overnight stay.",
    },

    {
      type: "p",
      text: "This gradual introduction builds trust and confidence. Pets who already recognize the environment often settle in much faster during longer stays.",
    },

    { type: "h2", text: "Keep Drop-Off Calm and Positive" },

    {
      type: "p",
      text: "Pets are highly sensitive to human emotions. If you appear nervous, emotional, or stressed during drop-off, your pet may mirror those feelings. Try to keep goodbyes calm, confident, and positive.",
    },

    {
      type: "p",
      text: "A quick and reassuring farewell is usually better than a long emotional goodbye. Staff members are trained to help pets settle comfortably once owners leave.",
    },

    { type: "h2", text: "Share Important Information" },

    {
      type: "p",
      text: "Provide detailed information about your pet’s routine, medical needs, feeding schedule, medications, allergies, and behavioral habits. The more caregivers know, the better they can personalize your pet’s care.",
    },

    {
      type: "p",
      text: "Mention things that help your pet feel relaxed, such as favorite toys, sleeping habits, or calming routines. Small details can make a big difference in helping pets adjust.",
    },

    { type: "h2", text: "Exercise Before Boarding" },

    {
      type: "p",
      text: "A walk, play session, or light exercise before drop-off can help release nervous energy and make your pet feel more relaxed upon arrival.",
    },

    {
      type: "p",
      text: "Physical activity also helps pets settle into rest mode more easily later in the evening, especially in a new environment.",
    },

    { type: "h2", text: "Trust the Adjustment Process" },

    {
      type: "p",
      text: "Some pets adjust immediately, while others may take a little time to settle in. This is completely normal. Caring staff, familiar belongings, and consistent routines help create a safe and supportive environment.",
    },

    {
      type: "p",
      text: "Many pets eventually begin enjoying the social interaction, attention, and activities offered during boarding stays.",
    },

    {
      type: "conclusion",
      text: "A little preparation goes a long way in making overnight boarding a positive experience for both pets and owners. By creating familiarity, maintaining routines, and staying calm during drop-off, you can help your companion feel safe, secure, and cared for while away from home.",
    },
  ] satisfies BlogBlock[],
};

const Blog1 = () => <BlogPostLayout {...post} />;

export default Blog1;