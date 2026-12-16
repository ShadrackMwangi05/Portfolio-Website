import profilePhoto from '../Shady_Profile.jpeg'

// Add images to public/ and enter their paths here, e.g. /profile.webp.
// Replace the sample projects and fill in URLs to activate their external links.
export const profile = {
  name: 'Your Name',
  initials: 'YN',
  photo: profilePhoto,
  bio: 'I’m a software developer focused on turning complex problems into clean, practical solutions. My interests span object-oriented development in Java and C++, and building intuitive, responsive experiences for the web.',
  email: 'shadrackmwangi281@gmail.com',
  whatsapp: '0705481666',
  whatsappInternational: '254705481666',
  phone: '070581666',
  github: '',
  linkedin: 'https://ke.linkedin.com/in/shadrack-gathimba-8a855837b',
  social: [] as { label: string; url: string }[],
}

export const skills = [
  { id: 'java', name: 'Java Development', nav: 'Java Development', short: 'Java', icon: 'java', color: '#63a6ff', intro: 'Building structured, maintainable applications with Java and object-oriented software design.', description: 'Object-oriented programming, data structures, algorithms, and application development.', tools: ['Java', 'Object-oriented programming', 'Data structures', 'Algorithms', 'Application development', 'Software design'] },
  { id: 'cpp', name: 'C++ Development', nav: 'C++ Development', short: 'C++', icon: 'cpu', color: '#35e1ff', intro: 'Exploring how efficient software is built, from memory management to algorithm design.', description: 'Efficient programming, memory management, algorithms, and problem solving with C++.', tools: ['C++', 'Object-oriented programming', 'Data structures', 'Algorithms', 'Memory management', 'Problem solving'] },
  { id: 'web', name: 'Web Design & Development', nav: 'Web Development', short: 'Web', icon: 'globe', color: '#9aaaff', intro: 'Designing and developing responsive web experiences with a focus on usability and thoughtful interfaces.', description: 'Responsive websites and intuitive interfaces with HTML, CSS, JavaScript, and React.', tools: ['HTML5', 'CSS3', 'JavaScript', 'React', 'Responsive design', 'UI/UX', 'Frontend development'] },
] as const

export type Skill = (typeof skills)[number]
export type Project = {
  category: Skill['id']
  title: string
  description: string
  tags: string[]
  image: string
  github: string
  live?: string
  sample?: boolean
  featured?: boolean
}

export const projects: Project[] = [
  { category: 'java', title: 'Java Application', description: 'Project placeholder for a Java application. Replace this with the problem it solves and how you built it.', tags: ['Java', 'OOP', 'Data Structures'], image: '', github: '', sample: true, featured: true },
  { category: 'cpp', title: 'C++ Systems Project', description: 'Project placeholder for an efficient C++ program. Replace this with your approach and implementation details.', tags: ['C++', 'Algorithms', 'STL'], image: '', github: '', sample: true, featured: true },
  { category: 'web', title: 'Racing League Website', description: 'A website built for a racing league.', tags: ['Web Development'], image: '', github: '', live: '', featured: true },
]
