import { motion } from "framer-motion";

const softSpringTransition = {
  type: "spring",
  stiffness: 120,
  damping: 22,
  mass: 1
};

const KanekaLogo = ({
  words = [
    { lead: "ka", tail: "an" },
    { lead: "ne", tail: "cip" },
    { lead: "ka", tail: "lp" }
  ],
  color = "currentColor",
  size = "3rem",
  expandedGap = "1.5rem",
  staggerDelay = 0.1
}) => {
const containerVariants = {
    initial: {},
    hover: {
      transition: { staggerChildren: staggerDelay }
    }
  };

  const wordWrapperVariants = {
    initial: {
      marginRight: 0
    },
    hover: (isLastItem) => ({
      marginRight: isLastItem ? 0 : expandedGap,
      transition: softSpringTransition
    })
  };

  const suffixVariants = {
    initial: {
      width: 0,
      opacity: 0,
      x: -5
    },
    hover: {
      width: "auto",
      opacity: 1,
      x: 0,
      transition: softSpringTransition
    }
  };

  const fontStyle = {
    fontFamily: "'Switzer', sans-serif",
    fontWeight: 700,
    fontSize: size,
    color: color,
    display: "inline-flex",
    alignItems: "baseline",
    cursor: "pointer",
    lineHeight: 1,
    textTransform: "lowercase"
  };

  return (
    <motion.div
      initial="initial"
      whileHover="hover"
      variants={containerVariants}
      style={fontStyle}
    >
      {words.map((word, index) => {
        const isLastItem = index === words.length - 1;
        return (
          <motion.div
            key={index}
            variants={wordWrapperVariants}
            custom={isLastItem}
            style={{
              display: "flex",
              alignItems: "baseline",
              overflow: "hidden"
            }}
          >
            <span>{word.lead}</span>
            <motion.span
              variants={suffixVariants}
              style={{
                whiteSpace: "nowrap",
                overflow: "hidden",
                display: "inline-block"
              }}
            >
              {word.tail}
            </motion.span>
          </motion.div>
        );
      })}
    </motion.div>
  );
};

export default KanekaLogo;