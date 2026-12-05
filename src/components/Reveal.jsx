import useReveal from "../hooks/useReveal";

const Reveal = ({ as = "div", delay = 0, className = "", children, ...rest }) => {
  const ref = useReveal();
  const Tag = as;
  return (
    <Tag ref={ref} className={`reveal ${className}`} style={{ "--d": `${delay}ms` }} {...rest}>
      {children}
    </Tag>
  );
};

export default Reveal;
