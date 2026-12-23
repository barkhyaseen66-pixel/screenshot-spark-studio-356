export const siteConfig = { amazonUrl: '', socialLinks: [] as { label: string; url: string }[] };
export const biography = [
  'Originally from the Island of Jamaica, where she grew up on a farm, Niki Tucci gained a great work ethic and a love for all animals which followed her throughout her life.',
  'Niki came to the United States of America at the age of 7 years old; she lived in Brooklyn, New York and later in the famous Tarrytown, New York, home of the Headless Horseman.',
  'Niki worked as a Veterinary Assistant for 11 years, where she assisted Veterinarians with exams and surgeries; then worked at the ASPCA-Bergh Memorial Animal Hospital, with HLE (Humane Law Enforcement) Dogs and Cats.',
  'She assisted in chemotherapy and exams at the Animal Specialty Center, and worked at the Animal Endocrine Clinic, where she assisted in the treatment of hyperthyroidism in cats with radioactive iodine.',
  'This is where Niki was inspired to create Clyde. The cats would become radioactive after their treatments and had to spend time at the clinic, where she oversaw their well-being during their stay.',
  'She always wanted to create a superhero cat based on this experience.',
  'Niki Tucci now resides in Lakewood Ranch, FL with her family.',
];
export const bookDescription = [
  'The series is about a cat named Clyde, who became ill and had to receive radioactive iodine, which not only causes him to become radioactive, but also gave him superpowers.',
  'Clyde uses his superpowers to do good for others and for his Town.',
  'He loves and believes in God and Jesus and loves to reflect on different stories from the Bible whenever he feels afraid or discouraged.',
  'Clyde not only teaches children how to overcome their fears and disappointments, but also about the Bible in a way that is fun and easy to understand and that they can use in their everyday lives as well.',
  'The series will teach children how to turn their weaknesses into their strengths and setbacks into divine detours.',
];
export const mission = "Our mission is to inspire and empower children through imaginative storytelling that encourages faith, courage, kindness, and resilience. Through Clyde's extraordinary adventures, we hope to remind every child that challenges can become opportunities, weaknesses can become strengths, and with faith and determination, anything is possible.";
export function pageMeta(title: string, description: string) {
  return { meta: [{ title }, { name: 'description', content: description }, { property: 'og:title', content: title }, { property: 'og:description', content: description }, { property: 'og:type', content: 'website' }, { name: 'twitter:card', content: 'summary_large_image' }] };
}
