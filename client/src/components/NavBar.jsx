import { Link } from "react-router-dom";
export function NavBar() {
  return <nav className="flex justify-between border-b p-4"><Link to="/" className="font-bold"><img src="/favicon.svg" alt="" className="inline-block h-6 w-6 mr-2" />Inkwell</Link><div className="space-x-4"><Link to="/write">Write</Link><Link to="/login">Log In</Link></div></nav>;
}
