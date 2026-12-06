import useReveal from "../hooks/useReveal";

// Título que se revela palabra por palabra al entrar en pantalla
const SplitTitle = ({ as = "h2", className = "", children, ...rest }) => {
  const ref = useReveal();
  const Tag = as;

  return (
    <Tag ref={ref} className={`split ${className}`} {...rest}>
      {String(children)
        .split(" ")
        .map((word, i) => (
          <span key={i}>
            <span className="split__w">
              <span style={{ "--i": i }}>{word}</span>
            </span>{" "}
          </span>
        ))}
    </Tag>
  );
};

export default SplitTitle;
