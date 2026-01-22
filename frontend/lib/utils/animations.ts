export const taskVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  exit: { opacity: 0, x: -100 },
};

export const fadeIn = {
  initial: { opacity: 0 },
  animate: { opacity: 1 },
  exit: { opacity: 0 },
};

export const slideIn = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.3 },
};

export const completeAnimation = {
  scale: [1, 1.05, 1],
  transition: { duration: 0.3 },
};

export const deleteAnimation = {
  opacity: 0,
  x: 100,
  transition: { duration: 0.2 },
};
