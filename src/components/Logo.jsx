import logo from "../assets/logo.svg";

export default function Logo({ className = "" }) {
  const classes = className ? `logo ${className}` : "logo";

  return <img className={classes} src={logo} alt="" />;
}
