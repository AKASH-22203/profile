export const imagePath = (filename) =>
  `${import.meta.env.BASE_URL}assets/images/${filename}`;

export const resumePath = (filename = "Akash_Resume.pdf") =>
  `${import.meta.env.BASE_URL}resume/${filename}`;